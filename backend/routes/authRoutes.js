const experss=require("express")
const routes=experss.Router();
const User=require("../models/User")


routes.post ("/register", async(req,res)=>{
    try{
    const { username, email, password } = req.body;
       


         const exist =await User.findOne({email})
         if (exist) {
            return res.json({message:"User already exists"})      
         }
                 const newUser = new User({ username, email, password }); 

              await newUser.save()
      res.json({message:"register kkk"})


    } catch (error) {
    res.json({ message: error.message });
  }


})
routes.post ("/login", async(req,res)=>{
    try{
         const {  email, password } = req.body;


         const user =await User.findOne({email,password})
         if (!user) {
            return res.json({message:"Invalid"})      
         }
              
      res.json({message:"login kkk",user})


    } catch (error) {
    res.json({ message: error.message });
  }


})
module.exports=routes