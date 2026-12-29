import { Routes } from '@angular/router';
import { ServerList } from './server-list/server-list.component';
import { Shop } from './shop/shop.component';

export const routes: Routes = [
  { path: 'server-list', component: ServerList },
  { path: 'shop', component: Shop },
  { path: '', redirectTo: 'server-list', pathMatch: 'full' },
  { path: '**', redirectTo: 'server-list' },
];
