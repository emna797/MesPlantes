import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Plante } from '../model/plante.model';
import { PlanteService } from '../services/plante-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-plante',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-plante.html',
  styles: ``,
})
export class UpdatePlante implements OnInit {
  currentPlante = new Plante();
  constructor(
    private activatedRoute: ActivatedRoute,
    private planteService: PlanteService,
    private router: Router,
  ) {}
  ngOnInit(): void {
    //console.log(this.activatedRoute.snapshot.params['id']);

    const id = Number(this.activatedRoute.snapshot.params['id']);
    this.currentPlante = this.planteService.consulterPlante(id)!;

    console.log(this.currentPlante);
  }
  UpdatePlante() {
    //console.log(this.currentPlante);
    this.planteService.updateProduit(this.currentPlante);
    this.router.navigate(['plantes']);
  }
  formatDate(date?: Date): string {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  }
}
