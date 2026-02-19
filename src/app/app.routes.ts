import { Routes } from '@angular/router';
import { Juser } from './juser/juser';
import { MainPage } from './main-page/main-page';

export const routes: Routes = [
  { path: '', component: MainPage },
  { path: '**', redirectTo: '' },
];
