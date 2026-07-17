import express from 'express'
import { PodaciController } from '../controllers/podaci.controller.js'

const podaciRouter = express.Router()

podaciRouter.route("/sportovi").get((req, res) => {new PodaciController().sportovi(req, res)})

podaciRouter.route("/dodajSport").get((req, res) => {new PodaciController().dodajSport(req, res)})

export default podaciRouter