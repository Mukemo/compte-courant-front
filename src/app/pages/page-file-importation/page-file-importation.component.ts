import { Component } from '@angular/core';
import { companyTypes, extensions } from '../../shared/constants';

@Component({
  selector: 'app-page-file-importation',
  standalone: true,
  imports: [],
  templateUrl: './page-file-importation.component.html',
  styleUrl: './page-file-importation.component.scss',
})
export class PageFileImportationComponent {
  companyTypes = companyTypes;
  extensions = extensions;
}
