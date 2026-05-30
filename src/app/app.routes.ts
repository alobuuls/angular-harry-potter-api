import { Routes } from '@angular/router';

// Guards
import { AuthGuard } from '@guards/auth.guard';

export const appRoutes: Routes = [
  {
    path: 'characters',
    loadChildren: () => import('@characters/characters.module').then(m => m.CharactersModule)
  },

  {
    path: 'protected',
    loadChildren: () => import('@protected/protected.module').then(m => m.ProtectedModule),
    canLoad: [AuthGuard]
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'characters'
  },

  {
    path: '**',
    redirectTo: 'characters'
  }
];
