import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Famille } from '../model/famille.model';
import { Image } from '../model/Image.model';
@Component({
  selector: 'app-update-plante',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-plante.html',
  styles: ``,
})
export class UpdatePlante implements OnInit {
  currentPlante = new Plante();
  familles!: Famille[];
  updatedFamId!: number;
  myImage!: string;
  uploadedImage!: File;
  isImageUpdated: Boolean = false;
  constructor(
    private activatedRoute: ActivatedRoute,
    private planteService: PlanteService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.planteService.listeFamilles().subscribe((fams: any) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });

    this.planteService
      .consulterPlante(this.activatedRoute.snapshot.params['id'])
      .subscribe((plt) => {
        this.currentPlante = plt;
        this.updatedFamId = plt.famille?.idFam!;
        /*this.currentPlante.famille?.idFam!;

        this.planteService.loadImage(this.currentPlante.image.idImage).subscribe((img: Image) => {
          this.myImage = 'data:' + img.type + ';base64,' + img.image;*/
      });
  }

  /*UpdatePlante() {
    this.currentPlante.famille = this.familles.find((fam) => fam.idFam == this.updatedFamId)!;
    this.planteService.updatePlante(this.currentPlante).subscribe((plt) => {
      this.router.navigate(['plantes']);
    });
  }*/
  /*UpdatePlante() {
    this.currentPlante.famille = this.familles.find((fam) => fam.idFam == this.updatedFamId)!;
    //tester si l'image du produit a été modifiée
    if (this.isImageUpdated) {
      this.planteService
        .uploadImage(this.uploadedImage, this.uploadedImage.name)
        .subscribe((img: Image) => {
          this.currentPlante.image = img;

          this.planteService.updatePlante(this.currentPlante).subscribe((plt) => {
            this.router.navigate(['plantes']);
          });
        });
    } else {
      this.planteService.updatePlante(this.currentPlante).subscribe((plt) => {
        this.router.navigate(['plantes']);
      });
    }
  }*/
  UpdatePlante() {
    this.currentPlante.famille = this.familles.find((fam) => fam.idFam == this.updatedFamId)!;
    this.planteService.updatePlante(this.currentPlante).subscribe((plt) => {
      this.router.navigate(['plantes']);
    });
  }

  formatDate(date?: Date): string {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  }
  onImageUpload(event: any) {
    if (event.target.files && event.target.files.length) {
      this.uploadedImage = event.target.files[0];
      this.isImageUpdated = true;
      const reader = new FileReader();
      reader.readAsDataURL(this.uploadedImage);
      reader.onload = () => {
        this.myImage = reader.result as string;
      };
    }
  }
  onAddImagePlante() {
    this.planteService
      .uploadImagePlant(this.uploadedImage, this.uploadedImage.name, this.currentPlante.idPlante!)
      .subscribe((img: Image) => {
        this.currentPlante.images.push(img);
      });
  }
  supprimerImage(img: Image) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf)
      this.planteService.supprimerImage(img.idImage).subscribe(() => {
        //supprimer image du tableau currentProduit.images
        const index = this.currentPlante.images.indexOf(img, 0);
        if (index > -1) {
          this.currentPlante.images.splice(index, 1);
        }
      });
  }
}
