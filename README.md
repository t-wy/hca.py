# hca.py
HCA Decoder in Python and C++, with WASM support
- `hca_src` includes the updated C++ source code that can be used to compile the HCADecoder binary.

## Usage Examples
### C++
- Source code is in the `hca_src` directory
- Compile: `compile.sh` / `compile.bat` (Windows)
- Both filename mode and stdin/stdout mode are supported

### Python
- `hca.py` for Python implementation using numpy (or numba if installed)
- Check the [old commit](https://github.com/t-wy/hca.py/tree/f42c49b271b9e4d1682bb6f9756d27af7d9ec10a) for pure Python implementation without numpy
- Include also the `hca_src` directory for real-time compilation of the C++ source.
- `acb.py` is for the proper acb container handling logics, and `acb_wrapper.py` for the common helper functions.

### WASM
- Compile: `compile_wasm.sh`
- Module:
```
<script type="module">
    import { createHCABlobURL } from 'https://t-wy.github.io/hca.py/hca_decoder.js'; // convertHCA, createHCABlob, createHCABlobURL
    window.createHCABlobURL = createHCABlobURL;
</script>
```
- Example usage:
```
createHCABlobURL(new Uint8Array([...]), "-k", key) // just like the way to specify HCADecoder arguments, except that the first argument being the bytes instead of a filename
```

## Reference
- [Nyagamon/HCADecoder](https://github.com/Nyagamon/HCADecoder)
- [hozuki/kawashima](https://github.com/hozuki/kawashima)

## Recommended Alternatives
- [Youjose/PyCriCodecs](https://github.com/Youjose/PyCriCodecs) (* Not Licensed)

## TODO
- Vectorize
