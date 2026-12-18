import createModule from './dist/decoder.js';

export async function convertHCA() {
    const argv = arguments;
    let stdout = '';
    const input = argv[0];
    // let idx = 0;

    const wasm = await createModule({
        print: function (text) {
            stdout += text + '\n';
        },
        printErr: function (text) {
            console.error('stderr:', text);
        },
        stdin: function () {
            // if (input && idx < input.length) {
            //     return input[idx++];
            // };
            return null;
        }
    });

    wasm.FS.writeFile('/temp.hca', input);
    const exitCode = wasm.callMain(['/temp.hca', '-o', '/temp.wav'].concat(Array.from(argv).slice(1)));
    const output = wasm.FS.readFile('/temp.wav');

    return {
        "status": exitCode,
        "stdout": stdout,
        "output": output
    }
}

export async function createHCABlob() {
    const {
        status, stdout, output
    } = await convertHCA.apply(this, arguments);
    if (status !== 0) {
        const message = "HCADecoder returns with status " + status + "\nMessage: " + stdout;
        console.error(message);
        throw Error(message);
    };
    return new Blob([output]);
}

export async function createHCABlobURL() {
    const blob = await createHCABlob.apply(this, arguments);
    return URL.createObjectURL(blob);
}