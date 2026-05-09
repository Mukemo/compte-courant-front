import { Routes } from '@angular/router';
import { PageAccueilComponent } from './pages/page-accueil/page-accueil.component';
import { MoyenEntrepriseComponent } from './pages/journals-moyen/moyen-entreprise/moyen-entreprise.component';
import { GrandeEntrepriseComponent } from './pages/journals-grand/grande-entreprise/grande-entreprise.component';
import { GestionUtilisateursComponent } from './pages/gestion-utilisateurs/gestion-utilisateurs.component';
import { PageProfileComponent } from './pages/page-profile/page-profile.component';
import { PageFileImportationComponent } from './pages/page-file-importation/page-file-importation.component';
import { MicroEtPetiteComponent } from './pages/journal-micro-petite/micro-et-petite/micro-et-petite.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'accueil', component: PageAccueilComponent },
  { path: 'moyenne-entreprise', component: MoyenEntrepriseComponent },
  { path: 'grande-entreprise', component: GrandeEntrepriseComponent },
  { path: 'micro-petite-entreprise', component: MicroEtPetiteComponent },
  { path: 'gestion-utilisateurs', component: GestionUtilisateursComponent },
  { path: 'utilisateur-profile', component: PageProfileComponent },
  { path: 'importation-fichier', component: PageFileImportationComponent },
  { path: 'utilisateur-authentification', component: LoginPageComponent },
];
