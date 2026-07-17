import mongoose from "mongoose";

const Schema = mongoose.Schema

let PodaciSchema = new Schema({
    id: "podaci",
    sportovi: [String]
})

export default mongoose.model("PodaciModel", PodaciSchema, "podaci")