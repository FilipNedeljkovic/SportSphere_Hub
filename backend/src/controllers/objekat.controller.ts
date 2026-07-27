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
        ObjekatModel.find({...req.body.filter, status: "odobren"}, req.body.projekcija).select("-galerija")
            .sort(req.body.sortiraj).limit(broj)
            .then(objekti => res.json(objekti))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiNove = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({status: "nov"}, {galerija: 0})
            .then(objekti => res.json(objekti))
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiAtribut = (req: express.Request, res: express.Response) => {
        ObjekatModel.distinct(req.body.atribut, {status: "odobren"})
            .then(niz => res.json(niz))
            .catch(err => {console.log(err); res.json(null)})
    }

    pretrazi = (req: express.Request, res: express.Response) => {
        ObjekatModel.find({...req.body.filter, status: "odobren"}, {galerija: 0})
            .then(objekti => {
                if (req.body.samo_danas) {
                    new RezervacijaController().rezervacije(req.body.naziv, req.body.grad, req.body.sport, req.body.tip)
                        .then(rezervacije => {
                            let niz: any = []
                            objekti.forEach(obj => {
                                let o: any = obj.toObject()
                                o.dostupni_prostori = []

                                obj.dostupni_prostori.forEach(prostor => {
                                    let zauzeti: boolean[] = []
                                    for (let h = 0; h < obj.kraj_radnog! - obj.pocetak_radnog!; h++) {
                                        zauzeti.push(false)
                                    }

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
                                    console.log(zauzeti)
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
        ObjekatModel.find({PIB: {$in: req.body.pibovi}}, {galerija: 0})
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
        const podaci = JSON.parse(req.body.objekat)
        delete podaci.galerija
        const objekat = new ObjekatModel(podaci)
        
        if (req.files) {
            const galerija = req.files as Express.Multer.File[]
            galerija.forEach(slika => objekat.galerija.push({podaci: slika.buffer, tip: slika.mimetype}))
        }

        objekat.save()
            .then(obj => res.json(true))    
            .catch(err => {console.log(err); res.json(false)})
    }

    slikaGalerije = (req: express.Request, res: express.Response) => {
        if (!req.params.pib || !req.params.indeks) {
            res.sendStatus(404)
            return
        }

        const indeks = Number(req.params.indeks)
        const pib = Number(req.params.pib)

        ObjekatModel.findOne({PIB: pib})
            .then(obj => {
                if (!obj || !obj.galerija[indeks] || !obj.galerija[indeks].podaci || !obj.galerija[indeks].tip) {
                    res.sendStatus(404)
                }
                else {
                    res.type(obj.galerija[indeks].tip)
                    res.send(obj.galerija[indeks].podaci)
                }
            })
            .catch(err => {console.log(err); res.sendStatus(500)})
    }
    

    dodajProstor = (req: express.Request, res: express.Response) => {
        const sp = req.body.sportski_prostor
        sp.id = new mongoose.Types.ObjectId().toString()
        ObjekatModel.findOne({PIB: req.body.pib})
            .then(obj => {
                for (const dp of obj?.dostupni_prostori!) {
                    if (dp.naziv == sp.naziv) {
                        res.json(false)
                        return
                    }
                }

                obj?.dostupni_prostori.push(sp)
                obj?.save()
                    .then(ok => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    postavi = (req: express.Request, res: express.Response) => {
        ObjekatModel.findOneAndUpdate({PIB: req.body.pib}, {$set: req.body.atributi}, {new: true}).select("-galerija")
            .then(obj => res.json(obj))
            .catch(err => {console.log(err); res.json(null)})
    }
}