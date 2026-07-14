export class Rezervacija {
    id = 0
    objekat = ""
    grad = ""
    pib = 0
    teren = ""
    sport = ""
    od = new Date()
    do = new Date()
    status: "nova" | "odobrena" | "odbijena" | "odrzana" | "propustena" = "nova"
}