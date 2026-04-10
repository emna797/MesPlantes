import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';

@Component({
  selector: 'app-add-plante',
  imports: [FormsModule],
  templateUrl: './add-plante.html',
})
export class AddPlante implements OnInit {
  newPlante = new Plante();
  message!: string;
  constructor(private planteService: PlanteService) {}
  ngOnInit(): void {}
  addPlante() {
    //console.log(this.newPlante);
    this.planteService.ajouterPlante(this.newPlante);
    this.message = 'Plante ' + this.newPlante.nomPlante + ' ajouté avec succés!';
  }
}
