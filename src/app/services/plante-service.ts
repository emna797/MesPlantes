import { Injectable } from '@angular/core';
import { Famille } from '../model/famille.model';
import { Plante } from '../model/plante.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { FamilleWrapper } from '../model/FamilleWrapped.model';
import { Auth } from './auth';
import { Image } from '../model/Image.model';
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
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.post<Plante>(this.apiURL + '/addplant', plt, { headers: httpHeaders });*/
    return this.http.post<Plante>(this.apiURL + '/addplant', plt);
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
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.delete(url, { headers: httpHeaders });*/
    return this.http.delete(url);
  }
  consulterPlante(id: number): Observable<Plante> {
    const url = `${this.apiURL}/getbyid/${id}`;
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.get<Plante>(url, { headers: httpHeaders });*/
    return this.http.get<Plante>(url);
  }
  updatePlante(plt: Plante): Observable<Plante> {
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.put<Plante>(this.apiURL + '/updateplant', plt, { headers: httpHeaders });*/
    return this.http.put<Plante>(this.apiURL + '/updateplant', plt);
  }
  /*listeFamilles(): Observable<Famille[]> {
    return this.http.get<Famille[]>(environment.apiURL + '/fam');
  }*/
  listeFamilles(): Observable<FamilleWrapper> {
    /*let jwt = this.authService.getToken();
    jwt = 'Bearer ' + jwt;
    let httpHeaders = new HttpHeaders({ Authorization: jwt });
    return this.http.get<FamilleWrapper>(this.apiURLFam, { headers: httpHeaders });*/
    return this.http.get<FamilleWrapper>(this.apiURLFam);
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
  uploadImage(file: File, filename: string): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/upload'}`;
    return this.http.post<Image>(url, imageFormData);
  }

  loadImage(id: number): Observable<Image> {
    const url = `${this.apiURL + '/image/get/info'}/${id}`;
    return this.http.get<Image>(url);
  }
  uploadImagePlant(file: File, filename: string, idPlant: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/uploadImagePlant'}/${idPlant}`;
    return this.http.post(url, imageFormData);
  }
  supprimerImage(id: number) {
    const url = `${this.apiURL}/image/delete/${id}`;
    return this.http.delete(url, httpOptions);
  }
  uploadImageFS(file: File, filename: string, idPlant: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/uploadFS'}/${idPlant}`;
    return this.http.post(url, imageFormData);
  }
}
