import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Lot } from '../models/lot.model';

@Injectable({ providedIn: 'root' })
export class LotService {
  private readonly API_URL = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getLots(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/lot`);
  }

  sendDataToSubmit(quantiteMale: number, quantiteFemelle: number, race: string, date: Date){
    const temp: Lot = {
      id: "",
      nom: "",
      idMvtOrigine: "",
      idRace: race,
      dateNaissance: date,
      quantite: 0,
      quantiteMale: quantiteMale,
      quantiteFemelle: quantiteFemelle,
      pu: 0
    };
    return this.http.post(this.API_URL + "/insert", temp);
  }
}