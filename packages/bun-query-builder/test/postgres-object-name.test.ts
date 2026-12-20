/**
 * postgresObjectName follows makeObjectName in Postgres's
 * src/backend/commands/indexcmds.c, which names the constraints, indexes and
 * sequences Postgres names itself. The migration differ drops a foreign key by
 * that name, so it has to come out byte for byte the same.
 */

import { describe, expect, it } from 'bun:test'
import { PostgresDriver, postgresObjectName } from '../src/drivers/postgres'

describe('postgresObjectName', () => {
  it('joins short names whole', () => {
    expect(postgresObjectName('posts', 'user_id', 'fkey')).toBe('posts_user_id_fkey')
  })

  it('stays within the 63 bytes of an identifier', () => {
    const name = postgresObjectName('t'.repeat(80), 'c'.repeat(80), 'fkey')
    expect(new TextEncoder().encode(name).length).toBe(63)
  })

  it('shortens the longer name first, then both by turns', () => {
    // 63 - (1 + 4 + 1) = 57 bytes for the two names.
    expect(postgresObjectName('t'.repeat(60), 'col', 'fkey')).toBe(`${'t'.repeat(54)}_col_fkey`)
    // Equal lengths: name2 gives way on a tie, so the halves end one apart.
    expect(postgresObjectName('a'.repeat(40), 'b'.repeat(40), 'fkey')).toBe(`${'a'.repeat(29)}_${'b'.repeat(28)}_fkey`)
  })

  it('never cuts a character in half', () => {
    // 'é' is two bytes: 28 of them is 56, and a 29th would split.
    const name = postgresObjectName('é'.repeat(40), 'x', 'fkey')
    expect(name).toBe(`${'é'.repeat(28)}_x_fkey`)
    expect(new TextEncoder().encode(name).length).toBeLessThanOrEqual(63)
  })

  it('is the second name the Postgres driver offers for a column\'s key', () => {
    expect(new PostgresDriver().foreignKeyConstraintNames('posts', 'user_id')).toEqual(['posts_user_id_fk', 'posts_user_id_fkey'])
  })
})
