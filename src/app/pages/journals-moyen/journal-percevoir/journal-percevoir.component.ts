import { Component } from '@angular/core';
import { TableComponent } from '../../../shared/components/table/table.component';
import { Journal } from '../../../infrastructure/types/models';
import { journalData, journalHeaders, years } from '../../../shared/constants';

@Component({
  selector: 'app-journal-percevoir',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './journal-percevoir.component.html',
  styleUrl: './journal-percevoir.component.scss',
})
export class JournalPercevoirComponent {
  journals: Journal[] = journalData;
  columns = journalHeaders;
  years = years;
}
