import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Plat } from './models/plat.model';
import { CommonModule } from '@angular/common';
import { RaceService } from './services/race.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterLinkActive, RouterLink],
  templateUrl: './app.html',
  styleUrl: '../assets/css/bootstrap.min.css'
})
export class App {
  // protected readonly title = signal('Poulet');
  // plats = signal<Plat[]>([]);

  // constructor(private platService: PlatService){}

  // ngOnInit(): void {
  //   // this.platService.getPlats().subscribe({
  //   //   next: (data) => {
  //   //     this.plats.set(data);
  //   //     console.log('Plats charges');
  //   //   },
  //   //   error: (err) => console.error('Erreur ', err)
  //   // });
  // }
}
