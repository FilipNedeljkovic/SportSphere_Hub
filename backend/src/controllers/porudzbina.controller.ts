import express from 'express'
import PorudzbinaModel from '../models/porudzbina.js'
import mongoose from 'mongoose'

export class PorudzbinaController {
    nova = (req: express.Request, res: express.Response) => {
        const porudzbina = new PorudzbinaModel(req.body.porudzbina)
        porudzbina.id = new mongoose.Types.ObjectId().toString()
        porudzbina.save()
            .then(porudzbina => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
    
    dohvati = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.find({narucilac: req.body.korisnicko_ime})
            .then(porudzbine => res.json(porudzbine))
            .catch(err => {console.log(err); res.json(null)})
    }

    otkazi = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.findOneAndUpdate({id: req.body.id_porudzbine}, {$set: {status: "otkazano"}})
            .then(porudzbina => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.find({pib_objekta: {$in: req.body.pibovi}, status: "naruceno"})
            .then(porudzbine => res.json(porudzbine))
            .catch(err => {console.log(err); res.json(null)})
    }

    postaviStatus = (req: express.Request, res: express.Response) => {
        PorudzbinaModel.findOneAndUpdate({id: req.body.id_porudzbine}, {$set: {status: req.body.status}})
            .then(porudzbina => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    preuzeteZaMesec = (req: express.Request, res: express.Response) => {
        const sada = new Date()
        const prvi = new Date(sada.getFullYear(), sada.getMonth() - req.body.mesec_pomeraj, 1) 
        const zadnji = new Date(sada.getFullYear(), sada.getMonth() - req.body.mesec_pomeraj + 1, 1) 
        PorudzbinaModel.find({pib_objekta: req.body.pib, status: "preuzeto", 
                datum_narucivanja: {$gte: prvi, $lt: zadnji}})
            .then(porudzbine => res.json(porudzbine))
            .catch(err => {console.log(err); res.json(null)})
    }
}