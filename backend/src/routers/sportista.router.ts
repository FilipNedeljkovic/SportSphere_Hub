import express from 'express'
import { SportistaController } from '../controllers/sportista.controller.js'

const sportistaRouter = express.Router()

sportistaRouter.route("/prijava").post((req, res) => {new SportistaController().prijava(req, res)})

sportistaRouter.route("/registracija").post((req, res) => {new SportistaController().registracija(req, res)})

export default sportistaRouter