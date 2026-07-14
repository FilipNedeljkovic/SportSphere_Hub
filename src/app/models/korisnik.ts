import { Rezervacija } from "./rezervacija"

export class Korisnik {
    korisnicko_ime = ""
    ime = ""
    prezime = ""
    telefon = ""
    email = ""
    profilna: File | null = null
    objekti: {naziv: string, adresa: string, grad: string, maticni_broj: string, PIB: number}[] = []
    status = ""
    tip = ""
    sportovi: string[] = []
    rezervacije: Rezervacija[] = []
    odabrani_oglasi: {id: string, status: 'prihvacen' | 'odbijen' | 'novi'}[] = []
    br_ocena_po_objektu: {pib: number, maks: number, svidjanja: number, komentara: number}[] = []
}

