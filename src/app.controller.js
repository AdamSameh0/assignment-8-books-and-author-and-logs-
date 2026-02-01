import { connection } from "./database/conection.js"
   import express from "express"
   import { booksModel } from "./database/models/books.model.js"
import { booksRouter } from "./modules/books/books.controller.js"
import { authorModel } from "./database/models/authors.model.js"
import { authorRouter } from "./modules/author/author.controller.js"
import { logsRouter } from "./modules/logs/logs.controller.js"

   export const bootstrap = async()=>{
    const app = express()
    await connection()
    app.use(express.json())
    app.use("/collection/books",booksRouter)
    app.use("/collection/authors",authorRouter)
    app.use("/collection/logs",logsRouter)
    app.listen(3000,()=>{
        console.log("server is running");
    })
   }