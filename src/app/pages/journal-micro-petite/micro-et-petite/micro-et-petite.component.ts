import { Component } from '@angular/core';
import { Tab } from '../../../infrastructure/types/models';
import { FicheIndividuelComponent } from '../../journals-moyen/fiche-individuel/fiche-individuel.component';
import { JournalPercevoirComponent } from '../../journals-moyen/journal-percevoir/journal-percevoir.component';
import { JournalPercuComponent } from '../../journals-moyen/journal-percu/journal-percu.component';

@Component({
  selector: 'app-micro-et-petite',
  standalone: true,
  imports: [FicheIndividuelComponent, JournalPercevoirComponent, JournalPercuComponent],
  templateUrl: './micro-et-petite.component.html',
  styleUrl: './micro-et-petite.component.scss',
})
export class MicroEtPetiteComponent {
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
