import { SportskiProstor } from "./sportski_prostor"

export class Objekat {
    naziv = ""
    grad = ""
    adresa = ""
    svidjanja = 0
    dostupni_prostori: SportskiProstor[] = []
    broj_zaposlenih = 0
    galerija: File[] = []
    broj_slika = 0
    maticni_broj = ""
    PIB = 0
    g_sirina = 0
    g_duzina = 0
    pocetak_radnog = 0
    kraj_radnog = 0
    komentari: {autor: string, tekst: string, vreme: Date}[] = []
    status: "nov" | "odobren" | "odbijen" = "nov" 
    br_nedozvoljenih = 0
    satnica = 0
}