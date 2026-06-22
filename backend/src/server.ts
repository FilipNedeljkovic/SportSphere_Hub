import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import sportistaRouter from './routers/sportista.router.js'
import zaposleniRouter from './routers/zaposleni.router.js'
import objekatRouter from './routers/objekat.router.js'
import promocijaRouter from './routers/promocija.router.js'

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/sport_sphere")
const connection = mongoose.connection
connection.once("open", () => {console.log("db connection ok")})

app.use("/sportisti", sportistaRouter)
app.use("/zaposleni", zaposleniRouter)
app.use("/objekti", objekatRouter)
app.use("/promocije", promocijaRouter)

//app.get('/', (req, res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log("Express running on port 4000!"))  
