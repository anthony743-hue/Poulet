import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Situation, ISituation } from '../entity/situation';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SituationService {
  private readonly API_URL = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getRaces(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/races`);
  }

  getSituations(idRace?: string): Observable<Situation[]> {
    const url = idRace ? `${this.API_URL}/situations?idRace=${idRace}` : `${this.API_URL}/situations`;
    return this.http.get<ISituation[]>(url).pipe(
      map(list => list.map(item => new Situation(item)))
    );
  }
}