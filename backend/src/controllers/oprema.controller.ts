import express from 'express'
import OpremaModel from '../models/oprema.js'
import mongoose from 'mongoose';

export class OpremaController {
    pretrazi = (req: express.Request, res: express.Response) => {
        OpremaModel.find({pib: req.body.pib, sport: req.body.sport}, {slika: 0})
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }

    nova = (req: express.Request, res: express.Response) => {
        const podaci = JSON.parse(req.body.oprema)
        delete podaci.slika
        const oprema = new OpremaModel(podaci)

        if (req.file) {
            oprema.slika = req.file.buffer
        }

        oprema.id = new mongoose.Types.ObjectId().toString()
        oprema.save()
            .then(oprema => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    slika = (req: express.Request, res: express.Response) => {
        if (!req.params.id_opreme) {
            res.sendStatus(404)
            return
        }

        OpremaModel.findOne({id: req.params.id_opreme})
            .then(oprema => {
                if (!oprema || !oprema.slika || !oprema.tip_slike) {
                    res.sendStatus(404)
                }
                else {
                    res.type(oprema.tip_slike)
                    res.send(oprema.slika)
                }
            })
            .catch(err => {console.log(err); res.sendStatus(500)})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        OpremaModel.find({pib: {$in: req.body.pibovi}}, {slika: 0})
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }

    postavi = (req: express.Request, res: express.Response) => {
        OpremaModel.findOneAndUpdate({id: req.body.id_opreme}, req.body.atributi, {new: true}).select("-slika")
            .then(oprema => res.json(oprema))
            .catch(err => {console.log(err); res.json(null)})
    }
}