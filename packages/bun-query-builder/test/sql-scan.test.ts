import type { StatementKind } from '../src/sql-scan'
import { describe, expect, test } from 'bun:test'
import { isReadOnlySql, scanStatements } from '../src/sql-scan'

const kinds = (sql: string, dialect: Parameters<typeof scanStatements>[1] = 'postgres'): StatementKind[] => scanStatements(sql, dialect).map(item => item.kind)

describe('where statements start and end', () => {
  test('offsets point at the statement as written', () => {
    const script = '-- first\nSELECT 1 ;\n\n  SELECT \'a;b\' /* ; */ AS x;\n'
    const found = scanStatements(script, 'postgres')
    expect(found.map(item => item.sql)).toEqual(['SELECT 1', 'SELECT \'a;b\' /* ; */ AS x'])
    for (const item of found)
      expect(script.slice(item.start, item.end)).toBe(item.sql)
  })

  test('dollar quotes belong to PostgreSQL, backslashes to MySQL', () => {
    expect(kinds('DO $$ BEGIN; DELETE FROM a; END $$; SELECT 1')).toEqual(['write', 'read'])
    expect(kinds('SELECT \'it\\\'s; DROP TABLE a\'', 'mysql')).toEqual(['read'])
    // The same text is two statements and an open quote where a backslash is only a character.
    expect(kinds('SELECT \'it\\\'; DROP TABLE a; --\'', 'postgres')).toEqual(['read', 'schema'])
    expect(kinds('SELECT E\'it\\\'; DROP TABLE a; --\'', 'postgres')).toEqual(['read'])
  })

  test('comments follow the dialect', () => {
    expect(kinds('SELECT 1 # ; DROP TABLE a', 'mysql')).toEqual(['read'])
    expect(kinds('SELECT 5--1; DROP TABLE a', 'mysql')).toEqual(['read', 'schema'])
    expect(kinds('SELECT 5--1; DROP TABLE a', 'postgres')).toEqual(['read'])
    expect(kinds('/* a /* b */ ; DROP TABLE a; */ SELECT 1', 'postgres')).toEqual(['read'])
    expect(kinds('/* a /* b */ DROP TABLE a', 'sqlite')).toEqual(['schema'])
  })

  test('the body of a trigger or procedure is one statement', () => {
    expect(kinds('CREATE TRIGGER t AFTER INSERT ON a BEGIN UPDATE b SET n = CASE WHEN 1 THEN 2 END; DELETE FROM c; END; SELECT 1', 'sqlite')).toEqual(['schema', 'read'])
    expect(kinds('CREATE PROCEDURE p() BEGIN IF 1 THEN SELECT 1; END IF; SELECT 2; END; SELECT 3', 'mysql')).toEqual(['schema', 'read'])
  })
})

describe('what a statement does', () => {
  test('reads', () => {
    for (const sql of ['SELECT * FROM users', '(SELECT 1) UNION (SELECT 2)', 'WITH a AS (SELECT 1) SELECT * FROM a', 'EXPLAIN DELETE FROM a', 'SHOW TABLES', 'VALUES (1)', 'TABLE users', 'SELECT u.update, "delete" FROM u', 'SELECT replace(a, \'x\', \'y\') FROM b', 'SELECT * FROM a WHERE b = \'INSERT INTO c\''])
      expect(`${sql}: ${kinds(sql)}`).toBe(`${sql}: read`)
    expect(kinds('PRAGMA table_info(users); PRAGMA user_version', 'sqlite')).toEqual(['read', 'read'])
  })

  test('writes hidden in a query', () => {
    for (const sql of ['WITH gone AS (DELETE FROM a RETURNING *) SELECT * FROM gone', 'SELECT * INTO copy FROM a', 'SELECT * FROM a FOR UPDATE', 'SELECT * FROM a FOR NO KEY UPDATE', 'SELECT * FROM a FOR SHARE', 'EXPLAIN ANALYZE DELETE FROM a', 'EXPLAIN (ANALYZE, BUFFERS) UPDATE a SET b = 1'])
      expect(`${sql}: ${kinds(sql)}`).toBe(`${sql}: write`)
    expect(kinds('SELECT * FROM a INTO OUTFILE \'/tmp/x\'; SELECT * FROM a LOCK IN SHARE MODE', 'mysql')).toEqual(['write', 'write'])
    expect(kinds('PRAGMA user_version = 3; PRAGMA journal_mode(DELETE); PRAGMA writable_schema', 'sqlite')).toEqual(['schema', 'schema', 'schema'])
  })

  test('what cannot be read with certainty is not called a read', () => {
    expect(kinds('SELECT 1 /*!50000 , sleep(9) */', 'mysql')).toEqual(['unknown'])
    expect(kinds('SELECT 1 /*M!100100 , sleep(9) */', 'mysql')).toEqual(['unknown'])
    expect(kinds('SELECT \'open')).toEqual(['unknown'])
    expect(kinds('SELECT 1 /* open')).toEqual(['unknown'])
    expect(kinds('FROBNICATE users')).toEqual(['unknown'])
    expect(isReadOnlySql('', 'sqlite')).toBe(false)
    expect(isReadOnlySql('SELECT 1; DROP TABLE a', 'sqlite')).toBe(false)
    expect(isReadOnlySql('SELECT 1; SELECT 2;', 'sqlite')).toBe(true)
  })

  test('settings of this connection are not settings of the server', () => {
    expect(kinds('SET search_path = app')).toEqual(['session'])
    expect(kinds('SET GLOBAL read_only = 1; SET @@global.x = 1; SET SESSION x = 1', 'mysql')).toEqual(['schema', 'schema', 'session'])
  })
})

describe('what a client warns about or adds', () => {
  test('a change to every row', () => {
    const every = (sql: string): boolean => scanStatements(sql, 'postgres')[0]!.everyRow
    expect(every('DELETE FROM a')).toBe(true)
    expect(every('UPDATE a SET b = (SELECT c FROM d WHERE d.id = 1)')).toBe(true)
    expect(every('TRUNCATE a')).toBe(true)
    expect(every('WITH x AS (SELECT 1 FROM b WHERE c) DELETE FROM a')).toBe(true)
    expect(every('UPDATE a SET b = 1 WHERE id = 2')).toBe(false)
    expect(every('INSERT INTO a VALUES (1)')).toBe(false)
    expect(every('SELECT 1')).toBe(false)
  })

  test('a limit only where one can go', () => {
    const limitable = (sql: string): boolean => scanStatements(sql, 'postgres')[0]!.limitable
    expect(limitable('SELECT * FROM a')).toBe(true)
    expect(limitable('SELECT * FROM (SELECT * FROM a LIMIT 5) b')).toBe(true)
    expect(limitable('SELECT 1 UNION SELECT 2 -- done')).toBe(true)
    expect(limitable('SELECT * FROM a LIMIT 5')).toBe(false)
    expect(limitable('SELECT * FROM a FETCH FIRST 5 ROWS ONLY')).toBe(false)
    expect(limitable('SELECT * FROM a FOR UPDATE')).toBe(false)
    expect(limitable('VALUES (1)')).toBe(false)
    expect(limitable('DELETE FROM a')).toBe(false)
  })
})

test('the inspect entry works in a page: nothing from Bun, Node or the configuration', async () => {
  const build = await Bun.build({ entrypoints: [`${import.meta.dir}/../src/inspect.ts`], target: 'browser' })
  const code = await build.outputs[0]!.text()
  expect(code).not.toMatch(/\bfrom\s*["'](?:bun|node:)|bunfig|process\.env/)
  expect(code.length).toBeLessThan(80_000)
})
