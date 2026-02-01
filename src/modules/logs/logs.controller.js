
import { Router } from "express";
import { cappedTable, insertingOne } from "./logs.service.js";
export const logsRouter = Router()

logsRouter.post("/capped", async (req, res) => {
    const capped = await cappedTable()
    if (capped) {
        res.json({ message: "ok" })
    } else {
        res.json({ message: "error" })
    }
})
logsRouter.post("/insertOne",async(req,res)=>{
    const log = await insertingOne(req.body)
    if(log){
        res.json({message:"ok"})
    }else{
        res.json({message:"faield to add"})
    }
})