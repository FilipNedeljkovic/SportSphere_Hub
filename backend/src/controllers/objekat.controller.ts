import express from 'express'
import ObjekatModel from '../models/objekat.js'

export class ObjekatController {
    brObj = (req: express.Request, res: express.Response) => {
        ObjekatModel.countDocuments()
            .then(br => res.json(br))
            .catch(err => {console.log(err); res.json(0)})
    }

    dohvati = (req: express.Request, res: express.Response) => {
        let broj = req.body.broj == undefined ? Number.MAX_SAFE_INTEGER : req.body.broj
        ObjekatModel.find(req.body.filter, req.body.projekcija)
            .sort(req.body.sortiraj).limit(broj)
            .then(objekti => res.json(objekti))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiAtribut = (req: express.Request, res: express.Response) => {
        ObjekatModel.distinct(req.body.atribut)
            .then(niz => res.json(niz))
            .catch(err => {console.log(err); res.json(null)})
    }
}