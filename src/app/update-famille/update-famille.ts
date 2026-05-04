import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Famille } from '../model/famille.model';
import { CommonModule } from '@angular/common';
import { EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-update-famille',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-famille.html',
  styles: ``,
})
export class UpdateFamille implements OnInit {
  @Input()
  famille!: Famille;
  @Input()
  ajout: boolean=true;
  @Output()
  familleUpdated = new EventEmitter<Famille>();
  

  constructor() {}
  ngOnInit(): void {
    console.log('ngOnInit du composant UpdateFamille ', this.famille);
  }
  saveFamille() {
    this.familleUpdated.emit(this.famille);
  }
}
