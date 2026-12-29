import { Component, inject } from '@angular/core';
import { PrestationsApi } from '../../api/prestations-api';
import { formatDuree, formatPrix } from '../../format';


@Component({
  imports: [],
  selector: 'app-prestations',
  styleUrl: './prestations.css',
  templateUrl: './prestations.html',
})
export class Prestations {
  protected readonly prestations = inject(PrestationsApi).prestations;

  protected readonly photos: Record<number, string> = {1: 'massage2.jpg', 2: 'massage1.jpg'};

  protected readonly formatDuree = formatDuree;
  protected readonly formatPrix = formatPrix;

}
