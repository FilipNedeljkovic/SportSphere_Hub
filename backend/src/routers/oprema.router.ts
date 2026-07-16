import express from 'express'
import { OpremaController } from '../controllers/oprema.controller.js'

const opremaRouter = express.Router()

opremaRouter.route("/pretrazi").post((req, res) => {new OpremaController().pretrazi(req, res)})

opremaRouter.route("/nova").post((req, res) => {new OpremaController().nova(req, res)})

opremaRouter.route("/dohvatiZaObjekte").post((req, res) => {new OpremaController().dohvatiZaObjekte(req, res)})

opremaRouter.route("/postavi").post((req, res) => {new OpremaController().postavi(req, res)})

export default opremaRouter