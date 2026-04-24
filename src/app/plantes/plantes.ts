import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-plantes',
  imports: [CommonModule, RouterLink],
  templateUrl: './plantes.html',
})
export class Plantes implements OnInit {
  //plantes?: Plante[];
  plantes!: Plante[];
  constructor(
    private planteService: PlanteService,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.chargerPlantes();
  }

  chargerPlantes() {
    this.planteService.listePlante().subscribe((plt: Plante[]) => {
      console.log(plt);
      this.plantes = plt;
    });
  }
  supprimerPlante(p: Plante) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf)
      this.planteService.supprimerPlante(p.idPlante!).subscribe(() => {
        console.log('plante supprimé');
        this.chargerPlantes();
      });
  }
}
