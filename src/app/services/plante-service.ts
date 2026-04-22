import { Injectable } from '@angular/core';
import { Famille } from '../model/famille.model';
import { Plante } from '../model/plante.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { FamilleWrapper } from '../model/FamilleWrapped.model';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root',
})
export class PlanteService {
  apiURLFam: string = 'http://localhost:8082/plantes/fam';
  plantes!: Plante[]; // tableau de plantes
  familles!: Famille[];
  //plante!: Plante;
  constructor(private http: HttpClient) {}

  // retourner la liste des plantes
  listePlante(): Observable<Plante[]> {
    return this.http.get<Plante[]>(environment.apiURL);
  }

  // ajouter une plante
  /*ajouterPlante(plante: Plante) {
    this.plantes.push(plante);
  }*/
  ajouterPlante(plt: Plante): Observable<Plante> {
    return this.http.post<Plante>(environment.apiURL, plt, httpOptions);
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
    const url = `${environment.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }
  consulterPlante(id: number): Observable<Plante> {
    const url = `${environment.apiURL}/${id}`;
    return this.http.get<Plante>(url);
  }
  updatePlante(plt: Plante): Observable<Plante> {
    return this.http.put<Plante>(environment.apiURL, plt, httpOptions);
  }
  /*listeFamilles(): Observable<Famille[]> {
    return this.http.get<Famille[]>(environment.apiURL + '/fam');
  }*/
  listeFamilles(): Observable<FamilleWrapper> {
    return this.http.get<FamilleWrapper>(this.apiURLFam);
  }
  /*consulterFamille(id: number): Famille {
    return this.familles.find((fam) => fam.idFam == id)!;
  }*/
  rechercherParFamille(idFam: number): Observable<Plante[]> {
    const url = `${environment.apiURL}/plantFam/${idFam}`;
    return this.http.get<Plante[]>(url);
  }
  rechercherParNom(nom: string): Observable<Plante[]> {
    const url = `${environment.apiURL}/plantsByName/${nom}`;
    return this.http.get<Plante[]>(url);
  }
}
