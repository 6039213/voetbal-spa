import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';

import { WorldCup, Match, Player, Year, Country } from '../models/voetbal.models';

@Injectable({ providedIn: 'root' })
export class VoetbalService {
  private http = inject(HttpClient);
  private basisUrl = 'https://webteacher.nl/voetbal/json.php';
  private spelersCache$?: Observable<Player[]>;

  private getJson<T>(params: Record<string, string>): Observable<T> {
    return this.http
      .get(this.basisUrl, { params, responseType: 'arraybuffer' })
      .pipe(
        map((buffer) => {
          const tekst = new TextDecoder('windows-1252').decode(buffer);
          return JSON.parse(tekst) as T;
        })
      );
  }

  getWorldCups(): Observable<WorldCup[]> {
    return this.getJson<WorldCup[]>({ data: 'worldcups' });
  }

  getYears(): Observable<Year[]> {
    return this.getJson<Year[]>({ data: 'years' });
  }

  getMatchesByYear(year: string, stage?: string): Observable<Match[]> {
    const params: Record<string, string> = { data: 'matches', year };
    if (stage) {
      params['stage'] = stage;
    }
    return this.getJson<Match[]>(params);
  }

  getMatchByMatchId(matchid: string): Observable<Match> {
    return this.getJson<Match | Match[]>({ data: 'matches', matchid }).pipe(
      map((result) => (Array.isArray(result) ? result[0] : result))
    );
  }

  getPlayersByMatchId(matchid: string): Observable<Player[]> {
    if (!this.spelersCache$) {
      this.spelersCache$ = this.getJson<Player[]>({ data: 'players' }).pipe(shareReplay(1));
    }
    return this.spelersCache$.pipe(
      map((alle) => alle.filter((speler) => speler.matchid === matchid))
    );
  }

  getCountries(): Observable<Country[]> {
    return this.getJson<Country[]>({ data: 'countries' });
  }

  getYearsByCountry(country: string): Observable<Year[]> {
    return this.getJson<Year[]>({ data: 'years', country });
  }
}
