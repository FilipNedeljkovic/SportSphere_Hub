export class Porudzbina {
    id = ""
    oprema: {naziv: string, kolicina: number, cena: number}[] = []
    status: "naruceno" | "preuzeto" | "otkazano" = "naruceno"
    narucilac = "" 
}