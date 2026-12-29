import { httpResource } from "@angular/common/http";
import { Service } from "@angular/core";

export interface Prestation {
    id: number;
    nom: string;
    description: string;
    dureeMinutes: number;
    prix: number;
};

@Service()
export class PrestationsApi {
    readonly prestations = httpResource<Prestation[]>(() => '/api/prestations');
}