const http = require('http');
const path = require('path');
const fs = require('fs');

// Tiny valid JPEG (1x1 red pixel)
const jpegBuf = Buffer.from('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMCwsKCwsM', 'base64');

const loginData = JSON.stringify({ email: 'trio@example.com', password: 'password123' });
const loginReq = http.request({
  hostname: 'localhost', port: 3001, path: '/api/auth/login', method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(loginData) }
}, (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const token = JSON.parse(d).token;
    console.log('Login:', token ? 'OK' : 'FAIL');

    const boundary = '----TestBoundary123';
    const CRLF = '\r\n';
    let body = '--' + boundary + CRLF;
    body += 'Content-Disposition: form-data; name="image"; filename="test.jpg"' + CRLF;
    body += 'Content-Type: image/jpeg' + CRLF + CRLF;
    const bodyStart = Buffer.from(body, 'utf-8');
    const bodyEnd = Buffer.from(CRLF + '--' + boundary + '--' + CRLF, 'utf-8');
    const fullBody = Buffer.concat([bodyStart, jpegBuf, bodyEnd]);

    const uploadReq = http.request({
      hostname: 'localhost', port: 3001, path: '/api/upload', method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'multipart/form-data; boundary=' + boundary,
        'Content-Length': fullBody.length
      }
    }, (res2) => {
      let d2 = '';
      res2.on('data', c => d2 += c);
      res2.on('end', () => {
        console.log('Status:', res2.statusCode);
        console.log('Body:', d2);
        process.exit(0);
      });
    });
    uploadReq.write(fullBody);
    uploadReq.end();
  });
});
loginReq.write(loginData);
loginReq.end();
