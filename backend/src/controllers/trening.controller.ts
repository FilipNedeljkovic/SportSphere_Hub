import express from 'express'
import TreningModel from '../models/trening.js'
import mongoose from 'mongoose'

export class TreningController {
    zakazi = (req: express.Request, res: express.Response) => {
        const trening = new TreningModel(req.body.trening)
        trening.id = new mongoose.Types.ObjectId().toString()
        trening.save()
            .then(trening => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
    
    dohvati = (req: express.Request, res: express.Response) => {
        TreningModel.find({sportista: req.body.korisnicko_ime})
            .then(treningzi => res.json(treningzi))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        TreningModel.find({pib_objekta: {$in: req.body.pibovi}, status: 'zakazan'})
            .then(treninzi => res.json(treninzi))
            .catch(err => {console.log(err); res.json(null)})
    }

    postaviStatus = (req: express.Request, res: express.Response) => {
        TreningModel.findOneAndUpdate({id: req.body.id_treninga}, {status: req.body.status})
            .then(tr => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
}