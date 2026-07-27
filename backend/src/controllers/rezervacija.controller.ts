import express from 'express'
import RezervacijaModel from '../models/rezervacija.js'
import mongoose from 'mongoose';

export class RezervacijaController {
    dohvati = (req: express.Request, res: express.Response) => {
        RezervacijaModel.find({sportista: req.body.korisnicko_ime})
            .then(rezervacije => res.json(rezervacije))
            .catch(err => {console.log(err); res.json(null)})
    }

    ukloniRezervaciju = (req: express.Request, res: express.Response) => {
        RezervacijaModel.findOneAndDelete({id: req.body.rezervacija_id})
            .then(rez => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    rezervisi = (req: express.Request, res: express.Response) => {
        const rez = new RezervacijaModel(req.body.rezervacija)
        rez.id = new mongoose.Types.ObjectId().toString()
        rez.save()
            .then(rez => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    rezervisiSaProverom = (req: express.Request, res: express.Response) => {
        const rezervacija = new RezervacijaModel(req.body.rezervacija)
        rezervacija.id = new mongoose.Types.ObjectId().toString()
        RezervacijaModel.find({pib: rezervacija.pib!, teren: rezervacija.teren!, status: {$in: ["nova", "odobrena"]}})
            .then(rezervacije => {
                for (const rez of rezervacije) {
                    const d = new Date(rez.od?.getTime()!)
                    for (let h = rez.od?.getHours()!; h < rez.do?.getHours()!; h++) {
                        d.setHours(h)
                        if (new Date(rezervacija.od!) <= d && new Date(rezervacija.do!) > d) {
                          res.json(false)
                          return  
                        }
                    }
                }
                rezervacija.save()
                    .then(rez => res.json(true))
                    .catch(err => {console.log(err); res.json(false)})
            })
            .catch(err => {console.log(err); res.json(false)})
    }

    ucitajNedelju = (req: express.Request, res: express.Response) => {
        RezervacijaModel.find({pib: req.body.pib, teren: req.body.naziv_prostora})
            .then(rezervacije => {
                const danas = new Date()
                const danUNedelji = danas.getDay() === 0 ? 7 : danas.getDay()
                
                const ponedeljak = new Date(danas)
                ponedeljak.setHours(0, 0, 0, 0)
                ponedeljak.setDate(danas.getDate() - (danUNedelji - 1) + req.body.nedelja_pomeraj * 7)

                let nedelja = new Date(ponedeljak)
                nedelja.setDate(ponedeljak.getDate() + 6)
                nedelja.setHours(23, 59, 59, 999)

                const dani: Date[] = []
                for (let i = 0; i < 7; i++) {
                    const d = new Date(ponedeljak)
                    d.setDate(ponedeljak.getDate() + i)
                    dani.push(d)
                }

                const termini: Date[] = []
                rezervacije.forEach(rez => {
                    if (rez.od?.getTime()! < ponedeljak.getTime() || rez.od?.getTime()! > nedelja.getTime()) {
                        return
                    }
                    for (let h = rez.od?.getHours()!; h < rez.do?.getHours()!; h++) {
                        const d = (rez.od?.getDay()! - 1 + 7) % 7
                        const t = new Date(dani[d]!)
                        t.setHours(h)
                        termini.push(t)
                    }
                })

                res.json({dani, termini})
            })
            .catch(err => {console.log(err); res.json(null)})
    }

    dohvatiZaNedelju = (req: express.Request, res: express.Response) => {
        RezervacijaModel.find({pib: req.body.pib, teren: req.body.naziv_prostora})
            .then(rezervacije => {
                const danas = new Date()
                const danUNedelji = danas.getDay() === 0 ? 7 : danas.getDay()
                
                const ponedeljak = new Date(danas)
                ponedeljak.setHours(0, 0, 0, 0)
                ponedeljak.setDate(danas.getDate() - (danUNedelji - 1) + req.body.nedelja_pomeraj * 7)

                let nedelja = new Date(ponedeljak)
                nedelja.setDate(ponedeljak.getDate() + 6)
                nedelja.setHours(23, 59, 59, 999)

                const dani: Date[] = []
                for (let i = 0; i < 7; i++) {
                    const d = new Date(ponedeljak)
                    d.setDate(ponedeljak.getDate() + i)
                    dani.push(d)
                }

                const trazene: any[] = []
                rezervacije.forEach(rez => {
                    if (rez.od?.getTime()! > ponedeljak.getTime() && rez.od?.getTime()! < nedelja.getTime()) {
                        trazene.push(rez.toObject())
                    }
                })

                res.json({dani, trazene})
            })
            .catch(err => {console.log(err); res.json(null)})
    }

    rezervacije = (objekat: string, grad: string, sport: string, tip: string) => {
        const pocetak = new Date()
        pocetak.setHours(0, 0, 0, 0)
        const kraj = new Date(pocetak)
        kraj.setHours(23, 59, 59, 999)

        return RezervacijaModel.find(
            {objekat: objekat, grad: grad, sport: sport, tip: tip, od: {$gte: pocetak, $lt: kraj}})
    }

    dohvatiZaObjekte = (req: express.Request, res: express.Response) => {
        RezervacijaModel.find({pib: {$in: req.body.pibovi}, status: {$in: ["nova", "odobrena", "odbijena"]}})
            .then(rezervacije => res.json(rezervacije))
            .catch(err => {console.log(err); res.json(null)})
    }

    postaviStatus = (req: express.Request, res: express.Response) => {
        RezervacijaModel.findOneAndUpdate({id: req.body.id_rezervacije}, {status: req.body.status})
            .then(rez => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    promeniVreme = (req: express.Request, res: express.Response) => {
        RezervacijaModel.findOneAndUpdate({id: req.body.id_rezervacije}, {od: req.body.pocetak, do: req.body.kraj})
            .then(rez => res.json(true))
            .catch(err => {console.log(err); res.json(false)})
    }

    odradjeneZaMesec = (req: express.Request, res: express.Response) => {
        const sada = new Date()
        const prvi = new Date(sada.getFullYear(), sada.getMonth() - req.body.mesec_pomeraj, 1) 
        const zadnji = new Date(sada.getFullYear(), sada.getMonth() - req.body.mesec_pomeraj + 1, 1) 
        RezervacijaModel.find({pib: req.body.pib, status: "odrzana", od: {$gte: prvi, $lt: zadnji}})
            .then(rezervacije => res.json(rezervacije))
            .catch(err => {console.log(err); res.json(null)})
    }
}