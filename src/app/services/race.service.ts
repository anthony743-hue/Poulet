import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { throwError, Observable } from "rxjs";
import { Race} from "../models/race.model";
import { timeout, catchError } from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class RaceService {
    private readonly API_URL = 'http://localhost:3000/api/races';
    constructor(private http: HttpClient){}

    getRaces(): Observable<Race[]>{
        return this.http.get<Race[]>(this.API_URL).pipe(
            timeout(30000),
            catchError(err => {
                if(err.name === 'TimeoutError'){
                    return throwError(() => new Error('LE serveur est lent'))
                }
                return throwError(() => err);
            })
        );
    }
}