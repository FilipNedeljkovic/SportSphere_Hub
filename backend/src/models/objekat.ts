import mongoose from "mongoose";

const Schema = mongoose.Schema

let ObjekatSchema = new Schema({
    naziv: String,
    grad: String,
    adresa: String,
    svidjanja: Number,
    dostupni_prostori: Array,
    broj_zaposlenih: Number,
    cenovnik: Number,
    galerija: Array,
    maticni_broj: String,
    PIB: Number,
})

export default mongoose.model("ObjekatModel", ObjekatSchema, "objekti")