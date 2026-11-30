const test = require('node:test');
const assert = require('node:assert');
const store = require('../src/repositories/itemRepository');

test('filters items by status', () => {
  assert.deepEqual(store.listByStatus('open').map((item) => item.id), ['itm-1']);
  assert.deepEqual(store.listByStatus('closed').map((item) => item.id), ['itm-2']);
});

test('returns every item when no status is given', () => {
  assert.equal(store.listByStatus().length, store.list().length);
});

test('does not expose the backing array to callers', () => {
  store.list().push({ id: 'itm-3' });
  assert.equal(store.list().length, 2);
});
