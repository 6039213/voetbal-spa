import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  private titleService = inject(Title);
  private meta = inject(Meta);

  constructor() {
    this.titleService.setTitle('Voetbalgeschiedenis - WK Archief 1930-2014');
    this.meta.updateTag({
      name: 'description',
      content: 'Bekijk alle wereldkampioenschappen voetbal van 1930 tot 2014: wedstrijden, uitslagen, opstellingen en landen.'
    });
  }
}
