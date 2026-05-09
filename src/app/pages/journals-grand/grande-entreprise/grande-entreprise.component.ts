import { Component } from '@angular/core';
import { FicheIndividuelComponent } from '../../journals-moyen/fiche-individuel/fiche-individuel.component';
import { JournalPercevoirComponent } from '../../journals-moyen/journal-percevoir/journal-percevoir.component';
import { JournalPercuComponent } from '../../journals-moyen/journal-percu/journal-percu.component';
import { Tab } from '../../../infrastructure/types/models';

@Component({
  selector: 'app-grande-entreprise',
  standalone: true,
  imports: [FicheIndividuelComponent, JournalPercevoirComponent, JournalPercuComponent],
  templateUrl: './grande-entreprise.component.html',
  styleUrl: './grande-entreprise.component.scss',
})
export class GrandeEntrepriseComponent {
  selectedTab: string = 'fiche_individuel';
  tabs: Tab[] = [
    {
      id: 'fiche_individuel',
      label: 'Fiche Individuel',
    },
    {
      id: 'journal_a_percevoir',
      label: 'Journal a percevoir',
    },
    {
      id: 'journal_percu',
      label: 'Journal Percu',
    },
  ];

  selectTab(tabId: string): void {
    this.selectedTab = tabId;
  }

  getActiveTab(): Tab | undefined {
    return this.tabs.find((tab) => tab.id === this.selectedTab);
  }
}
