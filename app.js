// console.log("hello from app.js")



import express from 'express';

import bookRoutes from './src/Routes/bookRoutes.js';

const app= express()


const PORT = 5000


app.use(express.json())

app.use('/books',bookRoutes)




app.listen(PORT,()=>{
    console.log(`sever is running on http://localhost:${PORT} `)
})