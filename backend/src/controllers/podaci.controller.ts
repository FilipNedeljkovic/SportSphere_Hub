import express from 'express'
import PodaciModel from '../models/podaci.js'

export class PodaciController {
    sportovi = (req: express.Request, res: express.Response) => {
        PodaciModel.findOne({id: "podaci"}, {sportovi: 1})
            .then(podaci => res.json(podaci?.sportovi))
            .catch(err => {console.log(err); res.json(null)})
    } 

    dodajSport = (req: express.Request, res: express.Response) => {
        PodaciModel.findOneAndUpdate({id: "podaci"}, {$push: {sportovi: req.body.sport}})
            .then(podaci => res.json(podaci?.sportovi))
            .catch(err => {console.log(err); res.json(null)})
    }
}