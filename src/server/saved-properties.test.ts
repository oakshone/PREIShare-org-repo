// src/server/saved-properties.test.ts
// Unit checks for savedRowBelongsToUser (src/server/saved-properties.ts): the second ownership
// check the shortlist server functions run on every row, on top of RLS. RLS is the lock; this
// helper must agree with it, not replace it.
//
// Runner: Node's built-in node:test + node:assert, the same plain-Node, TypeScript-by-type-
// stripping setup as the `test` script in package.json. No new dependency, no network, no
// database, no keys. Real signature: savedRowBelongsToUser(rowUserId, sessionUserId), each
// string | null | undefined.
//
//   node --test src/server/saved-properties.test.ts
import assert from 'node:assert/strict'
import test from 'node:test'
import { savedRowBelongsToUser } from './saved-properties.ts'

test('same investor owns the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-a'), true)
})

test('a different investor does not own the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-b'), false)
  assert.equal(savedRowBelongsToUser('user-b', 'user-a'), false)
})

test('a missing signed-in id does not own the row', () => {
  assert.equal(savedRowBelongsToUser('user-a', null), false)
  assert.equal(savedRowBelongsToUser('user-a', undefined), false)
  assert.equal(savedRowBelongsToUser('user-a', ''), false)
})

test('a missing row user id is not a match', () => {
  assert.equal(savedRowBelongsToUser(null, 'user-a'), false)
  assert.equal(savedRowBelongsToUser(undefined, 'user-a'), false)
  assert.equal(savedRowBelongsToUser('', 'user-a'), false)
})

test('two missing ids are never treated as a match', () => {
  assert.equal(savedRowBelongsToUser(null, null), false)
  assert.equal(savedRowBelongsToUser(undefined, undefined), false)
  assert.equal(savedRowBelongsToUser('', ''), false)
})
