export interface Lot {
    id: string;
    nom: string;
    idRace: string;
    dateNaissance: Date;
    idMvtOrigine?: string | null;
    pu: number;
    quantite?: number | null;
    quantiteMale?: number;
    quantiteFemelle?: number
  }