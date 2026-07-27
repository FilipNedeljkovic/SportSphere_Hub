export class Rezervacija {
    id = ""
    sportista =  ""
    objekat = ""
    grad = ""
    pib = 0
    teren = ""
    sport = ""
    tip = ""
    od = new Date()
    do = new Date()
    status: "nova" | "odobrena" | "odbijena" | "odrzana" | "propustena" = "nova"
    id_trenera?: string
}