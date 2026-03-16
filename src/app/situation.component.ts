import { Component, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { SituationService } from './services/situation.service';
import { Situation } from './entity/situation';
import { CommonModule } from '@angular/common';
import { Race } from './models/race.model';
import { RaceService } from './services/race.service';
@Component({
  selector: 'app-situation',
  imports: [CommonModule],
  templateUrl: './situation.html',
  encapsulation: ViewEncapsulation.None
})
export class SituationComponent implements OnInit {
  races = signal<Race[]>([]);
  situations = signal<Situation[]>([]);
  selectedRaceId = signal<string>('');

  constructor(
    private stService: SituationService, 
    private raceService: RaceService
  ) {}

  ngOnInit() {
    this.loadRaces();
  }

  loadRaces() {
    this.raceService.getRaces().subscribe({
      next: (data) => {
          if( Array.isArray(data) ){
            this.races.set(data);
          } else {
            console.error("Donne recus avec succes : " + data[0]);
            console.error("Ce n'est pas un tableau ! C'est un :", typeof data);
          }
        },
      error: (err) => console.error('Erreur lors du chargement des races', err)
    });
  }

  chargerSituations() {
    const raceId = this.selectedRaceId();
    if (!raceId) return;
    
    this.stService.getSituations(raceId).subscribe({
      next: (data) => this.situations.set(data),
      error: (err) => console.error('Erreur lors du chargement des situations', err)
    });
  }
}