/*const express = require('express');
const path = require('path'); //path files ko read karne ke liye nahi, balkay unke paths ko manage aur construct karne ke liye use hota hai.
const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true}));  //Data ko understandable format mein convert karna.
app.use(express.static(path.join(__dirname,'public'))) //Is line ka kaam hai public folder ki files ko browser mein accessible banana.
app.set('view engine','ejs'); //Is line ka kaam hai Express ko batana ke hum EJS template engine use kar rahe hain.

app.get('/',function(req,res){
    res.render("index")
})

app.get('/profile/:username',function(req,res) {
    res.send(`welcome,${req.params.username}`);//Params ka matlab hai Parameters (معلومات / values jo hum URL se receive karte hain).
})

app.get('/auther/:username/:age',function(req,res){
    res.send(`welcome, ${req.params .username} of age ,${req.params.age}`)
})

app.listen(3000,function(){
    console.log("its running");
})

*/

const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,'public')));
app.set('view engine' ,'ejs');

app.get('/',function(req,res) {
    res.render("index")
})
app.get('/profile/:username/:age',function(req,res){
    res.send(`${req.params.username} and your age is ${req.params.age}`)
})
app.listen(3000,function(){
    console.log("program running")
})