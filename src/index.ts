import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import {ContentModel, UserModel} from "./db";
import {JWT_SECRET } from './config';
import { authmiddleware } from './middleware';





// Extend Express Request type to include userId
interface AuthRequest extends Request {
    userId?: string;
  }
  


const app = express();
app.use(express.json());


app.post("/api/v1/signup", async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password; 
    // store in db
  try{
    await UserModel.create({
        username:username,
        password:password
    })
    res.json({message:"user created"})
    
  } catch(err){
    res.status(500).json({message:"user already exists"})
  }
})



app.post("/api/v1/signin",async (req,res)=>{
   const username = req.body.username;
   const password = req.body.password;  

    // check from db
   const existingUser = await UserModel.findOne({
        username:username,
        password:password
    })
    if(existingUser){  
        const token = jwt.sign({
            id:existingUser._id,
        },JWT_SECRET)

        res.json({
            token:token
        })

     }else{
        res.status(401).json({message:"Invalid credentials"})
     }
})


app.post("/api/v1/content",authmiddleware,async (req:any,res)=>{
         const title = req.body.title;
         const link = req.body.link;
         const type = req.body.type;

         await ContentModel.create({
            title:title,
            link:link,
            type:type,
            userId:req.userId,
            tags:[]
         })

        return res.json({message:"Content created"})
         

})


app.get("/api/v1/content",authmiddleware,async (req:any,res)=>{
      const userId = req.userId;
      const contents = await ContentModel.find({
        userId:userId
      }).populate("userId","username");

      res.json({
        contents
      })
})


app.delete("/api/v1/content",authmiddleware,async(req:any,res)=>{
    const contentId = req.body.contentId;

    await ContentModel.deleteOne({
      _id:contentId,  
      userId:req.userId
    })
    res.json({message:"Content deleted" })

})


app.post("/api/v1/brain/share",(req,res)=>{

})


app.get("/api/v1/brain/:shareLink",(req,res)=>{

})


app.listen(3007,()=>{
    console.log("Server started on port 3000")
})