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

  getSituations(idRace?: string, daty?: Date): Observable<Situation[]> {
    const valDate = daty?.toISOString().split('T')[0];
    const url = this.API_URL + '/situations?idRace=' + idRace + "&date=" + valDate;
    return this.http.get<Situation[]>(url);
  }
}