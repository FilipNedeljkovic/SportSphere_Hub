import express from 'express'
import { KorisnikController } from '../controllers/korisnik.controller.js'

import multer from "multer"
const storage = multer.memoryStorage()
const upload = multer({storage})

const korisnikRouter = express.Router()

korisnikRouter.route("/prijava").post((req, res) => {new KorisnikController().prijava(req, res)})

korisnikRouter.route("/prijava-admin").post((req, res) => {new KorisnikController().prijava_admin(req, res)})

korisnikRouter.route("/zaboravljena-lozinka").post((req, res) => {new KorisnikController().zaboravljena_lozinka(req, res)})

korisnikRouter.route("/nova-lozinka").post((req, res) => {new KorisnikController().nova_lozinka(req, res)})

korisnikRouter.route("/registracija").post(upload.single("profilna"), (req, res) => {new KorisnikController().registracija(req, res)})

korisnikRouter.route("/:korisnicko_ime/profilna").get((req, res) => {new KorisnikController().profilna(req, res)})

korisnikRouter.route("/postavi").post((req, res) => {new KorisnikController().postavi(req, res)})

korisnikRouter.route("/postaviProfilnu").post(upload.single("profilna"), (req, res) => {new KorisnikController().postaviProfilnu(req, res)})

korisnikRouter.route("/ukloniOglas").post((req, res) => {new KorisnikController().ukloniOglas(req, res)})

korisnikRouter.route("/novaOcena").post((req, res) => {new KorisnikController().novaOcena(req, res)})

korisnikRouter.route("/uvecajBrOcena").post((req, res) => {new KorisnikController().uvecajBrOcena(req, res)})

korisnikRouter.route("/uvecajBrPropusta").post((req, res) => {new KorisnikController().uvecajBrPropusta(req, res)})

korisnikRouter.route("/dohvati").post((req, res) => {new KorisnikController().dohvati(req, res)})

korisnikRouter.route("/obrisi").post((req, res) => {new KorisnikController().obrisi(req, res)})

export default korisnikRouter