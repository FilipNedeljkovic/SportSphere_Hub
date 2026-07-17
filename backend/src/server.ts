import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import korisnikRouter from './routers/korisnik.router.js'
import objekatRouter from './routers/objekat.router.js'
import promocijaRouter from './routers/promocija.router.js'
import oglasRouter from './routers/oglas.router.js'
import trenerRouter from './routers/trener.router.js'
import treningRouter from './routers/trening.router.js'
import porudzbinaRouter from './routers/porudzbina.router.js'
import opremaRouter from './routers/oprema.router.js'
import rezervacijaRouter from './routers/rezervacija.router.js'
import podaciRouter from './routers/podaci.router.js'

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/sport_sphere")
const connection = mongoose.connection
connection.once("open", () => {console.log("db connection ok")})

app.use("/korisnici", korisnikRouter)
app.use("/objekti", objekatRouter)
app.use("/promocije", promocijaRouter)
app.use("/oglasi", oglasRouter)
app.use("/treneri", trenerRouter)
app.use("/treninzi", treningRouter)
app.use("/porudzbine", porudzbinaRouter)
app.use("/oprema", opremaRouter)
app.use("/rezervacije", rezervacijaRouter)
app.use("/podaci", podaciRouter)

//app.get('/', (req, res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log("Express running on port 4000!"))  
