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




//middleware 
/*Middleware check karega ke user logged in hai ya nahi.
- Agar logged in hai → next() call hoga, user /profile access kar sakega.
- Agar logged in nahi hai → Middleware res.status(401).send() se access deny kar sakta hai.
*/
app.use(function(req,res,next){
    console.log("middleware chala")
    next()
});
app.get("/about",function(req,res){
    res.send("champion merea")
});

//error handler
app.use((err,req,res,next) => {
    console.log(err.stack)
    res.status(500).send('Something broke!')
})

app.listen(3000);