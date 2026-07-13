import { Rezervacija } from "./rezervacija"

export class Korisnik {
    korisnicko_ime = ""
    ime = ""
    prezime = ""
    telefon = ""
    email = ""
    naziv_sportskog_objekta?: string
    profilna: File | null = null
    adresa?: string
    maticni_broj?: string
    PIB?: number
    status = ""
    tip = ""
    sportovi: string[] = []
    rezervacije: Rezervacija[] = []
    odabrani_oglasi: {id: string, status: 'prihvacen' | 'odbijen' | 'novi'}[] = []
    br_ocena_po_objektu: {pib: number, maks: number, svidjanja: number, komentara: number}[] = []
}

