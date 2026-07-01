import express from 'express'
import { ObjekatController } from '../controllers/objekat.controller.js'

const objekatRouter = express.Router()

objekatRouter.route("/brObj").post((req, res) => {new ObjekatController().brObj(req, res)})

objekatRouter.route("/dohvati").post((req, res) => {new ObjekatController().dohvati(req, res)})

objekatRouter.route("/dohvatiAtribut").post((req, res) => {new ObjekatController().dohvatiAtribut(req, res)})

objekatRouter.route("/pretrazi").post((req, res) => {new ObjekatController().pretrazi(req, res)})

export default objekatRouter