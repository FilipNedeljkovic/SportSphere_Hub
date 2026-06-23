import mongoose from "mongoose";

const Schema = mongoose.Schema

let SportistaSchema = new Schema({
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
    sportovi: Array<String>,
    status: String,
    profilna: File
})

export default mongoose.model("SportistaModel", SportistaSchema, "sportisti")