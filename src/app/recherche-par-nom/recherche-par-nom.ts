import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { OnInit } from '@angular/core';
import { SearchFilterPipe } from '../search-filter-pipe';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [FormsModule, CommonModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styles: ``,
})
export class RechercheParNom implements OnInit {
  nomPlante!: string;
  plantes!: Plante[];
  allPlantes: Plante[] = [];
  searchTerm!: string;
  constructor(private planteService: PlanteService) {}
  ngOnInit(): void {
    this.planteService.listePlante().subscribe((plt: any) => {
      console.log(plt);
      this.plantes = plt;
    });
    //this.plantes = [];
  }
  rechercherPlants() {
    if (this.nomPlante)
      //if  (this.nomplante !=="")
      this.planteService.rechercherParNom(this.nomPlante).subscribe((plt: any) => {
        console.log(plt);
        this.plantes = plt;
      });
    else
      this.planteService.listePlante().subscribe((plt: any) => {
        console.log(plt);
        this.plantes = plt;
      });
  }
  onKeyUp(filterText: string) {
    this.plantes = this.allPlantes.filter((item) =>
      item.nomPlante?.toLowerCase().includes(filterText),
    );
  }
}
