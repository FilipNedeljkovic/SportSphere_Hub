import { Rezervacija } from "./rezervacija"

export class Korisnik {
    korisnicko_ime = ""
    ime = ""
    prezime = ""
    telefon = ""
    email = ""
    profilna: File | null = null
    tip_slike!: string
    objekti?: {naziv: string, adresa: string, grad: string, maticni_broj: string, PIB: number}[] = []
    status: "cekanje" | "odobren" | "odbijen" = "cekanje"
    tip = ""
    sportovi: string[] = []
    odabrani_oglasi: {id: string, status: 'prihvacen' | 'odbijen' | 'novi'}[] = []
    br_ocena_po_objektu: {pib: number, maks: number, svidjanja: number, komentara: number}[] = []
    br_propusta_po_objektu: {pib: number, broj: number}[] = []
}

