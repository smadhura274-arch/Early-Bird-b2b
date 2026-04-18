const { spawn } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

function runProcess(name, command, args, cwd) {
    const child = spawn(command, args, {
        cwd,
        stdio: 'inherit'
    });

    child.on('exit', (code) => {
        if (code !== 0) {
            console.error(`${name} exited with code ${code}`);
        }
    });

    return child;
}

const backend = runProcess('backend', 'node', ['backend/routes/server.js'], rootDir);
const frontend = runProcess('frontend', 'node', ['scripts/serve-frontend.js'], rootDir);

function shutdown() {
    backend.kill();
    frontend.kill();
    process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
