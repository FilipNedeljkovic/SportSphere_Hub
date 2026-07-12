export class Oglas {
    id = 0
    sport = ""
    grad = ""
    datum = new Date()
    termin = ""
    br_nedostajucih = 0
    autor = ""
    prikazi = false
    zahtevi: {ime: string, prezime: string, email: string}[] = []
}