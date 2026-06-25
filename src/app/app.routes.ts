import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { WkOverzicht } from './pages/wk-overzicht/wk-overzicht';
import { WkDetail } from './pages/wk-detail/wk-detail';
import { WedstrijdDetail } from './pages/wedstrijd-detail/wedstrijd-detail';
import { Landen } from './pages/landen/landen';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'wks', component: WkOverzicht },
  { path: 'wks/:year', component: WkDetail },
  { path: 'wedstrijd/:matchid', component: WedstrijdDetail },
  { path: 'landen', component: Landen },
  { path: '**', redirectTo: '' }
];
