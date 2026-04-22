import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { Famille } from '../model/famille.model';
import { Plante } from '../model/plante.model';
import { FormsModule } from '@angular/forms';
import { PlanteService } from '../services/plante-service';

@Component({
  selector: 'app-recherche-par-famille',
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-famille.html',
  styles: ``,
})
export class RechercheParFamille implements OnInit {
  plantes!: Plante[];
  IdFamille!: number;
  familles!: Famille[];
  constructor(private planteService: PlanteService) {}
  ngOnInit(): void {
    this.planteService.listeFamilles().subscribe((fams: any) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });
  }
  onChange() {
    this.planteService.rechercherParFamille(this.IdFamille).subscribe((plts: any) => {
      this.plantes = plts;
    });
  }
}
