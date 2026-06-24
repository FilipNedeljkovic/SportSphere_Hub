import express from 'express'
import KorisnikModel from '../models/korisnik.js'
import argon from 'argon2'

export class KorisnikController {
    prijava = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(korisnik => {
                if (korisnik){
                    let kor = korisnik.toObject()
                    kor.lozinka = ""
                    argon.verify(korisnik.lozinka!, req.body.lozinka)
                        .then(tacna => tacna ? res.json(kor) : res.json(null))
                        .catch(err => {console.log(err); res.json(null)})
                }
                else {
                    res.json(null)
                }
            })
            .catch(err => {console.log(err); res.json(null)})
    }

    prijava_admin = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(korisnik => {
                if (korisnik && korisnik.tip == "admin"){
                    argon.verify(korisnik.lozinka!, req.body.lozinka)
                        .then(tacna => tacna ? res.json(true) : res.json(false))
                        .catch(err => {console.log(err); res.json(false)})
                }
                else {
                    res.json(false)
                }
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    registracija = (req: express.Request, res: express.Response) => {
        let korisnik = new KorisnikModel(req.body.zaposleni)
        argon.hash(req.body.lozinka)
            .then(hash => {
                korisnik.save()
                    .then(p => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }
}