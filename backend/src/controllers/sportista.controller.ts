import express from 'express'
import SportistaModel from '../models/sportista.js'
import argon from 'argon2'

export class SportistaController {

    prijava = (req: express.Request, res: express.Response) => {
        SportistaModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(sportista => {
                if (sportista){
                    let sp = sportista.toObject()
                    sp.lozinka = ""
                    argon.verify(sportista.lozinka!, req.body.lozinka)
                        .then(tacna => tacna ? res.json(sp) : res.json(null))
                        .catch(err => {console.log(err); res.json(null)})
                }
                else {
                    res.json(null)
                }
            })
            .catch(err => {console.log(err); res.json(null)})
    }
}