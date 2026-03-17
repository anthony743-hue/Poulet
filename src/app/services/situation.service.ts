import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Situation } from '../entity/situation';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SituationService {
  private readonly API_URL = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getRaces(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/races`);
  }

  getSituations(idRace: string, daty: Date): Observable<Situation[]> {
    const valDate = daty.toISOString().split('T')[0];
    const url = `${this.API_URL}/situations?idRace=${idRace}&date=${valDate}`;

    // On reçoit un objet { "Lot01": {...}, "Lot02": {...} }
    return this.http.get<{ [key: string]: Situation }>(url).pipe(
      map(obj => {
        // On transforme l'objet en tableau de Situations
        // On peut injecter la clé (idLot) dans l'objet si nécessaire
        return Object.entries(obj).map(([key, value]) => ({
          ...value,
          idLot: key // Optionnel : pour garder une trace de l'ID du lot
        }));
      })
    );
  }
}