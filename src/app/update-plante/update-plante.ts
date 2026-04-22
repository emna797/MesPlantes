import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Famille } from '../model/famille.model';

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

  constructor(
    private activatedRoute: ActivatedRoute,
    private planteService: PlanteService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.planteService.listeFamilles().subscribe((fams) => {
      this.familles = fams._embedded.familles;
      console.log(fams);
    });

    this.planteService
      .consulterPlante(this.activatedRoute.snapshot.params['id'])
      .subscribe((plt) => {
        this.currentPlante = plt;
        this.updatedFamId = this.currentPlante.famille?.idFam!;
      });
  }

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
}
