export class Oglas {
    id = ""
    sport = ""
    grad = ""
    datum = new Date()
    termin = ""
    br_nedostajucih = 0
    autor = ""
    prikazi = false
    zahtevi: {ime: string, prezime: string, email: string}[] = []
}