export class Promocija {
    id = ""
    naziv = ""
    objekat = ""
    pib_objekta = 0
    sport = ""
    pocetak = new Date()
    kraj = new Date()
    popust = 0
    tip: "fiksni" | "procenat" = "fiksni"
}