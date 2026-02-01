import { ObjectId } from "mongodb"
import { db } from "../../database/conection.js"

export let cappedTable = async () => {
    const capped = await db.createCollection("logs", {
        capped: true,
        size: 1000
    })
    if (capped) {
        return true
    } else {
        return false
    }
}

export const insertingOne=async(data)=>{
    console.log(data.bookId);
    
    const inserting =await db.collection("logs").insertOne({bookId: data.bookId,action : data.action})
    if(inserting){
        return inserting
    }else{
        return false
    }
}