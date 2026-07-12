import mongoose from "mongoose";

const Schema = mongoose.Schema

let OglasSchema = new Schema({
    id: {
        unique: true,
        type: Number
    },
    sport: String,
    grad: String,
    datum: Date,
    termin: String,
    br_nedostajucih: Number,
    autor: String,
    prikazi: Boolean,
    zahtevi: [{
        ime: String, 
        prezime: String, 
        email: String
    }]
})

export default mongoose.model("OglasModel", OglasSchema, "oglasi")