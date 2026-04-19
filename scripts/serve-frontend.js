const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const frontendDir = path.join(rootDir, 'frontend');
const preferredFrontendPort = Number(process.env.FRONTEND_PORT || 8080);
const maxPortAttempts = 20;

function getContentType(filePath) {
    const ext = path.extname(filePath).toLowerCase();

    switch (ext) {
        case '.html':
            return 'text/html; charset=utf-8';
        case '.css':
            return 'text/css; charset=utf-8';
        case '.js':
            return 'application/javascript; charset=utf-8';
        case '.json':
            return 'application/json; charset=utf-8';
        case '.svg':
            return 'image/svg+xml';
        case '.png':
            return 'image/png';
        case '.jpg':
        case '.jpeg':
            return 'image/jpeg';
        case '.ico':
            return 'image/x-icon';
        default:
            return 'text/plain; charset=utf-8';
    }
}

function resolveFrontendPath(requestPath) {
    const normalizedPath = requestPath === '/' ? '/index.html' : requestPath;
    const unsafePath = path.join(frontendDir, decodeURIComponent(normalizedPath));
    const resolvedPath = path.resolve(unsafePath);

    if (!resolvedPath.startsWith(frontendDir)) {
        return null;
    }

    return resolvedPath;
}

const frontendServer = http.createServer((req, res) => {
    const filePath = resolveFrontendPath(req.url || '/');

    if (!filePath) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
    }

    fs.readFile(filePath, (error, data) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Not found');
                return;
            }

            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Internal server error');
            return;
        }

        res.writeHead(200, { 'Content-Type': getContentType(filePath) });
        res.end(data);
    });
});

function isPortAvailable(port) {
    return new Promise((resolve, reject) => {
        const tester = net.createServer();

        tester.once('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                resolve(false);
                return;
            }

            reject(error);
        });

        tester.once('listening', () => {
            tester.close(() => resolve(true));
        });

        tester.listen(port, '::');
    });
}

async function startFrontendServer() {
    try {
        let chosenPort = null;

        for (let offset = 0; offset <= maxPortAttempts; offset += 1) {
            const port = preferredFrontendPort + offset;
            const available = await isPortAvailable(port);

            if (available) {
                chosenPort = port;
                break;
            }
        }

        if (!chosenPort) {
            throw new Error(
                `No available port found between ${preferredFrontendPort} and ${preferredFrontendPort + maxPortAttempts}`
            );
        }

        frontendServer.listen(chosenPort, '::', () => {
            const usedFallbackPort = chosenPort !== preferredFrontendPort;
            const portMessage = usedFallbackPort
                ? `Frontend running at http://localhost:${chosenPort} (preferred port ${preferredFrontendPort} was busy)`
                : `Frontend running at http://localhost:${chosenPort}`;

            console.log(portMessage);
        });
    } catch (error) {
        console.error('Frontend server failed to start:', error.message);
        process.exit(1);
    }
}

startFrontendServer();
