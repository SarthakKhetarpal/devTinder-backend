const express = require('express');

const app = express();

app.get('/', (req,res) => {
    res.send('Welcome to Default route');
});

app.get('/test', (req,res) => {
    res.send('Welcome to the test route');
})

app.get('/hello', (req,res) => {
    res.send('Welcome to the hello route');
})

app.listen(7777, () => {
    console.log('Server is running on port 7777');
});