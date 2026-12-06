const fs = require('node:fs');
fs.mkdirSync('assets/vendor/bootstrap', { recursive: true });
fs.copyFileSync('node_modules/bootstrap/dist/css/bootstrap.min.css', 'assets/vendor/bootstrap/bootstrap.min.css');
fs.copyFileSync('node_modules/bootstrap/LICENSE', 'assets/vendor/bootstrap/LICENSE');
