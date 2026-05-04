import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { Famille } from '../model/famille.model';
import { Router } from '@angular/router';
import { Image } from '../model/Image.model';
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
  uploadedImage!: File;
  imagePath: any;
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

  /*addPlante() {
    this.newPlante.famille = this.familles.find((fam) => fam.idFam == this.newIdFam)!;
    this.planteService.ajouterPlante(this.newPlante).subscribe((plt) => {
      console.log(plt);
      this.router.navigate(['plantes']);
    });
  }*/
  /*addPlante() {
    this.planteService
      .uploadImage(this.uploadedImage, this.uploadedImage.name)
      .subscribe((img: Image) => {
        this.newPlante.image = img;
        this.newPlante.famille = this.familles.find((fam) => fam.idFam == this.newIdFam)!;
        this.planteService.ajouterPlante(this.newPlante).subscribe(() => {
          this.router.navigate(['plantes']);
        });
      });
  }*/
  addPlante() {
    this.newPlante.famille = this.familles.find((fam) => fam.idFam == this.newIdFam)!;
    this.planteService.ajouterPlante(this.newPlante).subscribe((plt) => {
      this.planteService
        .uploadImageFS(this.uploadedImage, this.uploadedImage.name, plt.idPlante!)
        .subscribe((response: any) => {});

      this.router.navigate(['plantes']);
    });
  }
  onImageUpload(event: any) {
    this.uploadedImage = event.target.files[0];

    var reader = new FileReader();
    reader.readAsDataURL(this.uploadedImage);
    reader.onload = (_event) => {
      this.imagePath = reader.result;
    };
  }
}
