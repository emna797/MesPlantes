import { Injectable } from '@angular/core';
import { Famille } from '../model/famille.model';
import { Plante } from '../model/plante.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { FamilleWrapper } from '../model/FamilleWrapped.model';
import { Auth } from './auth';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root',
})
export class PlanteService {
  apiURLFam: string = 'http://localhost:8082/plantes/fam';
  apiURL: string = 'http://localhost:8082/plantes/api';
  plantes!: Plante[]; // tableau de plantes
  familles!: Famille[];
  //plante!: Plante;
  constructor(
    private http: HttpClient,
    private authService: Auth,
  ) {}

  // retourner la liste des plantes
  listePlante(): Observable<Plante[]> {
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });*/
    return this.http.get<Plante[]>(this.apiURL + '/all' /*, { headers: httpHeaders }*/);
  }

  // ajouter une plante
  /*ajouterPlante(plante: Plante) {
    this.plantes.push(plante);
  }*/
  ajouterPlante(plt: Plante): Observable<Plante> {
    let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.post<Plante>(this.apiURL + '/addplant', plt, { headers: httpHeaders });
  }
  /*supprimerPlante(plt: Plante) {
    //supprimer le produit prod du tableau produits
    const index = this.plantes.indexOf(plt, 0);
    if (index > -1) {
      this.plantes.splice(index, 1);
    }
    //ou Bien
    //  this.plantes.forEach((cur, index) => { 
        if(prod.idPlante === cur.idPlante) { 
              this.plantes.splice(index, 1);   
           } 
     }); 
  }*/
  supprimerPlante(id: number) {
    const url = `${this.apiURL}/delplant/${id}`;
    let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.delete(url, { headers: httpHeaders });
  }
  consulterPlante(id: number): Observable<Plante> {
    const url = `${this.apiURL}/getbyid/${id}`;
    let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.get<Plante>(url, { headers: httpHeaders });
  }
  updatePlante(plt: Plante): Observable<Plante> {
    let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.put<Plante>(this.apiURL + '/updateplant', plt, { headers: httpHeaders });
  }
  /*listeFamilles(): Observable<Famille[]> {
    return this.http.get<Famille[]>(environment.apiURL + '/fam');
  }*/
  listeFamilles(): Observable<FamilleWrapper> {
    let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.get<FamilleWrapper>(this.apiURLFam, { headers: httpHeaders });
  }
  /*consulterFamille(id: number): Famille {
    return this.familles.find((fam) => fam.idFam == id)!;
  }*/
  rechercherParFamille(idFam: number): Observable<Plante[]> {
    const url = `${this.apiURL}/plantFam/${idFam}`;
    return this.http.get<Plante[]>(url);
  }
  rechercherParNom(nom: string): Observable<Plante[]> {
    const url = `${this.apiURL}/plantsByName/${nom}`;
    return this.http.get<Plante[]>(url);
  }
  ajouterFamille(fam: Famille): Observable<Famille> {
    return this.http.post<Famille>(this.apiURLFam, fam, httpOptions);
  }
}
