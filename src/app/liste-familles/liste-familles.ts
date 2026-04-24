import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { Famille } from '../model/famille.model';
import { PlanteService } from '../services/plante-service';
import { UpdateFamille } from '../update-famille/update-famille';

@Component({
  selector: 'app-liste-familles',
  imports: [UpdateFamille, CommonModule],
  templateUrl: './liste-familles.html',
  styles: ``,
})
export class ListeFamilles implements OnInit {
  familles!: Famille[];
  ajout: boolean = true;
  updatedFam: Famille = { idFam: null, nomFam: '' };
  constructor(private planteService: PlanteService) {}
  ngOnInit(): void {
    /*this.planteService.listeFamilles().subscribe((fams: any) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });*/
    this.chargerFamilles();
  }
  chargerFamilles() {
    this.planteService.listeFamilles().subscribe((fams: any) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });
  }
  familleUpdated(fam: Famille) {
    console.log('famille recu du composant updateFamille', fam);
    this.planteService.ajouterFamille(fam).subscribe(() => this.chargerFamilles());
  }
  updateFam(fam: Famille) {
    this.updatedFam = fam;
    this.ajout = false;
  }
}
