

import { MongoClient } from 'mongodb';

  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri);
  export const db = client.db("assigment-8")

  export const connection = async()=>{
    client.connect().then(()=>{
        console.log("connnected successfully");
    }).catch((err)=>{
        console.log(err);
    })
  }

