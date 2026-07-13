import express from 'express'
import TreningModel from '../models/trening.js'

export class TreningController {
    zakazi = (req: express.Request, res: express.Response) => {
        new TreningModel(req.body.trening).save()
            .then(trening => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
    
    dohvati = (req: express.Request, res: express.Response) => {
        TreningModel.find({sportista: req.body.korisnicko_ime})
            .then(treningzi => res.json(treningzi))
            .catch(err => {console.log(err); res.json(null)})
    }
}