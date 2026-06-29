import type { PredstavaModel } from "./perdstava.model";
import type { UserModel } from "./user.model";

export interface RezervacijaModel {

    rezervacijaId: number,
    predstava: PredstavaModel,
    user : UserModel,
    brojKarata: number,
    paidAt: string,
    createdAt: string,
    updatedAt: string

}