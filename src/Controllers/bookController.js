import bookData from '../data/data.js';

export const getAllBooks = (req,res) =>{
    res.json(bookData)
}


export const createBook = (req,res)=>{
const {title,desc} = req.body
// const title = req.body.title


const newBook={
    id: bookData.length + 1,
    title:title,
    desc:desc
}

bookData.push(newBook)
res.send("book created successfully")

}

export const updateBook = (req,res)=>{

    const id  = Number(req.params.id)

    const {title,desc}=req.body

    const book = bookData.find((b)=>b.id === id)
    if(!book){
        return res.status(404).send("book not found")
    }
      book.title = title
      book.desc = desc
       res.send("book updated successfully")

}

export const deleteBook = (req,res)=>{
    const id  = Number(req.params.id)
    const bookIndex = bookData.findIndex((b)=>b.id === id)
    if(bookIndex === -1){
        return res.status(404).send("book not found")
    }
    bookData.splice(bookIndex,1)
    res.send("book deleted successfully")
}