import mongoose from "mongoose";

const Schema = mongoose.Schema

let ObjekatSchema = new Schema({
    naziv: String,
    grad: String,
    adresa: String,
    svidjanja: Number,
    dostupni_prostori: [{
        id: String,
        naziv: String,
        sport: String,
        objekat: String,
        grad: String,
        kapacitet: Number,
        tip: String,
        opis_opreme: String
    }],
    broj_zaposlenih: {
        type: Number,
        max: 2
    },
    cenovnik: Number,
    galerija: [{
        podaci: Buffer, 
        tip: String
    }],
    broj_slika: Number,
    maticni_broj: {
        type: String,
        unique: true
    },
    PIB: Number,
    pocetak_radnog: Number,
    kraj_radnog: Number,
    g_sirina: Number,
    g_duzina: Number,
    komentari: [{
        autor: String, 
        tekst: String, 
        vreme: Date
    }],
    br_nedozvoljenih: Number,
    status: String,
    satnica: Number
})

export default mongoose.model("ObjekatModel", ObjekatSchema, "objekti")