/** @jest-environment jsdom */

const png = () => new File(['a'], 'a.png', {type: 'image/png'});
const txt = () => new File(['bbbb'], 'b.txt', {type: 'text/plain'});

describe('two Files with a different name, type, size and content', () => {
  test('toEqual', () => {
    expect(png()).not.toEqual(txt());
  });

  test('toStrictEqual', () => {
    expect(png()).not.toStrictEqual(txt());
  });

  test('toEqual, nested in an array', () => {
    expect([png()]).not.toEqual([txt()]);
  });

  test('toHaveBeenCalledWith', () => {
    const upload = jest.fn();
    upload(png());
    expect(upload).not.toHaveBeenCalledWith(txt());
  });

  test('expect.arrayContaining', () => {
    expect([png()]).not.toEqual(expect.arrayContaining([txt()]));
  });
});

describe('two Blobs with a different type, size and content', () => {
  test('toEqual', () => {
    expect(new Blob(['a'], {type: 'image/png'})).not.toEqual(
      new Blob(['bbbb'], {type: 'text/plain'}),
    );
  });
});

describe('controls', () => {
  test('a File equals itself', () => {
    const file = png();
    expect(file).toEqual(file);
  });

  test('a File does not equal a plain object', () => {
    expect(png()).not.toEqual({});
  });

  test('what the equality check can see', () => {
    // No own enumerable keys: the state is behind prototype getters and a non-enumerable symbol.
    expect(Object.keys(png())).toEqual([]);
    expect(png().name).toBe('a.png');
  });
});
