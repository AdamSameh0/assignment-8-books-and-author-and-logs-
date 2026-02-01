
import { json, Router } from "express";
import { bookDetaiels, booksBetween, createByExeplicity, deleteBefor, dontShowGenere, execludeGeneres, filterAndSort, findByGenere, findByTitle, indexing, inserting, insertingMany, onlyNumber, skipAndLimit, unwind, updationMoonlight } from "./books.service.js";

export const booksRouter = Router()


booksRouter.post("/", async (req, res) => {
   const database = await createByExeplicity()
   if (database) {
      res.status(200).json({ message: "ok" })
   } else {
      res.status(400).json({ message: "error" })
   }
})

booksRouter.post("/index", async (req, res) => {
   const index = await indexing()
   if (index) {
      res.status(200).json({ message: "ok" })
   } else {
      res.status(400).json({ message: "error" })
   }
})

booksRouter.post("/insertOne", async (req, res) => {
   let book = await inserting(req.body)
   if (book.message) {
      res.status(400).json({ message: book.message, msg: "cannot add" })
   } else if (book == false) {
      res.status(500).json({ message: "faield to create" })
   } else {
      res.status(201).json({ message: "ok", book })
   }
})

booksRouter.post("/insertMany", async (req, res) => {
   let books = await insertingMany(req.body)
   if (books == false) {
      res.status(400).json({ message: "canot add" })
   } else if (books.message) {
      res.status(500).json({ message: books.message, msg: "cannot add from error" })
   } else {
      res.status(201).json({ message: "ok", books })
   }
})

booksRouter.patch("/moonlight", async (req, res) => {
   const update = await updationMoonlight()
   if (update) {
      res.status(200).json({ message: "ok", update })
   } else {
      res.status(404).json({ message: "user not found" })
   }
})

booksRouter.get("/title", async (req, res) => {
   let book = await findByTitle(req.query.title)
   if (book) {
      res.status(302).json({ message: "ok", book })
   } else {
      res.status(404).json({ message: "book not found" })
   }
})

booksRouter.get("/between", async (req, res) => {
   let { from, to } = req.query
   let fro = Number(from)
   let too = Number(to)
   if (from > to) {
      res.json({ message: "invalid date : from canot be bigger than to" })
   }
   const books = await booksBetween(fro, too)
   console.log(books, "from controller");
   if (books) {
      res.status(302).json({ message: "ok", books })
   } else {
      res.status(404).json({ message: "no books found btween that time" })
   }
})

booksRouter.get("/genere", async (req, res) => {
   let book = await findByGenere(req.query.genere)
   if (book) {
      res.status(302).json({ message: "ok", book })
   } else {
      res.status(404).json({ message: "book did not found" })
   }
})

booksRouter.get("/skip-limit", async (req, res) => {
   let books = await skipAndLimit()
   if (books) {
      res.status(302).json({ message: "ok", books })
   } else {
      res.status(404).json({ message: "no books found" })
   }
})

booksRouter.get("/integr-year", async (req, res) => {
   let integrYear = await onlyNumber()
   console.log(integrYear, "from conntroller");

   if (integrYear) {
      res.status(302).json({ message: "ok", integrYear })
   } else {
      res.status(404).json({ message: "no books found" })
   }
})
booksRouter.get("/execlude-gener", async (req, res) => {
   let books = await execludeGeneres()
   if (books) {
      res.status(302).json({ message: "ok", books })
   } else {
      res.status(404).json({ message: "no books found" })
   }
})


booksRouter.delete("/delete-before", async (req, res) => {
   let { year } = req.query
   let yearToNumber = Number(year)
   let Deletedbooks = await deleteBefor(yearToNumber)
   if (Deletedbooks) {
      res.json({ message: "ok" })
   } else {
      res.status(404).json({ message: "no nooks before the year you included" })
   }
})

booksRouter.get("/aggrigate1", async (req, res) => {
   let filteredAndSorted = await filterAndSort()
   if (filteredAndSorted) {
      res.status(302).json({ message: "ok", filteredAndSorted })
   } else {
      res.status(404).json({ message: "no books found" })
   }
})


booksRouter.get("/aggrigate2",async(req,res)=>{
   const booksWithoutGenere = await dontShowGenere()
   if(booksWithoutGenere){
      res.status(302).json({message:"ok",booksWithoutGenere})
   }else{
      res.status(404).json({message:"no books found"})
   }
})

booksRouter.get("/aggrigate3",async(req,res)=>{
     let books = await unwind()
   if(books){
      res.status(302).json({message:"ok",books})
   }else{
   res.status(404).json({message:"no books found"})
   }
})

booksRouter.get("/aggrigate4",async(req,res)=>{
   let book = await bookDetaiels()
   if(book){
      res.status(302).json({message:"ok",book})
   }else{
      res.status(404).json({message:"no books found"})
   }
})