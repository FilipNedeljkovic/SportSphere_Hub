import express from 'express'
import { TrenerController } from '../controllers/trener.controller.js'

const trenerRouter = express.Router()

trenerRouter.route("/pretrazi").post((req, res) => {new TrenerController().pretrazi(req, res)})

trenerRouter.route("/dohvatiSve").get((req, res) => {new TrenerController().dohvatiSve(req, res)})

trenerRouter.route("/ukloni").post((req, res) => {new TrenerController().ukloni(req, res)})

export default trenerRouter