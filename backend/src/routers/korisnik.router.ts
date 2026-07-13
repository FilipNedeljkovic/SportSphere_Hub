import express from 'express'
import { KorisnikController } from '../controllers/korisnik.controller.js'

const korisnikRouter = express.Router()

korisnikRouter.route("/prijava").post((req, res) => {new KorisnikController().prijava(req, res)})

korisnikRouter.route("/prijava-admin").post((req, res) => {new KorisnikController().prijava_admin(req, res)})

korisnikRouter.route("/zaboravljena-lozinka").post((req, res) => {new KorisnikController().zaboravljena_lozinka(req, res)})

korisnikRouter.route("/nova-lozinka").post((req, res) => {new KorisnikController().nova_lozinka(req, res)})

korisnikRouter.route("/registracija").post((req, res) => {new KorisnikController().registracija(req, res)})

korisnikRouter.route("/postavi").post((req, res) => {new KorisnikController().postavi(req, res)})

korisnikRouter.route("/ukloniRezervaciju").post((req, res) => {new KorisnikController().ukloniRezervaciju(req, res)})

korisnikRouter.route("/rezervisi").post((req, res) => {new KorisnikController().rezervisi(req, res)})

korisnikRouter.route("/ukloniOglas").post((req, res) => {new KorisnikController().ukloniOglas(req, res)})

korisnikRouter.route("/novaOcena").post((req, res) => {new KorisnikController().novaOcena(req, res)})

export default korisnikRouter