import { Component, OnInit,signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';import { MatyService } from './services/maty.service';
import { LotService } from './services/lot.service';
@Component({
  selector: 'app-maty',
  imports: [CommonModule, ReactiveFormsModule, FormControl],
  templateUrl: './maty.html',
  encapsulation: ViewEncapsulation.None
})
export class MatyComponent implements OnInit {
  lots = signal<any[]>([]);
  inputMatyMale = new FormControl('');
  inputMatyFemelle = new FormControl('');
  inputLot = new FormControl('');
  inputDate = new FormControl('');

  constructor(private matyService : MatyService, private lotService : LotService) {}

  ngOnInit() {
    this.loadLot();
  }

  loadLot(){
    this.lotService.getLots().subscribe({
        next: (data) => {
          console.log(data);
            this.lots.set(data);
          },
        error: (err) => console.error('Erreur lors du chargement des races', err)
      });
  }

  sendData() {
    const qte1 = parseInt(this.inputMatyMale.value || "0");
    const qte2 = parseInt(this.inputMatyFemelle.value || "0");
    const dt = new Date(this.inputDate.value || "");
    const lot= this.inputLot.value || "";
    this.matyService.insertMaty(qte1, qte2, dt, lot);
  }
}