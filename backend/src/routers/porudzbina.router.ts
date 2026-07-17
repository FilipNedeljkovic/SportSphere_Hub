import express from 'express'
import { PorudzbinaController } from '../controllers/porudzbina.controller.js'

const porudzbinaRouter = express.Router()

porudzbinaRouter.route("/nova").post((req, res) => {new PorudzbinaController().nova(req, res)})

porudzbinaRouter.route("/dohvati").post((req, res) => {new PorudzbinaController().dohvati(req, res)})

porudzbinaRouter.route("/otkazi").post((req, res) => {new PorudzbinaController().otkazi(req, res)})

porudzbinaRouter.route("/dohvatiZaObjekte").post((req, res) => {new PorudzbinaController().dohvatiZaObjekte(req, res)})

porudzbinaRouter.route("/postaviStatus").post((req, res) => {new PorudzbinaController().postaviStatus(req, res)})

porudzbinaRouter.route("/preuzeteZaMesec").post((req, res) => {new PorudzbinaController().preuzeteZaMesec(req, res)})

export default porudzbinaRouter