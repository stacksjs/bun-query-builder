import { describe, expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { config, setConfig } from '../src/config'
import { withFreshConnection } from '../src/db'
import { splitSqlStatements } from '../src/sql-statements'

describe('splitSqlStatements (migration file executor)', () => {
  test('keeps a statement preceded by leading -- doc comments', () => {
    // Regression: a documented CREATE TABLE used to be discarded because the
    // segment started with `--`, so only the trailing index ran and failed
    // with "no such table". (stacksjs/status hand-written migrations.)
    const sql = `-- Cloud-provider credentials for platform automation.\n-- One row per (team, provider).\nCREATE TABLE IF NOT EXISTS "cloud_credentials" (\n  "id" INTEGER PRIMARY KEY,\n  "team_id" bigint not null\n);\nCREATE UNIQUE INDEX IF NOT EXISTS "cc_unique" ON "cloud_credentials" ("team_id");`
    const stmts = splitSqlStatements(sql)
    expect(stmts).toHaveLength(2)
    expect(stmts[0]!.startsWith('CREATE TABLE')).toBe(true)
    expect(stmts[1]!.startsWith('CREATE UNIQUE INDEX')).toBe(true)
  })

  test('keeps a single ALTER preceded by a comment (was a silent no-op)', () => {
    const sql = `-- Super-admin flag.\nALTER TABLE "users" ADD COLUMN "is_super_admin" boolean not null default false;`
    expect(splitSqlStatements(sql)).toEqual(['ALTER TABLE "users" ADD COLUMN "is_super_admin" boolean not null default false'])
  })

  test('keeps multiple statements each preceded by comments', () => {
    const sql = `-- revoke legacy tokens\nDELETE FROM oauth_refresh_tokens;\n-- and access tokens\nDELETE FROM oauth_access_tokens;`
    expect(splitSqlStatements(sql)).toEqual(['DELETE FROM oauth_refresh_tokens', 'DELETE FROM oauth_access_tokens'])
  })

  test('drops comment-only segments', () => {
    expect(splitSqlStatements('-- just a comment')).toEqual([])
    expect(splitSqlStatements('-- a;\n-- b;')).toEqual([])
    expect(splitSqlStatements('/* block only */')).toEqual([])
  })

  test('strips a leading block comment but keeps the SQL', () => {
    expect(splitSqlStatements('/* note */ SELECT 1;')).toEqual(['SELECT 1'])
  })

  test('does not split on ; or -- inside string literals', () => {
    const sql = `INSERT INTO t (a) VALUES ('x; -- not a comment');`
    expect(splitSqlStatements(sql)).toEqual([`INSERT INTO t (a) VALUES ('x; -- not a comment')`])
  })

  test('a plain statement with no comments is unchanged', () => {
    expect(splitSqlStatements('CREATE TABLE a (id INTEGER);\nCREATE INDEX i ON a(id);')).toEqual([
      'CREATE TABLE a (id INTEGER)',
      'CREATE INDEX i ON a(id)',
    ])
  })
})

describe('a trigger is one statement', () => {
  const refuseUpdate = `CREATE TRIGGER IF NOT EXISTS "log_refuse_update" BEFORE UPDATE ON "log"
WHEN OLD."seq" IS NOT NULL
BEGIN
  SELECT RAISE(ABORT, 'log is append-only; really');
END`

  test('with its body whole, and what follows it apart', () => {
    expect(splitSqlStatements(`-- why\n${refuseUpdate};\nCREATE INDEX i ON log(seq);`)).toEqual([refuseUpdate, 'CREATE INDEX i ON log(seq)'])
  })

  test('with several statements, a CASE, comments and columns named like keywords', () => {
    const trigger = `CREATE TEMP TRIGGER t AFTER INSERT ON a WHEN NEW.begin > 1 BEGIN
  UPDATE a SET n = CASE WHEN NEW.end IS NULL THEN 1 ELSE 2 END;
  /* not the END; of it */ INSERT INTO b SELECT CASE NEW.x WHEN 1 THEN 'END;' END; -- nor this END;
end`
    expect(splitSqlStatements(`${trigger}; SELECT 1`)).toEqual([trigger, 'SELECT 1'])
  })

  test('with the nested blocks MySQL allows', () => {
    const trigger = 'CREATE TRIGGER t BEFORE INSERT ON a FOR EACH ROW BEGIN IF NEW.x THEN BEGIN SET NEW.y = 1; END; END IF; SET NEW.z = 2; END'
    expect(splitSqlStatements(`${trigger}; SELECT 1;`)).toEqual([trigger, 'SELECT 1'])
  })

  test('on Postgres, beside the dollar-quoted function it calls', () => {
    const fn = 'CREATE FUNCTION f() RETURNS trigger LANGUAGE plpgsql AS $body$\nBEGIN\n  RAISE EXCEPTION \'no\';\nEND;\n$body$'
    const trigger = 'CREATE TRIGGER t BEFORE DELETE ON a FOR EACH ROW EXECUTE FUNCTION f()'
    expect(splitSqlStatements(`${fn};\n${trigger};\nSELECT 1;`)).toEqual([fn, trigger, 'SELECT 1'])
  })

  test('while BEGIN and END of a transaction still end where they are written', () => {
    expect(splitSqlStatements('BEGIN; DELETE FROM a; END; SELECT 1;')).toEqual(['BEGIN', 'DELETE FROM a', 'END', 'SELECT 1'])
  })

  test('that a migration file can create on SQLite', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'qb-trigger-'))
    const { dialect, database } = config
    setConfig({ dialect: 'sqlite', database: { ...database, database: ':memory:' } })
    try {
      const file = join(dir, 'migration.sql')
      writeFileSync(file, `CREATE TABLE "log" ("id" INTEGER PRIMARY KEY, "seq" INTEGER);\n${refuseUpdate};\nINSERT INTO "log" ("seq") VALUES (1), (NULL);`)
      await withFreshConnection(async (sql) => {
        await sql.file(file)
        await sql.unsafe('UPDATE "log" SET "seq" = 2 WHERE "seq" IS NULL')
        const refused = await Promise.resolve().then(() => sql.unsafe('UPDATE "log" SET "seq" = 3')).then(() => null, (error: Error) => error)
        expect(refused?.message).toContain('log is append-only')
      })
    }
    finally {
      setConfig({ dialect, database })
      rmSync(dir, { recursive: true, force: true })
    }
  })
})
