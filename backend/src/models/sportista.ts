import mongoose from "mongoose";

const Schema = mongoose.Schema

let SportistaSchema = new Schema({
    korisnicko_ime: String,
    lozinka: Number,
    ime: String,
    prezime: String,
    telefon: String,
    email: String,
    status: String
})

export default mongoose.model("SportistaModel", SportistaSchema, "sportisti")