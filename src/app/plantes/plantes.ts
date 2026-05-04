import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { Image } from '../model/Image.model';
@Component({
  selector: 'app-plantes',
  imports: [CommonModule, RouterLink],
  templateUrl: './plantes.html',
})
export class Plantes implements OnInit {
  //plantes?: Plante[];
  plantes: Plante[] = [];
  apiurl: string = 'http://localhost:8082/plantes/api';
  constructor(
    private planteService: PlanteService,
    public authService: Auth,
  ) {}

  ngOnInit(): void {
    this.chargerPlantes();
  }

  /*chargerPlantes() {
    this.planteService.listePlante().subscribe((plt: Plante[]) => {
      console.log(plt);
      this.plantes = plt;

      this.plantes.forEach((plt) => {
        this.planteService.loadImage(plt.image.idImage).subscribe((img: Image) => {
          plt.imageStr = 'data:' + img.type + ';base64,' + img.image;
        });
      });
    });
  }*/
  /*chargerPlantes() {
    this.planteService.listePlante().subscribe((plt) => {
      this.plantes = plt;
      this.plantes.forEach((plt) => {
        plt.imageStr = 'data:' + plt.images[0].type + ';base64,' + plt.images[0].image;
      });
    });
  }*/
  chargerPlantes() {
    this.planteService.listePlante().subscribe((plt) => {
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
