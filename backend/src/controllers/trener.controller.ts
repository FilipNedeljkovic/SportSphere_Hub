import express from 'express'
import TrenerModel from '../models/trener.js'

export class TrenerController {
    pretrazi = (req: express.Request, res: express.Response) => {
        TrenerModel.find({sport: req.body.sport, objekti: 
                {$elemMatch: {grad: req.body.grad,naziv: req.body.naziv_objekta}}})
            .then(treneri => res.json(treneri))
            .catch(err => {console.log(err); res.json(null)})
    }
    dohvatiSve = (req: express.Request, res: express.Response) => {
        TrenerModel.find()
            .then(treneri => res.json(treneri))
            .catch(err => {console.log(err); res.json(null)})
    }
    
    ukloni = (req: express.Request, res: express.Response) => {
        TrenerModel.findOneAndDelete({id: req.body.id_trenera})
            .then(trener => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
}