
import { db } from "./../../database/conection.js";
import { authorModel } from "../../database/models/authors.model.js";

export const createByImplicity = async()=>{
    let author_db = await authorModel.insertOne({name:"adam",nationality:"egyptian"})
    if(author_db){
        return true
    }else{
        return false
    }
}