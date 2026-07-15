import mongoose from "mongoose";

const Schema = mongoose.Schema

let TreningSchema = new Schema({
    id: {
        type: String,
        unique: true
    },
    id_trenera: String,
    pib_objekta: Number,
    datum: String,
    vreme: String,
    status: String,
    sportista: String,
    objekat: String,
    grad: String
})

export default mongoose.model("TreningModel", TreningSchema, "treninzi")