import { Component, OnInit,signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';import { MatyService } from './services/maty.service';
import { LotService } from './services/lot.service';
import { RaceService } from './services/race.service';
@Component({
  selector: 'app-maty',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './maty.html',
  encapsulation: ViewEncapsulation.None
})
export class MatyComponent implements OnInit {
  races = signal<any[]>([]);
  inputMatyMale = new FormControl('');
  inputMatyFemelle = new FormControl('');
  inputRace = new FormControl('');
  inputDate = new FormControl('');

  constructor(private matyService : MatyService, private lotService : LotService, private raceService : RaceService) {}

  ngOnInit() {
    this.loadRaces();
  }

  loadRaces() {
    this.raceService.getRaces().subscribe({
      next: (data) => {
        console.log(data);
          this.races.set(data);
        },
      error: (err) => console.error('Erreur lors du chargement des races', err)
    });
  }

  sendData() {
    const qte1 = parseInt(this.inputMatyMale.value || "0");
    const qte2 = parseInt(this.inputMatyFemelle.value || "0");
    const dt = new Date(this.inputDate.value || "");
    const race = this.inputRace.value || "";
    this.lotService.sendDataToSubmit(qte1, qte2, race, dt);
  }
}