require('dotenv').config()
const express = require('express')



const app = express()


const port = 4000

app.get('/',(req,res)=>{
    res.send("Hello World")
})

app.get('/login', (req,res)=>{
    res.send("Welcome!")
})

app.get('/sign-up', (req,res)=>{
    res.send('<h1>At first sign up </h1>')
})



app.listen(process.env.PORT, ()=>{
    console.log(`Port is running ${port}`);
    
})