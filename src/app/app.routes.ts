import { Routes } from '@angular/router';
import { AddPlante } from './add-plante/add-plante';
import { Plantes } from './plantes/plantes';
import { UpdatePlante } from './update-plante/update-plante';

export const routes: Routes = [
  { path: 'plantes', component: Plantes },
  { path: 'add-plante', component: AddPlante },
  { path: 'updatePlante/:id', component: UpdatePlante },
  { path: '', redirectTo: 'plantes', pathMatch: 'full' },
];
