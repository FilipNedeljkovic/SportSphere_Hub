import { Objekat } from "./objekat"

export class SportskiProstor {
    objekat: Objekat = new Objekat()
    id = 0
    naziv = ""
    sport = ""
    kapacitet = 0
    tip = ""
    cena = 0
    slika: File | null = null
}