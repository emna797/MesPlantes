import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-plantes',
  imports: [CommonModule, RouterLink],
  templateUrl: './plantes.html',
})
export class Plantes implements OnInit {
  plantes?: Plante[];

  constructor(private planteService: PlanteService) {}

  ngOnInit(): void {
    this.plantes = this.planteService.listePlantes();
  }
  supprimerPlante(plt: Plante) {
    //console.log(plt);
    let conf = confirm('Etes-vous sûr ?');
    if (conf) this.planteService.supprimerProduit(plt);
  }
}
