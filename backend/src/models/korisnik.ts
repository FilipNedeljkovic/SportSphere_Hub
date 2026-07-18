import mongoose from "mongoose";

const Schema = mongoose.Schema

let KorisnikSchema = new Schema({
    korisnicko_ime: {
        type: String,
        unique: true
    },
    lozinka: String,
    ime: String,
    prezime: String,
    telefon: String,
    email: {
        type: String,
        unique: true
    },
    naziv_sportskog_objekta: String,
    maticni_broj: String,
    PIB: Number,
    objekti: [{
        naziv: String,
        adresa: String,
        grad: String,
        maticni_broj: String,
        PIB: Number
    }],
    status: String,
    profilna: Buffer,
    tip_slike: String,
    tip: String,
    sportovi: Array<String>,
    rok: Date,
    rezervacije: [{
        objekat: String,
        grad: String,
        teren: String,
        pib: Number,
        tip: String,
        sport: String,
        od: Date,
        do: Date,
        status: String
    }],
    odabrani_oglasi: [{
        id: String,
        status: String
    }],
    br_ocena_po_objektu: [{
        pib: Number, 
        maks: Number, 
        svidjanja: Number, 
        komentara: Number}],
    br_propusta_po_objektu: [{
        pib: Number, 
        broj: Number}]

})

export default mongoose.model("KorisnikModel", KorisnikSchema, "korisnici")