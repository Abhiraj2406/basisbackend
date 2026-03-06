const express  = require("express");
const app = express();
const mongoose = require('mongoose');
const methodOverride = require("method-override");
const path = require("path");
const chat = require("./models/chat");
app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");
// app.use(express.static("public"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));

app.use(methodOverride("_method"));

main()
.then(() => {
    console.log("connection is comp")
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.listen(8080 , () =>{
    console.log("server is start on 8080");
});
// index route 
 app.get("/chats", async(req,res) =>{
    let chats= await chat.find();
    // console.log(chats);
    res.render("index.ejs",{chats});
 })
//  NEW ROUTE 
app.get("/chats/new" , (req,res) =>{
    res.render("news.ejs");
})
// new post route 
app.post("/chats", (req,res) =>{
     let {from, to,msg} = req.body;

    let newchat = new chat({
       from :from,
       to: to,
       msg:msg,
       created_at:new Date(),
    });
    newchat.save().then((res) => {
        console.log("chat saved sucessfully");
    }).catch((err) => {
        console.log(err);
    })
    res.redirect("/chats");
})
// edit route
app.get("/chats/:id/edit" , async (req,res) => {
      let {id} = req.params;
      let foundchat =  await chat.findById(id);
      res.render("edit.ejs",{chat:foundchat});
})
// update route
app.put("/chats/:id",async (req,res) => {
    let {id} = req.params;
    let {msg} = req.body;
    let updatedchat =  await chat.findByIdAndUpdate(
        id,
        {msg:msg},
        {runValidators:true,new :true}
    );
    console.log(updatedchat);
    console.log("UPDATE ROUTE HIT");
    res.redirect("/chats");
});
// DELETE ROUTE 
app.delete("/chats/:id", async (req,res) =>{
    let {id} = req.params;
    let deletechat=  await chat.findByIdAndDelete(id);
    console.log(deletechat);
    res.redirect("/chats");
})
app.get("/",(req,res) => {
    res.send("hOw are you abhishek yadav")
})
