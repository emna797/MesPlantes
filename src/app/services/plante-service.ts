import { Injectable } from '@angular/core';
import { Plante } from '../model/plante.model';

@Injectable({
  providedIn: 'root',
})
export class PlanteService {
  plantes: Plante[]; // tableau de plantes
  //plante!: Plante;
  constructor() {
    this.plantes = [
      { idPlante: 1, nomPlante: 'Rose', prixPlante: 10.5, dateAjout: new Date('01/01/2022') },
      { idPlante: 2, nomPlante: 'Lavande', prixPlante: 7.8, dateAjout: new Date('02/15/2023') },
      { idPlante: 3, nomPlante: 'Jasmin', prixPlante: 12.3, dateAjout: new Date('03/10/2024') },
    ];
  }

  // retourner la liste des plantes
  listePlantes(): Plante[] {
    return this.plantes;
  }

  // ajouter une plante
  ajouterPlante(plante: Plante) {
    this.plantes.push(plante);
  }
  supprimerProduit(plt: Plante) {
    //supprimer le produit prod du tableau produits
    const index = this.plantes.indexOf(plt, 0);
    if (index > -1) {
      this.plantes.splice(index, 1);
    }
    //ou Bien
    /*  this.plantes.forEach((cur, index) => { 
        if(prod.idPlante === cur.idPlante) { 
              this.plantes.splice(index, 1);   
           } 
     }); */
  }
  consulterPlante(id: number): Plante {
    return this.plantes.find((p) => p.idPlante === id)!;
  }
  updateProduit( plt: Plante){ 
        //chercher le produit prod du tableau produits 
      const index = this.plantes.indexOf(plt, 0); 
        if (index > -1) { 
          this.plantes.splice(index, 1); //supprimer l'ancien éléments 
          this.plantes.splice(index,0,plt); // insérer le nouvel élément 
               } 
             }
}
