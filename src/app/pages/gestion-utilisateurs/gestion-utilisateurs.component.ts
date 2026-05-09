import { Component } from '@angular/core';
import { TableComponent } from '../../shared/components/table/table.component';
import { userHeaders, users } from '../../shared/constants';

@Component({
  selector: 'app-gestion-utilisateurs',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './gestion-utilisateurs.component.html',
  styleUrl: './gestion-utilisateurs.component.scss',
})
export class GestionUtilisateursComponent {
  users = users;
  userheaders = userHeaders;
  isOpen = false;
}
