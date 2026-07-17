export class Porudzbina {
    id = ""
    oprema: {naziv: string, sport: string, kolicina: number, cena: number}[] = []
    status: "naruceno" | "preuzeto" | "otkazano" = "naruceno"
    narucilac = "" 
    pib_objekta = 0
    datum_narucivanja = new Date()
}