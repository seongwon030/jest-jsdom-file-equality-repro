# Jest: any two jsdom `File` / `Blob` objects are equal

In the jsdom environment, Jest's equality treats any two `File` objects (and any two `Blob`s) as equal, so `toEqual`, `toStrictEqual`, `toHaveBeenCalledWith` and `expect.arrayContaining` cannot tell which file they were given.

```sh
npm install
npm test
```

Expected: all 11 tests pass. Actual, with Jest 30.5.2 on Node 22.12:

```
jsdom.test.js
  FAIL  two Files with a different name, type, size and content toEqual
  FAIL  two Files with a different name, type, size and content toStrictEqual
  FAIL  two Files with a different name, type, size and content toEqual, nested in an array
  FAIL  two Files with a different name, type, size and content toHaveBeenCalledWith
  FAIL  two Files with a different name, type, size and content expect.arrayContaining
  FAIL  two Blobs with a different type, size and content toEqual
  pass  controls a File equals itself
  pass  controls a File does not equal a plain object
  pass  controls what the equality check can see
node.test.js
  pass  toEqual, Files that differ in name, type and size
  FAIL  toEqual, Files that differ only in name
```

The last test passes on Node 24, where Node's `File` exposes its name to the comparison.
