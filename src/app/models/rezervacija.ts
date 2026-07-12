export class Rezervacija {
    id = 0
    objekat = ""
    grad = ""
    teren = ""
    sport = ""
    od = new Date()
    do = new Date()
    status: "nova" | "odobrena" | "odbijena" = "nova"
}