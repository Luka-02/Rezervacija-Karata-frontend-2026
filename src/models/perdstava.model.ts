import type { PozoristeModel } from "./pozoriste.model";

export interface PredstavaModel {
    predstavaId: number,
    pozoriste: PozoristeModel,
    naziv: string,
    opis: string,
    baner: string
}