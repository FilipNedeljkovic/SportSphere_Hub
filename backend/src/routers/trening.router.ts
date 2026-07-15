import express from 'express'
import { TreningController } from '../controllers/trening.controller.js'

const treningRouter = express.Router()

treningRouter.route("/zakazi").post((req, res) => {new TreningController().zakazi(req, res)})

treningRouter.route("/dohvati").post((req, res) => {new TreningController().dohvati(req, res)})

treningRouter.route("/dohvatiZaObjekte").post((req, res) => {new TreningController().dohvatiZaObjekte(req, res)})

treningRouter.route("/postaviStatus").post((req, res) => {new TreningController().postaviStatus(req, res)})

export default treningRouter