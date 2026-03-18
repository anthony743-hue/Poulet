import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Race} from "../models/race.model";

@Injectable({
    providedIn: 'root'
})
export class MatyService {
    private readonly API_URL = 'http://localhost:3000/api/maty';
    constructor(private http: HttpClient){}

    insertMaty(quantiteMale: number, quantiteFemelle: number, date: Date, lot: string): Observable<Race[]>{
        let dateStr = date.toISOString().split("T")[0];
        let url = this.API_URL + "quantiteM=" + quantiteMale + '&quantiteF=' + quantiteFemelle + "&lot=" + lot+ "&date=" + date;
        return this.http.get<Race[]>(url);
    }
}