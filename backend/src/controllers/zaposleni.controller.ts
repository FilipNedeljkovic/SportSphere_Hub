import express from 'express'
import ZaposleniModel from '../models/zaposleni.js'
import argon from 'argon2'

export class ZaposleniController {
    prijava = (req: express.Request, res: express.Response) => {
            ZaposleniModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
                .then(zaposleni => {
                    if (zaposleni){
                        let zap = zaposleni.toObject()
                        zap.lozinka = ""
                        argon.verify(zaposleni.lozinka!, req.body.lozinka)
                            .then(tacna => tacna ? res.json(zap) : res.json(null))
                            .catch(err => {console.log(err); res.json(null)})
                    }
                    else {
                        res.json(null)
                    }
                })
                .catch(err => {console.log(err); res.json(null)})
        }

        registracija = (req: express.Request, res: express.Response) => {
            let zaposleni = new ZaposleniModel(req.body.zaposleni)
            argon.hash(req.body.lozinka)
                .then(hash => {
                    zaposleni.save()
                        .then(p => res.json(true))
                        .catch(err => {console.log(err); res.json(false)})
                })
                .catch(err => {console.log(err); res.json(false)})
        }
}