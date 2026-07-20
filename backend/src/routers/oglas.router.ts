import express from 'express'
import { OglasController } from '../controllers/oglas.controller.js'

const oglasRouter = express.Router()

oglasRouter.route("/objavi").post((req, res) => {new OglasController().objavi(req, res)})

oglasRouter.route("/zatvori").post((req, res) => {new OglasController().zatvori(req, res)})

oglasRouter.route("/prihvatiZahtev").post((req, res) => {new OglasController().prihvatiZahtev(req, res)})

oglasRouter.route("/posaljiZahtev").post((req, res) => {new OglasController().posaljiZahtev(req, res)})

oglasRouter.route("/dohvati").get((req, res) => {new OglasController().dohvati(req, res)})

export default oglasRouter