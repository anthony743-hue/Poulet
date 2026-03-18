import { Component, signal, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AtodyService } from './services/atody.service';
import { LotService } from './services/lot.service';
@Component({
  selector: 'app-atody',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './atody.html',
  encapsulation: ViewEncapsulation.None
})
export class AtodyComponent implements OnInit {
  lots = signal<any[]>([]);
  inputLot = new FormControl('');
  inputAtody = new FormControl('');
  inputDate = new FormControl('');

  constructor(private atodyService : AtodyService, private lotService : LotService) {}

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
    const qte = parseInt(this.inputAtody.value || "0");
    let dt = new Date();
    if(this.inputDate.value){
        dt = new Date(this.inputDate.value);
    }
    this.atodyService.insertAtody(qte, dt);
  }
}