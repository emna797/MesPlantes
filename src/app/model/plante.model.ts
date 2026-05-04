import { Famille } from './famille.model';
import { Image } from './Image.model';
export class Plante {
  idPlante?: number;
  nomPlante?: string;
  prixPlante?: number;
  dateAjout?: Date;
  famille?: Famille;
  image!: Image;
  imageStr!: string;

  images!: Image[];
}
