import express from 'express'
import { PromocijaController } from '../controllers/promocija.controller.js'

const promocijaRouter = express.Router()

promocijaRouter.route("/dohvati").post((req, res) => {new PromocijaController().dohvati(req, res)})

promocijaRouter.route("/nova").post((req, res) => {new PromocijaController().nova(req, res)})

promocijaRouter.route("/dohvatiZaObjekte").post((req, res) => {new PromocijaController().dohvatiZaObjekte(req, res)})

promocijaRouter.route("/postavi").post((req, res) => {new PromocijaController().postavi(req, res)})

export default promocijaRouter
