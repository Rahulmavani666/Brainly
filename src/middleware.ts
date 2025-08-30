import { NextFunction,Request,Response} from 'express';
import {JWT_SECRET } from './config';
import JWT from 'jsonwebtoken';


// Extend Express Request type to include userId
interface AuthRequest extends Request {
    userId?: string;
  }
  

export const authmiddleware =(req:AuthRequest ,res:Response,next:NextFunction)=>{
    const headers =req.headers['authorization'];
    const decoded =JWT.verify(headers as string,JWT_SECRET) as {id:string};
    if(decoded){
        req.userId=decoded.id;
        next();
    }else{
        res.status(403).json({
            message:"Unauthorized"
        })
    }


}
  

