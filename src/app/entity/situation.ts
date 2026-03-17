/** * INTERFACES DE DONNÉES (DTO)
 * Définissent la structure brute reçue de l'API Node.js
 */

export interface SituationFinanciere {
    achat: number;
    sakafo: number;
    valeurAtody: number;
    benefice: number;
}

export interface SituationEnvironnement {
    nombrePoules: number;
    nbAtody: number;
    poidsMoyen: number;
}

export interface Situation {
    nomLot: string;
    financier: SituationFinanciere;
    environnement: SituationEnvironnement;
}