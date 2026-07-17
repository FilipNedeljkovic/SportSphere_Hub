import express from 'express'
import ObjekatModel from '../models/objekat.js'
import mongoose from 'mongoose';
import { RezervacijaController } from './rezervacija.controller.js';

export class ObjekatController {
    brObj = (req: express.Request, res: express.Response) => {
        ObjekatModel.countDocuments({status: "odobren"})
            .then(br => res.json(br))
            .catch(err => {console.log(err); res.json(0)})
    }

    dohvati = (req: express.Request, res: express.Response) => {
        let broj = req.body.broj == undefined ? Number.MAX_SAFE_INTEGER : req.body.broj
        ObjekatModel.find({...req.body.filter, status: "odobren"}, req.body.projekcija)
            .sort(req.body.sortiraj).limit(broj)
            .then(objekti => res.json(objekti))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiNove = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({status: "nov"})
            .then(objekti => res.json(objekti))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiAtribut = (req: express.Request, res: express.Response) => {
        ObjekatModel.distinct(req.body.atribut, {status: "odobren"})
            .then(niz => res.json(niz))
            .catch(err => {console.log(err); res.json(null)})
    }

    pretrazi = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({status: "odobren",naziv: req.body.naziv, grad: req.body.grad, 
            dostupni_prostori: {$elemMatch: {sport: req.body.sport, tip: req.body.tip}}})
            .then(objekti => {
                if (req.body.samo_danas) {
                    new RezervacijaController().rezervacije(req.body.naziv, req.body.grad, req.body.sport, req.body.tip)
                        .then(rezervacije => {
                            let niz: any = []
                            objekti.forEach(obj => {
                                let o: any = obj.toObject()
                                o.dostupni_prostori = []

                                obj.dostupni_prostori.forEach(prostor => {
                                    let zauzeti = new Array(obj.kraj_radnog! - obj.pocetak_radnog!)
                                    rezervacije.forEach(rez => {
                                        if (obj.naziv != rez.objekat || obj.grad != rez.grad 
                                                || prostor.sport != rez.sport || prostor.naziv != rez.teren) {
                                            return
                                        }

                                        let pocetak = new Date(rez.od!).getHours();
                                        let kraj = new Date(rez.do!).getHours();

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

    saRezervacijom = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({PIB: {$in: req.body.pibovi}})
            .then(niz => res.json(niz))
            .catch(err => {console.log(err); res.json(null)})
    }

    svidjanje = (req: express.Request, res: express.Response) => {
        ObjekatModel.findOneAndUpdate({PIB: req.body.pib}, {$inc: {svidjanja: req.body.ocena}})
            .then(obj => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    noviKomentar = (req: express.Request, res: express.Response) => {
        ObjekatModel.findOneAndUpdate({status: "odobren", PIB: req.body.pib}, {$push: {komentari: req.body.komentar}})
            .then(obj => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    novi = (req: express.Request, res: express.Response) => {
        new ObjekatModel(req.body.objekat).save()
            .then(obj => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    dodajProstor = (req: express.Request, res: express.Response) => {
        const sp = req.body.sportski_prostor
        sp.id = new mongoose.Types.ObjectId().toString()
        ObjekatModel.findOne({PIB: req.body.pib})
            .then(obj => {
                for (const dp of obj?.dostupni_prostori!) {
                    if (dp.naziv == req.body.sportski_prostor.naziv) {
                        res.json(false)
                        return
                    }
                }

                obj?.dostupni_prostori.push(req.body.sportski_prostor)
                obj?.save()
                    .then(ok => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    postavi = (req: express.Request, res: express.Response) => {
        ObjekatModel.findOneAndUpdate({PIB: req.body.pib}, {$set: req.body.atributi})
            .then(obj => res.json(obj))
            .catch(err => {console.log(err); res.json(null)})
    }
}