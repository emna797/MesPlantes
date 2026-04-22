import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { Famille } from '../model/famille.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-plante',
  imports: [FormsModule],
  templateUrl: './add-plante.html',
})
export class AddPlante implements OnInit {
  newPlante = new Plante();
  familles!: Famille[];
  newIdFam!: number;
  newFamille!: Famille;
  message!: string;
  constructor(
    private planteService: PlanteService,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.planteService.listeFamilles().subscribe((fams) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });
  }

  addPlante() {
    this.newPlante.famille = this.familles.find((fam) => fam.idFam == this.newIdFam)!;
    this.planteService.ajouterPlante(this.newPlante).subscribe((plt) => {
      console.log(plt);
      this.router.navigate(['plantes']);
    });
  }
}
