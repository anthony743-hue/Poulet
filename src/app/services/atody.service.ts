import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Race} from "../models/race.model";

@Injectable({
    providedIn: 'root'
})
export class AtodyService {
    private readonly API_URL = 'http://localhost:3000/api/lotAtody';
    constructor(private http: HttpClient){}

    insertAtody(quantite: number, date: Date): Observable<Race[]>{
        let dateStr = date.toISOString().split("T")[0];
        let url = this.API_URL + "quantite=" + quantite + '&date=' + dateStr;
        return this.http.get<Race[]>(url);
    }
}