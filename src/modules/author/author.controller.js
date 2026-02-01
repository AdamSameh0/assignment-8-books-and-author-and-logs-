

import { Router } from "express";
import { createByImplicity } from "./author.service.js";


export const authorRouter = Router()

authorRouter.post("/",async(req,res)=>{
    const database = await createByImplicity()
    if(database){
        res.json({message:"ok"})
    }else{
        res.json({message:"error"})
    }
})
