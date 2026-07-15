import express from 'express'
import { RezervacijaController } from '../controllers/rezervacija.controller.js'

const rezervacijaRouter = express.Router()

rezervacijaRouter.route("/dohvati").post((req, res) => {new RezervacijaController().dohvati(req, res)})

rezervacijaRouter.route("/ukloniRezervaciju").post((req, res) => {new RezervacijaController().ukloniRezervaciju(req, res)})

rezervacijaRouter.route("/rezervisi").post((req, res) => {new RezervacijaController().rezervisi(req, res)})

rezervacijaRouter.route("/ucitajNedelju").post((req, res) => {new RezervacijaController().ucitajNedelju(req, res)})

rezervacijaRouter.route("/dohvatiZaObjekte").post((req, res) => {new RezervacijaController().dohvatiZaObjekte(req, res)})

rezervacijaRouter.route("/postaviStatus").post((req, res) => {new RezervacijaController().postaviStatus(req, res)})

export default rezervacijaRouter