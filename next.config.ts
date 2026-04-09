import type { NextConfig } from "next";
import { Image } from 'next/image';
import { hostname } from "os";

const nextConfig: NextConfig = {
   Image:{
      remotePatterns:[
        {
        
          hostname:'lh3.googleusercontent.com',
          
        },
        {
          hostname:"res.cloudinary.com"
        }

      ]
    },
  turbopack: {
    // use the current working directory as the Turbopack root
    root: process.cwd(),
   
  },
};

export default nextConfig;
