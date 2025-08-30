import { link } from "fs";
import mongoose, {model, Schema} from "mongoose";
mongoose.connect("mongodb+srv://rmavani338:7XL3rv6UpNb1XbIK@cluster0.gwivgll.mongodb.net/brainly");

const UserSchema = new Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})

export const UserModel=  model("User",UserSchema)



const contentTypes = ['image', 'video', 'article', 'audio']; // Extend as needed

const ContentSchema = new Schema ({
    title: String,
    link: String,
    type: { type: String, enum: contentTypes, required: true },

    tag:[{type:mongoose.Types.ObjectId,ref:"Tag"}],
    userId:{type:mongoose.Types.ObjectId,ref:"User",required:true}  

})

export const ContentModel = model("Content",ContentSchema);