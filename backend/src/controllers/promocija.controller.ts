import express from 'express'
import PromocijaModel from '../models/promocija.js'

export class PromocijaController {
    dohvati = (req: express.Request, res: express.Response) => {
            let broj = req.body.broj == undefined ? Number.MAX_SAFE_INTEGER : req.body.broj
            PromocijaModel.find().limit(broj)
                .then(promocije => res.json(promocije))
                .catch(err => {console.log(err); res.json(null)})
        }
}