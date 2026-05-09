import { Component } from '@angular/core';
import { TableComponent } from '../../../shared/components/table/table.component';
import { Journal } from '../../../infrastructure/types/models';
import { journalData, journalHeaders, years } from '../../../shared/constants';

@Component({
  selector: 'app-fiche-individuel',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './fiche-individuel.component.html',
  styleUrl: './fiche-individuel.component.scss',
})
export class FicheIndividuelComponent {
  journals: Journal[] = journalData;
  columns = journalHeaders;
  years = years;
}
