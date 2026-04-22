import { Routes } from '@angular/router';
import { AddPlante } from './add-plante/add-plante';
import { Plantes } from './plantes/plantes';
import { RechercheParFamille } from './recherche-par-famille/recherche-par-famille';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { UpdatePlante } from './update-plante/update-plante';

export const routes: Routes = [
  { path: 'plantes', component: Plantes },
  { path: 'add-plante', component: AddPlante },
  { path: 'updatePlante/:id', component: UpdatePlante },
  { path: 'rechercheParFamille', component: RechercheParFamille },
  { path: 'rechercheParNom', component: RechercheParNom },
  { path: '', redirectTo: 'plantes', pathMatch: 'full' },
];
