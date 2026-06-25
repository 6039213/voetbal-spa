import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

import { VoetbalService } from '../../services/voetbal.service';
import { Match, Player } from '../../models/voetbal.models';
import { vlagUrl } from '../../services/vlaggen';

@Component({
  selector: 'app-wedstrijd-detail',
  imports: [],
  templateUrl: './wedstrijd-detail.html',
  styleUrl: './wedstrijd-detail.scss'
})
export class WedstrijdDetail {
  private voetbal = inject(VoetbalService);
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private titleService = inject(Title);
  private meta = inject(Meta);

  wedstrijd = signal<Match | null>(null);
  spelers = signal<Player[]>([]);
  laden = signal(true);
  fout = signal(false);

  thuisBasis = computed(() => this.basisVanTeam(this.wedstrijd()?.home_team_initials));
  thuisWissels = computed(() => this.wisselsVanTeam(this.wedstrijd()?.home_team_initials));
  uitBasis = computed(() => this.basisVanTeam(this.wedstrijd()?.away_team_initials));
  uitWissels = computed(() => this.wisselsVanTeam(this.wedstrijd()?.away_team_initials));

  constructor() {
    const matchid = this.route.snapshot.paramMap.get('matchid') ?? '';

    this.voetbal.getMatchByMatchId(matchid).subscribe({
      next: (data) => {
        this.wedstrijd.set(data);
        this.laden.set(false);
        if (data) {
          this.titleService.setTitle(
            data.home_team_name + ' - ' + data.away_team_name + ' | Voetbalgeschiedenis'
          );
          this.meta.updateTag({
            name: 'description',
            content:
              'Details van de wedstrijd ' + data.home_team_name + ' tegen ' + data.away_team_name +
              ' op het WK van ' + data.year + '.'
          });
        }
      },
      error: () => {
        this.fout.set(true);
        this.laden.set(false);
      }
    });

    this.voetbal.getPlayersByMatchId(matchid).subscribe({
      next: (data) => this.spelers.set(data),
      error: () => this.spelers.set([])
    });
  }

  private spelersVanTeam(initials: string | undefined): Player[] {
    if (!initials) {
      return [];
    }
    return this.spelers()
      .filter((speler) => speler.team_initials === initials)
      .sort((a, b) => Number(a.shirtnumber) - Number(b.shirtnumber));
  }

  private basisVanTeam(initials: string | undefined): Player[] {
    return this.spelersVanTeam(initials).filter((speler) => speler.lineup === 'S');
  }

  private wisselsVanTeam(initials: string | undefined): Player[] {
    return this.spelersVanTeam(initials).filter((speler) => speler.lineup !== 'S');
  }

  coachVan(initials: string | undefined): string {
    const speler = this.spelers().find((s) => s.team_initials === initials && s.coach_name);
    return speler ? speler.coach_name : 'Onbekend';
  }

  vlag(land: string): string | null {
    return vlagUrl(land);
  }

  terug() {
    this.location.back();
  }
}
