import express from 'express'
import OpremaModel from '../models/oprema.js'

export class OpremaController {
    pretrazi = (req: express.Request, res: express.Response) => {
        OpremaModel.find({sport: req.body.sport})
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }
}