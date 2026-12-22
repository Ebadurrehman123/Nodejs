//express.js Framework:
//intro express.js
//express js ek npm pakage hai
//framework
//manage everything from recieving the request and giving the response

const express = require('express')
const app = express()

app.get('/',function (req,res) {
    res.send("Hello Worlddddd")
})
app.get('/profile',function (req,res){
    res.send("champion")
})

app.listen(3000)