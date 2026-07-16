import express from 'express'
import PromocijaModel from '../models/promocija.js'
import mongoose from 'mongoose'

export class PromocijaController {
    dohvati = (req: express.Request, res: express.Response) => {
        let broj = req.body.broj == undefined ? Number.MAX_SAFE_INTEGER : req.body.broj
        PromocijaModel.find().limit(broj)
            .then(promocije => res.json(promocije))
            .catch(err => {console.log(err); res.json(null)})
    }

    nova = (req: express.Request, res: express.Response) => {
        const promocija = new PromocijaModel(req.body.promocija)
        promocija.id = new mongoose.Types.ObjectId().toString()
        promocija.save()
            .then(promocija => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        PromocijaModel.find({pib_objekta: {$in: req.body.pibovi}})
            .then(promocije => res.json(promocije))
            .catch(err => {console.log(err); res.json(null)})
    }

    postavi = (req: express.Request, res: express.Response) => {
        PromocijaModel.findOneAndUpdate({id: req.body.id_promocije}, req.body.atributi)
            .then(promocija => res.json(promocija))
            .catch(err => {console.log(err); res.json(null)})
    }
}