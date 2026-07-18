import express from 'express'
import { ObjekatController } from '../controllers/objekat.controller.js'

const objekatRouter = express.Router()

import multer from "multer"
const storage = multer.memoryStorage()
const upload = multer({storage})

objekatRouter.route("/brObj").get((req, res) => {new ObjekatController().brObj(req, res)})

objekatRouter.route("/dohvati").post((req, res) => {new ObjekatController().dohvati(req, res)})

objekatRouter.route("/dohvatiNove").get((req, res) => {new ObjekatController().dohvatiNove(req, res)})

objekatRouter.route("/dohvatiAtribut").post((req, res) => {new ObjekatController().dohvatiAtribut(req, res)})

objekatRouter.route("/pretrazi").post((req, res) => {new ObjekatController().pretrazi(req, res)})

objekatRouter.route("/saRezervacijom").post((req, res) => {new ObjekatController().saRezervacijom(req, res)})

objekatRouter.route("/svidjanje").post((req, res) => {new ObjekatController().svidjanje(req, res)})

objekatRouter.route("/noviKomentar").post((req, res) => {new ObjekatController().noviKomentar(req, res)})

objekatRouter.route("/novi").post(upload.array("galerija"), (req, res) => {new ObjekatController().novi(req, res)})

objekatRouter.route("/:pib/galerija/:indeks").get((req, res) => {new ObjekatController().slikaGalerije(req, res)})

objekatRouter.route("/dodajProstor").post((req, res) => {new ObjekatController().dodajProstor(req, res)})

objekatRouter.route("/postavi").post((req, res) => {new ObjekatController().postavi(req, res)})

export default objekatRouter