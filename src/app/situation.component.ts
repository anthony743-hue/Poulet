import { Component, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { SituationService } from './services/situation.service';
import { Situation } from './entity/situation';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Race } from './models/race.model';
import { RaceService } from './services/race.service';
@Component({
  selector: 'app-situation',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './situation.html',
  encapsulation: ViewEncapsulation.None
})
export class SituationComponent implements OnInit {
  races = signal<Race[]>([]);
  situations = signal<Situation[]>([]);
  selectedRaceId = signal<string>('');
  inputSituation = new FormControl('');

  constructor(
    private stService: SituationService, 
    private raceService: RaceService
  ) {}

  ngOnInit() {
    this.loadRaces();
  }

  onRaceChange(event: Event){
    const elmt = event.target as HTMLSelectElement;
    this.selectedRaceId.set(elmt.value);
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

  chargerSituations() {
    const raceId = this.selectedRaceId();
    const date = this.inputSituation.value;
    let objDate = new Date();
    if(date){
      objDate = new Date(date);
    }
    
    this.stService.getSituations(raceId, objDate).subscribe({
      next: (data) => this.situations.set(data),
      error: (err) => console.error('Erreur lors du chargement des situations', err)
    });
  }
}