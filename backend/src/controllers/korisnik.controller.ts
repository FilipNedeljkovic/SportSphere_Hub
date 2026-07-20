import express from 'express'
import KorisnikModel from '../models/korisnik.js'
import argon from 'argon2'

export class KorisnikController {
    prijava = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime, status: "odobren"}, {profilna: 0})
            .then(korisnik => {
                if (korisnik){
                    const kor = korisnik.toObject()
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
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime}, {profilna: 0})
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
        const podaci = JSON.parse(req.body.zaposleni)
        delete podaci.profilna
        let korisnik = new KorisnikModel(podaci)

        if (req.file) {
            korisnik.profilna = req.file.buffer
        }

        argon.hash(req.body.lozinka)
            .then(hash => {
                korisnik.lozinka = hash
                korisnik.save()
                    .then(p => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    profilna = (req: express.Request, res: express.Response) => {
        if (!req.params.korisnicko_ime) {
            res.sendStatus(404)
            return
        }

        KorisnikModel.findOne({korisnicko_ime: req.params.korisnicko_ime})
            .then(korisnik => {
                if (!korisnik || !korisnik.profilna || !korisnik.tip_slike) {
                    res.sendStatus(404)
                }
                else {
                    res.type(korisnik.tip_slike)
                    res.send(korisnik.profilna)
                }
            })
            .catch(err => {console.log(err); res.sendStatus(500)})
    }

    zaboravljena_lozinka = (req: express.Request, res: express.Response) => {
        let rok = new Date(new Date().getTime() + 30*60*1000)
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.kor_ime_ili_imejl, status: "odobren"}, 
                {$set: {rok: rok}}, {new: true}).select("-profilna -lozinka")
            .then(korisnik => {
                if (korisnik) {
                    res.json({korisnicko_ime: korisnik.korisnicko_ime, rok: rok})
                }
                else {
                    KorisnikModel.findOneAndUpdate({email: req.body.kor_ime_ili_imejl}, 
                            {$set: {rok: rok}}, {new: true}).select("-profilna -lozinka")
                        .then(kor => res.json({korisnicko_ime: kor!.korisnicko_ime, rok: rok}))
                        .catch(err => {console.log(err); res.json(null)})
                }
            })
            .catch(err => {console.log(err); res.json(null)})
    }

    nova_lozinka = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime}, {profilna: 0})
            .then(korisnik => {
                if (korisnik?.rok! > new Date()) {
                    argon.hash(req.body.lozinka)
                        .then(hash => {
                            let kor = korisnik!.toObject()
                            delete kor.lozinka
                            korisnik!.lozinka = hash
                            korisnik!.save()
                                .then(p => { console.log("Sačuvano:", p); res.json(kor)})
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

        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
                {$set: req.body.atributi}, {new: true}).select("-profilna -lozinka")
            .then(korisnik => res.json(korisnik))
            .catch(err => {console.log(err); res.json(null)})
    }

    postaviProfilnu = (req: express.Request, res: express.Response) => {
        if (!req.file) {
            res.json(null)
            return
        }

        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
                {$set: {profilna: req.file.buffer, tip_slike: req.body.tip_slike}}, 
                {new: true}).select("-profilna -lozinka")
            .then(korisnik => res.json(korisnik))
            .catch(err => {console.log(err); res.json(null)})
    }

    ukloniOglas = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime}, 
            {$pull: {odabrani_oglasi: {id: req.body.id_oglasa}}})
            .then(rezervacije => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    postaviStatusOglasa = (id_oglasa: string, email: string, prihvaceno: boolean) => {
        const status = prihvaceno? "prihvacen" : "odbijen"
        return KorisnikModel.findOneAndUpdate({email: email, "odabrani_oglasi.id": id_oglasa}, 
            {$set: {"odabrani_oglasi.$.status": status}})
    }  

    novaOcena = (req: express.Request, res: express.Response) => {
        const atribut = "br_ocena_po_objektu.$." + req.body.atribut
        KorisnikModel.findOneAndUpdate({korisnicko_ime: req.body.korisnicko_ime, "br_ocena_po_objektu.pib": req.body.pib}, 
            {$inc: {[atribut]: 1}})
            .then(kor => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    uvecajBrOcena = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(kor => {
                let indeks = kor?.br_ocena_po_objektu.findIndex(el => el.pib == req.body.pib)
                if (indeks! > -1) {
                    kor!.br_ocena_po_objektu[indeks!]!.maks! += 1
                }
                else {
                    kor!.br_ocena_po_objektu.push({pib: req.body.pib, maks: 1, svidjanja: 0, komentara: 0})
                }
                kor!.save()
                    .then(k => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    uvecajBrPropusta = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOne({korisnicko_ime: req.body.korisnicko_ime})
            .then(kor => {
                let indeks = kor?.br_propusta_po_objektu.findIndex(el => el.pib == req.body.pib)
                if (indeks! > -1) {
                    kor!.br_propusta_po_objektu[indeks!]!.broj! += 1
                }
                else {
                    kor!.br_propusta_po_objektu.push({pib: req.body.pib, broj: 1})
                }
                kor!.save()
                    .then(k => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    dohvati = (req: express.Request, res: express.Response) => {
        KorisnikModel.find({status: req.body.status}, {profilna: 0, lozinka: 0})
            .then(korisnici => res.json(korisnici))
            .catch(err => {console.log(err); res.json(null)})
    }

    obrisi = (req: express.Request, res: express.Response) => {
        KorisnikModel.findOneAndDelete({korisnicko_ime: req.body.korisnicko_ime})
            .then(kor => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }
}