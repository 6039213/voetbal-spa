import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { VoetbalService } from '../../services/voetbal.service';
import { Match, WorldCup } from '../../models/voetbal.models';
import { vlagUrl } from '../../services/vlaggen';

@Component({
  selector: 'app-wk-detail',
  imports: [RouterLink],
  templateUrl: './wk-detail.html',
  styleUrl: './wk-detail.scss'
})
export class WkDetail {
  private voetbal = inject(VoetbalService);
  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private meta = inject(Meta);

  jaar = '';
  worldcup = signal<WorldCup | null>(null);
  wedstrijden = signal<Match[]>([]);
  huidigeFase = signal<'alle' | 'group' | 'finals'>('alle');
  laden = signal(true);
  fout = signal(false);

  constructor() {
    this.jaar = this.route.snapshot.paramMap.get('year') ?? '';

    this.titleService.setTitle('WK ' + this.jaar + ' - Voetbalgeschiedenis');
    this.meta.updateTag({
      name: 'description',
      content: 'Alle wedstrijden en uitslagen van het wereldkampioenschap voetbal van ' + this.jaar + '.'
    });

    this.voetbal.getWorldCups().subscribe((data) => {
      const gevonden = data.find((wk) => wk.id === this.jaar);
      this.worldcup.set(gevonden ?? null);
    });

    this.laadWedstrijden();
  }

  laadWedstrijden() {
    this.laden.set(true);
    const fase = this.huidigeFase();
    const stage = fase === 'alle' ? undefined : fase;

    this.voetbal.getMatchesByYear(this.jaar, stage).subscribe({
      next: (data) => {
        this.wedstrijden.set(data);
        this.laden.set(false);
      },
      error: () => {
        this.fout.set(true);
        this.laden.set(false);
      }
    });
  }

  kiesFase(fase: 'alle' | 'group' | 'finals') {
    this.huidigeFase.set(fase);
    this.laadWedstrijden();
  }

  vlag(land: string): string | null {
    return vlagUrl(land, 32);
  }
}
