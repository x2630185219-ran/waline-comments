const http = require('http');
const Waline = require('@waline/vercel');
const handler = Waline({ plugins: [] });
const port = process.env.PORT || 8360;
http.createServer((req, res) => handler(req, res)).listen(port, () => console.log('Waline listening on ' + port));
