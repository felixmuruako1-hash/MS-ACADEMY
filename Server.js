// // Node code
// const http = require('http');

// const server = http.createServer((req, res) => {
//     const data = {
//         message: "Hello MS Academy!"
//     };

//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'application/json');

//     res.end(JSON.stringify(data));
// });

// server.listen(5000, () => {
//     console.log('Server is running on port 5000');
// });




// //Express Code
// const express = require('express');

// const app = express();

// // URL Parameter
// app.get('/user/:id', (req, res) => {
//     const userId = req.params.id;

//     res.status(200).json({
//         message: `Welcome to Express, ${userId}!`
//     });
// });


const express = require('express');

const app = express();


// Querry parameter
app.get('/users', (req, res) => {
    res.json({
        filterByRole: req.query.role
    });
});

app.listen(1001, () => {
    console.log('Express Server is Live!!!!');
});




// app.listen(5001, ()=> {
//     console.log('Express server is Live!!!!!!')
// })


