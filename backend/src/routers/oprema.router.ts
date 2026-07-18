import express from 'express'
import { OpremaController } from '../controllers/oprema.controller.js'

const opremaRouter = express.Router()

import multer from "multer"
const storage = multer.memoryStorage()
const upload = multer({storage})

opremaRouter.route("/pretrazi").post((req, res) => {new OpremaController().pretrazi(req, res)})

opremaRouter.route("/nova").post(upload.single("slika"), (req, res) => {new OpremaController().nova(req, res)})

opremaRouter.route("/:id_opreme/slika").get(upload.single("slika"), (req, res) => {new OpremaController().slika(req, res)})

opremaRouter.route("/dohvatiZaObjekte").post((req, res) => {new OpremaController().dohvatiZaObjekte(req, res)})

opremaRouter.route("/postavi").post((req, res) => {new OpremaController().postavi(req, res)})

export default opremaRouter