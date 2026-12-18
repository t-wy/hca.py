import createModule from './dist/decoder.js';

export async function convertHCA() {
    const argv = arguments;
    let stdout = '';
    let stderr = '';
    const input = argv[0];
    // let idx = 0;

    const wasm = await createModule({
        print: function (text) {
            stdout += text + '\n';
        },
        printErr: function (text) {
            stderr += text + '\n';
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
    var exitCode = wasm.callMain(
        ['/temp.hca', '-o', '/temp.wav'].concat(
            Array.from(argv).slice(1)
        )
    );
    var output = null;
    try {
        output = wasm.FS.readFile('/temp.wav');
    } catch (err) {
        output = new Uint8Array();
        exitCode = 1;
        stderr += "WASM Error: " + err.name + '(Code: ' + err.errno + ')\n';
    };

    return {
        "status": exitCode,
        "stdout": stdout,
        "stderr": stderr,
        "output": output
    }
}

export async function createHCABlob() {
    const {
        status, stdout, stderr, output
    } = await convertHCA.apply(this, arguments);
    if (status !== 0) {
        const message = "HCADecoder returns with status " + status + "\nstdout: " + stdout + "\nstderr: " + stderr;
        console.error(message);
        throw Error(message);
    };
    return new Blob([output], { type: 'audio/wav' });
}

export async function createHCABlobURL() {
    const blob = await createHCABlob.apply(this, arguments);
    return URL.createObjectURL(blob);
}