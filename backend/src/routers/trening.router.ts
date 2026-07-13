import express from 'express'
import { TreningController } from '../controllers/trening.controller.js'

const treningRouter = express.Router()

treningRouter.route("/zakazi").post((req, res) => {new TreningController().zakazi(req, res)})

treningRouter.route("/dohvati").post((req, res) => {new TreningController().dohvati(req, res)})

export default treningRouter