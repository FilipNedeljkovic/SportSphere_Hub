import express from 'express'
import ObjekatModel from '../models/objekat.js'
import { KorisnikController } from './korisnik.controller.js';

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

    pretrazi = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({naziv: req.body.naziv, grad: req.body.grad, 
            dostupni_prostori: {$elemMatch: {sport: req.body.sport, tip: req.body.tip}}})
            .then(objekti => {
                if (req.body.samo_danas) {
                    new KorisnikController().rezervacije(req.body.naziv, req.body.grad, req.body.sport, req.body.tip)
                        .then(rezervacije => {
                            let niz: any = []
                            objekti.forEach(obj => {
                                let o = obj.toObject()
                                o.dostupni_prostori = []

                                obj.dostupni_prostori.forEach(prostor => {
                                    let zauzeti = new Array(obj.kraj_radnog! - obj.pocetak_radnog!)
                                    rezervacije.forEach(rez => {
                                        if (obj.naziv != rez.objekat || obj.grad != rez.grad 
                                                || prostor.sport != rez.sport || prostor.naziv != rez.teren) {
                                            return
                                        }

                                        let pocetak = new Date(rez.od).getHours();
                                        let kraj = new Date(rez.do).getHours();

                                        for (let h = pocetak; h < kraj; h++) {
                                            if (h >= obj.pocetak_radnog! && h < obj.kraj_radnog!) {
                                                zauzeti[h - obj.pocetak_radnog!] = true;
                                            }
                                        }
                                    })
                                    if (!zauzeti.every(e => e)) {
                                        o.dostupni_prostori.push(prostor)
                                    }
                                })
                                if (o.dostupni_prostori.length > 0) {
                                    niz.push(o)
                                }
                            })
                            res.json(niz)
                        })
                }
                else {
                    res.json(objekti)
                }
            })
            .catch(err => {console.log(err); res.json(null)})
    }
}