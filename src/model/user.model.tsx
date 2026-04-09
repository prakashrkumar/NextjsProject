import string from "figlet/fonts/babyface-lame";
import mongoose from "mongoose";
interface Iuser{
    name: string,
    email: string,
    password?: string,
    image:string,
    _id?:mongoose.Types.ObjectId,
    createdAt?:Date,
    updatedAt?:Date
}
const userSchema = new mongoose.Schema<Iuser>({
    name: {
        type: string,
        required: true,
       
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: false,
    },
    image:{
        type:String
    }
},{timestamps: true});

export const User =mongoose.models.User || mongoose.model("User", userSchema);