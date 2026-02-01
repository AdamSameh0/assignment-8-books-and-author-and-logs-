import { db } from "./../../database/conection.js"
import { booksModel } from "./../../database/models/books.model.js"



export const createByExeplicity = async () => {
    let books_db = await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1,
                        description: "title cannnot be empty"
                    }
                }
            }
        }
    }
        // https://www.mongodb.com/docs/manual/core/schema-validation/update-schema-validation/
    )
    if (books_db) {
        return books_db
    } else {
        return false
    }
}


export const indexing = async () => {
    let indexed = await booksModel.createIndex({ title: 1 })
    if (indexed) {
        return true
    } else {
        return false
    }
}


export const inserting = async (data) => {
    try {
        const book = await booksModel.insertOne(data)
        if (book) {
            return book
        } else {
            return false
        }
    } catch (error) {
        console.log(error);
        return { message: error.message }
    }
}


export const insertingMany = async (data) => {
    try {
        let books = await booksModel.insertMany(data)
        if (books) {
            return books
        } else {
            return false
        }
    } catch (error) {
        console.log(error);
        return { message: error.message }
    }
}

export const updationMoonlight = async () => {
    let updated = await booksModel.updateOne({ title: "moonlight" }, { $set: { year: 2022 } }, { new: true })
    if (updated.modifiedCount > 0) {
        return updated
    } else {
        return false
    }
}

export const findByTitle = async (title) => {
    let book = await booksModel.findOne({ title: title })
    if (book) {
        return book
    } else {
        return false
    }
}


export const booksBetween = async (from, to) => {
    let books = await booksModel.find({ $and: [{ year: { $gt: from } }, { year: { $lt: to } }] }).toArray()
    console.log(books);

    if (books.length > 0) {
        return books
    } else {
        return false
    }
}

export const findByGenere = async (genere) => {
    let book = await booksModel.findOne({ genere: genere })
    if (book) {
        return book
    } else {
        return false
    }
}


export const skipAndLimit = async () => {
    let books = await booksModel.find().sort({ year: -1 }).skip(2).limit(3).toArray()
    if (books.length > 0) {
        return books
    } else {
        return false
    }
}

export const onlyNumber = async () => {
    let integrYear = await booksModel.find({ year: { $type: "int" } }).toArray()
    console.log(integrYear, "from service");

    if (integrYear.length > 0) {
        return integrYear
    } else {
        return false
    }
}

export const execludeGeneres = async () => {
    let execludedBooks = await booksModel.find({ $nor: [{ genere: "science fiction" }, { genere: "Horror" }] }).toArray()
    if (execludedBooks.length > 0) {
        return execludedBooks
    } else {
        return false
    }
}

export const deleteBefor = async (deleteYear) => {
    let booksDeleted = await booksModel.deleteMany({ year: { $lt: deleteYear } })
    if (booksDeleted.deletedCount > 0) {
        return true
    } else {
        return false
    }
}

export const filterAndSort = async () => {
    let filteredAndSorted = await booksModel.aggregate([
        {
            $match: {
                year: { $gt: 2000 }
            }
        },
        {
            $sort: {
                year: -1
            }
        }
    ]).toArray()
    if (filteredAndSorted.length > 0) {
        return filteredAndSorted
    } else {
        return false
    }

}

export const dontShowGenere = async () => {
    let books = await booksModel.aggregate([
        {
            $project: {
                genere: 0
            }
        },
        {
            $match: {
                year: { $gt: 2000 }
            }
        }
    ]).toArray()

    if (books.length > 0) {
        return books
    } else {
        return false
    }
}


export const unwind = async () => {
    let books = await booksModel.aggregate([
        { $unwind: "$genres" },
        { $project: { title: 1, genres: 1 } }
    ]).toArray()

    if (books.length > 0) {
        return books
    } else {
        return false
    }
}

export const bookDetaiels = async () => {
    let book = await booksModel.aggregate([
        {
            $lookup: {
                from: "logs",
                localField: "_id",
                foreignField: "bookId",
                as: "log_info"
            }
        }
    ]).toArray()
    if (book.length > 0) {
        return book
    } else {
         return false 
    }
}