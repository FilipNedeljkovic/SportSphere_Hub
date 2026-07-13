import express from 'express'
import TrenerModel from '../models/trener.js'

export class TrenerController {
    pretrazi = (req: express.Request, res: express.Response) => {
        TrenerModel.find({sport: req.body.sport, objekti: 
                {$elemMatch: {grad: req.body.grad,naziv: req.body.naziv_objekta}}})
            .then(treneri => res.json(treneri))
            .catch(err => {console.log(err); res.json(null)})
    } 
}