const http = require('http');

const payload = JSON.stringify({
    fullName: "Integration Test User",
    businessName: "Automated Scripts Ltd",
    email: "test.db@example.com",
    phone: "9876543210",
    password: "Password123!",
    businessType: "retail",
    address: "123 Test Street",
    city: "TestCity",
    state: "TestState",
    pincode: "123456"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': payload.length
    }
};

const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log(`STATUS: ${res.statusCode}`);
        console.log(`RESPONSE:\n${JSON.stringify(JSON.parse(data), null, 2)}`);
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(payload);
req.end();
