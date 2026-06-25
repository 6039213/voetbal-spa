import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { VoetbalService } from '../../services/voetbal.service';
import { Year } from '../../models/voetbal.models';
import { vlagUrl } from '../../services/vlaggen';

@Component({
  selector: 'app-landen',
  imports: [RouterLink],
  templateUrl: './landen.html',
  styleUrl: './landen.scss'
})
export class Landen {
  private voetbal = inject(VoetbalService);
  private titleService = inject(Title);
  private meta = inject(Meta);

  landen = signal<string[]>([]);
  zoekterm = signal('');
  laden = signal(true);
  fout = signal(false);

  gekozenLand = signal<string | null>(null);
  jarenVanLand = signal<Year[]>([]);

  gefilterd = computed(() => {
    const term = this.zoekterm().toLowerCase().trim();
    if (!term) {
      return this.landen();
    }
    return this.landen().filter((land) => land.toLowerCase().includes(term));
  });

  constructor() {
    this.titleService.setTitle('Deelnemende landen - Voetbalgeschiedenis');
    this.meta.updateTag({
      name: 'description',
      content: 'Overzicht van alle landen die hebben deelgenomen aan de WK voetbal van 1930 tot 2014.'
    });

    this.voetbal.getCountries().subscribe({
      next: (data) => {
        const schoon = data
          .map((land) => land.home_team_name.replace('rn">', '').trim())
          .filter((naam) => naam.length > 1)
          .sort();
        this.landen.set(schoon);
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

  toonJaren(land: string) {
    this.gekozenLand.set(land);
    this.jarenVanLand.set([]);
    this.voetbal.getYearsByCountry(land).subscribe((data) => this.jarenVanLand.set(data));
  }

  sluitVenster() {
    this.gekozenLand.set(null);
  }

  vlag(land: string): string | null {
    return vlagUrl(land);
  }
}
