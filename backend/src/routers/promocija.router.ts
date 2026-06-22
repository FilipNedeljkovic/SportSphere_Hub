import express from 'express'
import { PromocijaController } from '../controllers/promocija.controller.js'

const promocijaRouter = express.Router()

promocijaRouter.route("/dohvati").post((req, res) => {new PromocijaController().dohvati(req, res)})

export default promocijaRouter
