import { Component } from '@angular/core';
import { Tab } from '../../../infrastructure/types/models';
import { FicheIndividuelComponent } from '../fiche-individuel/fiche-individuel.component';
import { JournalPercevoirComponent } from '../journal-percevoir/journal-percevoir.component';
import { JournalPercuComponent } from '../journal-percu/journal-percu.component';

@Component({
  selector: 'app-moyen-entreprise',
  standalone: true,
  imports: [FicheIndividuelComponent, JournalPercevoirComponent, JournalPercuComponent],
  templateUrl: './moyen-entreprise.component.html',
  styleUrl: './moyen-entreprise.component.scss',
})
export class MoyenEntrepriseComponent {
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
