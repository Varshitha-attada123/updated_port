
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// 👇 Serve static frontend files
app.use(express.static(__dirname));

// 👇 Default route (important fix)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/contact", async (req,res)=>{

const {name,email,message} = req.body;

try{

const transporter = nodemailer.createTransport({
service:"gmail",
auth:{
user:"lavanyaattada2@gmail.com",
pass:"ytfcjzeobogoitfe"
}
});

await transporter.sendMail({
from:email,
to:"lavanyaattada2@gmail.com",
subject:"Portfolio Contact Message",
text:`
Name: ${name}
Email: ${email}
Message: ${message}
`
});

res.json({success:true});

}catch(err){
console.log(err);
res.json({success:false});
}

});

app.listen(5000,()=>{
console.log("Server running on http://localhost:5000");
});
