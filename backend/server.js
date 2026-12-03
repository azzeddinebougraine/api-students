// const http = require('http');
// const app = require('./app');
// const { constrainedMemory } = require('process');


// // const server = http.createServer((req, res) => {
// //     res.end('Voila la reponse du server !');
// // });

// app.set('port', process.env.PORT || 3000);
// const server = http.createServer(app);

// server.listen(process.env.PORT || 3000);


const http = require('http');
const app = require('./app');

const port = process.env.PORT || 3000;
app.set('port', port);

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});