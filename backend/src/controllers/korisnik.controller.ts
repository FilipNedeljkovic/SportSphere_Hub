import express from 'express'
import KorisnikModel from '../models/korisnik.js'
import argon from 'argon2'

export class KorisnikController {
    prijava = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(korisnik => {
                if (korisnik){
                    let kor = korisnik.toObject()
                    delete kor.lozinka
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
                korisnik.lozinka = hash
                korisnik.save()
                    .then(p => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    zaboravljena_lozinka = (req: express.Request, res: express.Response) => {
        let rok: Date = new Date(new Date().getTime() + 30*60*1000)
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.kor_ime_ili_imejl}, {$set: {rok: rok}})
            .then(korisnik => {
                if (korisnik) {
                    res.json({korisnicko_ime: korisnik.korisnicko_ime, rok: korisnik.rok})
                }
                else {
                    KorisnikModel.findOneAndUpdate({email: req.body.kor_ime_ili_imejl}, {$set: {rok: rok}})
                        .then(kor => res.json({korisnicko_ime: kor!.korisnicko_ime, rok: kor!.rok}))
                        .catch(err => {console.log(err); res.json(null)})
                }
            })
            .catch(err => {console.log(err); res.json(null)})
    }

    nova_lozinka = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(korisnik => {
                if (korisnik?.rok! > new Date()) {
                    argon.hash(req.body.lozinka)
                        .then(hash => {
                            let kor = korisnik!.toObject()
                            delete kor.lozinka
                            korisnik!.lozinka = hash
                            korisnik!.save()
                                .then(p => res.json(kor))
                                .catch(err => {console.log(err); res.json(null)})
                        })
                        .catch(err => {console.log(err); res.json(null)})
                }
                else {
                    res.json(null)
                }
            })
            .catch(err => {console.log(err); res.json(null)})       
    }

    postavi = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, {$set: req.body.atributi})
            .then(korisnik => res.json(korisnik))
            .catch(err => {console.log(err); res.json(null)})
    }

    ukloniRezervaciju = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
            {$pull: {rezervacije: {id: req.body.rezervacija_id}}})
            .then(korisnik => res.json(korisnik))
            .catch(err => {console.log(err); res.json(null)})
    }

    rezervacije = async (objekat: string, grad: string, sport: string, tip: string, pocetni?: Date, krajni?: Date) => {
        const pocetak = pocetni ? pocetni : new Date()
        pocetak.setHours(0, 0, 0, 0)
        const kraj = krajni ? krajni : new Date()
        kraj.setHours(23, 59, 59, 999)

        return await KorisnikModel.aggregate([{$unwind: "$rezervacije"},
            {$match: {"rezervacije.objekat": objekat, "rezervacije.grad": grad, "rezervacije.sport": sport,
                    "rezervacije.tip": tip, "rezervacije.od": {$gte: pocetak,$lt: kraj}}},
            {$replaceRoot: {newRoot: "$rezervacije"}}])
    }

    rezervisi = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
            {$push: {rezervacije: {$each: req.body.rezervacije}}})
            .then(rezervacije => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    ukloniOglas = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
            {$pull: {odabrani_oglasi: {id: req.body.id_oglasa}}})
            .then(rezervacije => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    postaviStatusOglasa = async (id_oglasa: string, email: string, prihvaceno: boolean) => {
        const status = prihvaceno? "prihvacen" : "odbijen"
        return await KorisnikModel.findOneAndUpdate({email: email, "odabrani_oglasi.id": id_oglasa}, 
            {$set: {"odabrani_oglasi.$.status": status}})
    }  

    novaOcena = (req: express.Request, res: express.Response) => {
        const atribut = "br_ocena_po_objektu.$." + req.body.atribut
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime, "br_ocena_po_objektu.pib": req.body.pib}, 
            {$inc: {[atribut]: 1}})
            .then(kor => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
}