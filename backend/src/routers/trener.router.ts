import express from 'express'
import { TrenerController } from '../controllers/trener.controller.js'

const trenerRouter = express.Router()

trenerRouter.route("/pretrazi").post((req, res) => {new TrenerController().pretrazi(req, res)})

export default trenerRouter