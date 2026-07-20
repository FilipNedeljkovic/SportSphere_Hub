import express from 'express'
import OglasModel from '../models/oglas.js'
import { KorisnikController } from './korisnik.controller.js'
import mongoose from 'mongoose'

export class OglasController {
    objavi = (req: express.Request, res: express.Response) => {
        const oglas = new OglasModel(req.body.oglas)
        oglas.id = new mongoose.Types.ObjectId().toString()
        oglas.save()
            .then(ok => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    zatvori = (req: express.Request, res: express.Response) => {
        OglasModel.findOneAndDelete({id: req.body.id_oglasa})
            .then(ok => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    } 
    
    prihvatiZahtev = (req: express.Request, res: express.Response) => {
        if (req.body.potvrdno) {
            OglasModel.findOneAndUpdate({id: req.body.id_oglasa}, 
                {$inc: {br_nedostajucih: -1}, $pull: {zahtevi: req.body.zahtev}})
            .then(oglas => {
                new KorisnikController().postaviStatusOglasa(req.body.id_oglasa, req.body.zahtev.email, true)
                    .then(ok => {res.json(true)})
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
        } else {
            OglasModel.findOneAndUpdate({id: req.body.id_oglasa}, {$pull: {zahtevi: req.body.zahtev}})
            .then(oglas => {
                new KorisnikController().postaviStatusOglasa(req.body.id_oglasa, req.body.zahtev.email, false)
                    .then(ok => {res.json(true)})
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
        }
    }
    
    posaljiZahtev = (req: express.Request, res: express.Response) => {
        OglasModel.findOneAndUpdate({id: req.body.id_oglasa}, {$push: {zahtevi: req.body.zahtev}})
            .then(oglas => {res.json(true)})
            .catch(err => {console.log(err); res.json(false)})
    } 

    dohvati = (req: express.Request, res: express.Response) => {
        OglasModel.find({datum: {$gt: new Date()}})
            .then(oglasi => {res.json(oglasi)})
            .catch(err => {console.log(err); res.json(false)})
    }     
}