/** @jest-environment node */

// Node's File keeps size and type in enumerable own symbols, so those are compared.
// The name is not (on Node 22), so two Files that differ only by name are equal.

test('toEqual, Files that differ in name, type and size', () => {
  expect(new File(['a'], 'a.png', {type: 'image/png'})).not.toEqual(
    new File(['bbbb'], 'b.txt', {type: 'text/plain'}),
  );
});

test('toEqual, Files that differ only in name', () => {
  expect(new File(['a'], 'a.png', {type: 'image/png'})).not.toEqual(
    new File(['a'], 'b.png', {type: 'image/png'}),
  );
});
