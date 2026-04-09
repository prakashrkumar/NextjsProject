import connectDb from "@/config/db";
import { User } from "@/model/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req:NextRequest){
    try{
  const {name,email,password}=await req.json()
  await connectDb()
let existUser=await User.findOne({email})
if(existUser){
    return NextResponse.json(
        {
        message:"User allready exist"
        },
        {status:400}
    )
}
if(password.length<6){
    return NextResponse.json(
        {
            message:"Password must be at least 6 characters"
        },
        {status:400}
    )

    
}

const HashPassword=await bcrypt.hash(password,10)

const user=await User.create({
    name,
    email,
    password:HashPassword
})

return NextResponse.json(
    {
        message:"User created successfully",
        success:true,
        user
    },
    {status:201}

)

}

    
    catch(error){
        console.log(error)
        return NextResponse.json(
            {
                message:"Register error ",
               
            },
            {
                status:500
            }
        )
    }
}