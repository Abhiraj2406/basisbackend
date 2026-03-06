const mongoose = require('mongoose');
const chat = require("./models/chat");
main()
.then(() => {
    console.log("connection is comp")
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
 let chats = [
    {
    from:"Abhi",
    to:"Anchal", 
    msg:"send your notes",
    created_at:new Date(),
   },
   {
    from:"Anchal",
    to:"Raj", 
    msg:"You are working ",
    created_at:new Date(),
   },
   {
    from:"king",
    to:"Ayush", 
    msg:"YOU are bc",
    created_at:new Date(),
   },
   {
    from:"Raghav",
    to:"killer", 
    msg:"Right now what you are doing ",
    created_at:new Date(),
   },
   {
    from:"Ujjwal",
    to:"Sara", 
    msg:"I love You",
    created_at:new Date(),
   },
];
chat.insertMany(chats);
// chat1.save().then((res) =>{
    // console.log(res);
// }).catch((err) => {
//     console.log(err)
// })