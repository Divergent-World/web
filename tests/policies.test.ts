import assert from 'node:assert/strict'
import test from 'node:test'
import { formatPolicyDate, POLICIES_UPDATED, POLICY_LINKS } from '../lib/policies.ts'

test('keeps the policy paths the iPhone app and App Store Connect link to', () => {
  assert.deepEqual(
    POLICY_LINKS.map((link) => link.href),
    ['/support', '/privacy', '/terms'],
  )
})

test('formats the policy date for readers', () => {
  assert.match(POLICIES_UPDATED, /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(formatPolicyDate('2026-12-18'), 'December 18, 2026')
})
