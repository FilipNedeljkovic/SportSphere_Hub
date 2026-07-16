import express from 'express'
import OpremaModel from '../models/oprema.js'
import mongoose from 'mongoose';

export class OpremaController {
    pretrazi = (req: express.Request, res: express.Response) => {
        OpremaModel.find({pib: req.body.pib, sport: req.body.sport})
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }

    nova = (req: express.Request, res: express.Response) => {
        const oprema = new OpremaModel(req.body.promocija)
        oprema.id = new mongoose.Types.ObjectId().toString()
        oprema.save()
            .then(oprema => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        OpremaModel.find({pib: {$in: req.body.pibovi}})
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }

    postavi = (req: express.Request, res: express.Response) => {
        OpremaModel.findOneAndUpdate({id: req.body.id_promocije}, req.body.atributi)
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }
}