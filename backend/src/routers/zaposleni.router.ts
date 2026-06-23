import express from 'express'
import { ZaposleniController } from '../controllers/zaposleni.controller.js'

const zaposleniRouter = express.Router()

zaposleniRouter.route("/prijava").post((req, res) => {new ZaposleniController().prijava(req, res)})

zaposleniRouter.route("/registracija").post((req, res) => {new ZaposleniController().registracija(req, res)})

export default zaposleniRouter