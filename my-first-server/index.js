const express = require('express');
const app = express();
const port = 5000;

app.get('/', (req, res)=>{
    res.send('Hello From My First JS Server');
})


app.get('/data', (req, res)=>{
    res.send('More Data Comming Soon!')
})

app.listen(port, ()=>{
    console.log(`My First Server is running on port ${port}`)
})