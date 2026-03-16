/** * INTERFACES DE DONNÉES (DTO)
 * Définissent la structure brute reçue de l'API Node.js
 */

export interface ISituationFinanciere {
    achat: number;
    sakafo: number;
    valeurAtody: number;
    benefice: number;
}

export interface ISituationEnvironnement {
    nombrePoules: number;
    nbAtody: number;
    poidsMoyen: number;
}

export interface ISituation {
    nomLot: string;
    financier: ISituationFinanciere;
    environnement: ISituationEnvironnement;
}

/** * CLASSES DE MODÈLE
 * Encapsulent la logique et les données avec attributs privés
 */

export class SituationFinanciere {
    private _achat: number;
    private _sakafo: number;
    private _valeurAtody: number;
    private _benefice: number;

    constructor(data: Partial<ISituationFinanciere> = {}) {
        this._achat = data.achat ?? 0;
        this._sakafo = data.sakafo ?? 0;
        this._valeurAtody = data.valeurAtody ?? 0;
        this._benefice = data.benefice ?? 0;
    }

    get achat(): number { return this._achat; }
    get sakafo(): number { return this._sakafo; }
    get valeurAtody(): number { return this._valeurAtody; }
    get benefice(): number { return this._benefice; }

    get data(): ISituationFinanciere {
        return {
            achat: this._achat,
            sakafo: this._sakafo,
            valeurAtody: this._valeurAtody,
            benefice: this._benefice
        };
    }
}

export class SituationEnvironnement {
    private _nombrePoules: number;
    private _nbAtody: number;
    private _poidsMoyen: number;

    constructor(data: Partial<ISituationEnvironnement> = {}) {
        this._nombrePoules = data.nombrePoules ?? 0;
        this._nbAtody = data.nbAtody ?? 0;
        this._poidsMoyen = data.poidsMoyen ?? 0;
    }

    get nombrePoules(): number { return this._nombrePoules; }
    get nbAtody(): number { return this._nbAtody; }
    get poidsMoyen(): number { return this._poidsMoyen; }

    get data(): ISituationEnvironnement {
        return {
            nombrePoules: this._nombrePoules,
            nbAtody: this._nbAtody,
            poidsMoyen: this._poidsMoyen
        };
    }
}

export class Situation {
    private _nomLot: string;
    private _financier: SituationFinanciere;
    private _environnement: SituationEnvironnement;

    constructor(data: Partial<ISituation> = {}) {
        this._nomLot = data.nomLot ?? "Inconnu";
        this._financier = new SituationFinanciere(data.financier);
        this._environnement = new SituationEnvironnement(data.environnement);
    }

    get nomLot(): string { return this._nomLot; }
    set nomLot(v: string) { this._nomLot = String(v); }

    get financier(): SituationFinanciere { return this._financier; }
    get environnement(): SituationEnvironnement { return this._environnement; }

    /**
     * Méthode pour exporter l'objet en JSON propre (utile pour les envois API)
     */
    toJSON(): ISituation {
        return {
            nomLot: this._nomLot,
            financier: this._financier.data,
            environnement: this._environnement.data
        };
    }
}