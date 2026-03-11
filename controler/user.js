const User = require("../models/user");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/token");


// ================= SIGNUP =================

exports.signup = async (req, res) => {

try {

const { name, email, password } = req.body;

if (!name || !email || !password) {
return res.status(400).json({
success:false,
message:"All fields required"
});
}

const userExists = await User.findOne({ email });

if(userExists){
return res.status(400).json({
success:false,
message:"User already exists"
});
}

const hashedPassword = await bcrypt.hash(password,10);

const user = await User.create({
name,
email,
password:hashedPassword
});

const token = generateToken(user._id);

res.status(201).json({
success:true,
message:"User registered successfully",
token,
user:{
id:user._id,
name:user.name,
email:user.email
}
});

}
catch(error){
res.status(500).json({
success:false,
message:"Server error",
error:error.message
});
}

};




// ================= LOGIN =================

exports.login = async (req,res)=>{

try{

const { email,password } = req.body;

const user = await User.findOne({ email });

if(!user){
return res.status(400).json({
success:false,
message:"Invalid email or password"
});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
return res.status(400).json({
success:false,
message:"Invalid email or password"
});
}

const token = generateToken(user._id);

res.status(200).json({
success:true,
message:"Login successful",
token,
user:{
id:user._id,
name:user.name,
email:user.email
}
});

}
catch(error){
res.status(500).json({
success:false,
message:"Server error",
error:error.message
});
}

};