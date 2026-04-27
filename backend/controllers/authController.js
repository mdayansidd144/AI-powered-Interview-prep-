const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// yaha pr gen jwt token
const generateToken = (userId)=>{
    return jwt.sign({id:userId},process.env.JWT_SECRET,{expiresIn:'7d'});
}
// @desc register a new user
//  @ route POST /api/auth/register
// @access public
const registerUser = async (req,res) => {
    try{
        const {name,email,password,profileImageUrl} = req.body;
        // kya user already exist krta hai
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:'User already exists'});
        }
        // hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        // naya user banao
        const user = await User.create({
            name,
            email,
            password:hashedPassword,
            profileImageUrl,
        });
        // generate token
       res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            token: generateToken(user._id),
        });
    }catch(error){
        res.status(500).json({message:'Server error',error:error.message});
    }
};
// @desc login user and get token
//  @ route POST /api/auth/login
// @access public
const loginUser = async (req,res) => {
    try{
        const {email,password} = req.body;
        // check whether user exist or not
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:'Invalid credentials'});
        }
        // password match krta hai ya nahi
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:'Invalid credentials'});
        }
        // return the user data with the jwt
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            token: generateToken(user._id),
        });
    } catch(error){
        res.status(500).json({message:'Server error',error:error.message});
    }
};
// @desc get user profile 
//  @ route GET /api/auth/profile
// @access private
const getUserProfile = async (req,res) => {
        try{
            const user = await User.findById(req.user.id).select('-password');
            // res.json({ user: req.user });
            if(!user){
                return res.status(404).json({message:'User not found'});
            }
            res.json(user);
        } catch(error){
            res.status(500).json({message:'Server error',error:error.message});
        }
};
module.exports = {registerUser,loginUser,getUserProfile};