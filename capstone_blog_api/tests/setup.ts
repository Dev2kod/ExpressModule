/**
 * Test setup. M1 is empty; M5 adds per-test transaction rollback.
 *
 * Strategy at M5:
 *   - beforeEach: BEGIN; replace prisma with a transaction-bound copy
 *   - afterEach:  ROLLBACK
 *   - That keeps every test isolated and fast.
 */

// TODO(milestone 5): wire up the transaction-rollback fixture.
