import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { VoetbalService } from '../../services/voetbal.service';
import { WorldCup } from '../../models/voetbal.models';
import { vlagUrl } from '../../services/vlaggen';

@Component({
  selector: 'app-wk-overzicht',
  imports: [RouterLink],
  templateUrl: './wk-overzicht.html',
  styleUrl: './wk-overzicht.scss'
})
export class WkOverzicht {
  private voetbal = inject(VoetbalService);
  private titleService = inject(Title);
  private meta = inject(Meta);

  worldcups = signal<WorldCup[]>([]);
  zoekterm = signal('');
  laden = signal(true);
  fout = signal(false);

  gefilterd = computed(() => {
    const term = this.zoekterm().toLowerCase().trim();
    if (!term) {
      return this.worldcups();
    }
    return this.worldcups().filter(
      (wk) =>
        wk.id.toLowerCase().includes(term) ||
        wk.country.toLowerCase().includes(term) ||
        wk.winner.toLowerCase().includes(term)
    );
  });

  constructor() {
    this.titleService.setTitle("Alle WK's - Voetbalgeschiedenis");
    this.meta.updateTag({
      name: 'description',
      content: 'Overzicht van alle wereldkampioenschappen voetbal van 1930 tot 2014 met gastland en winnaar.'
    });

    this.voetbal.getWorldCups().subscribe({
      next: (data) => {
        this.worldcups.set(data);
        this.laden.set(false);
      },
      error: () => {
        this.fout.set(true);
        this.laden.set(false);
      }
    });
  }

  updateZoekterm(waarde: string) {
    this.zoekterm.set(waarde);
  }

  vlag(land: string): string | null {
    return vlagUrl(land);
  }
}
