import { Routes } from '@angular/router';
import { AddPlante } from './add-plante/add-plante';
import { Forbidden } from './forbidden/forbidden';
import { ListeFamilles } from './liste-familles/liste-familles';
import { Login } from './login/login';
import { planteGuard } from './plante-guard';
import { Plantes } from './plantes/plantes';
import { RechercheParFamille } from './recherche-par-famille/recherche-par-famille';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Register } from './register/register';
import { UpdatePlante } from './update-plante/update-plante';
import { VerifEmail } from './verif-email/verif-email';

export const routes: Routes = [
  { path: 'plantes', component: Plantes },
  { path: 'add-plante', component: AddPlante, canActivate: [planteGuard] },
  { path: 'updatePlante/:id', component: UpdatePlante },
  { path: 'rechercheParFamille', component: RechercheParFamille },
  { path: 'rechercheParNom', component: RechercheParNom },
  { path: 'listeFamilles', component: ListeFamilles },
  { path: 'login', component: Login },
  { path: 'app-forbidden', component: Forbidden },
  { path: 'register', component: Register },
  { path: 'verifEmail', component: VerifEmail },
  { path: '', redirectTo: 'plantes', pathMatch: 'full' },
];
