import express from 'express';
import { createBook, deleteBook, getAllBooks, updateBook } from '../Controllers/bookController.js';

const Router = express.Router()

Router.get('/',getAllBooks)

Router.post('/create',createBook)

Router.put("/update/:id",updateBook)

Router.delete("/delete/:id",deleteBook)








export default Router