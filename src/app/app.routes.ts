import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';

import { Home } from './pages/home/home';
import { Events } from './pages/events/events';
import { EventDetail } from './pages/event-detail/event-detail';
import { Places } from './pages/places/places';
import { PlaceDetail } from './pages/place-detail/place-detail';
import { Categories } from './pages/categories/categories';
import { Map } from './pages/map/map';
import { Recommendations } from './pages/recommendations/recommendations';
import { RouteGenerator } from './pages/route-generator/route-generator';
import { Favorites } from './pages/favorites/favorites';
import { Profile } from './pages/profile/profile';
import { Preferences } from './pages/preferences/preferences';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { NotFound } from './pages/not-found/not-found';
import { PublishEvent } from './pages/publish-event/publish-event';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'eventos', component: Events },
  { path: 'eventos/:id', component: EventDetail },

  { path: 'lugares', component: Places },
  { path: 'lugares/:id', component: PlaceDetail },

  { path: 'categorias', component: Categories },
  { path: 'mapa', component: Map },

  {
    path: 'recomendaciones',
    component: Recommendations,
    canActivate: [authGuard]
  },

  {
    path: 'rutas',
    component: RouteGenerator,
    canActivate: [authGuard]
  },

  {
    path: 'favoritos',
    component: Favorites,
    canActivate: [authGuard]
  },

  {
    path: 'perfil',
    component: Profile,
    canActivate: [authGuard]
  },

  {
    path: 'preferencias',
    component: Preferences,
    canActivate: [authGuard]
  },
  {
    path: 'publicar-evento',
    component: PublishEvent,
    canActivate: [authGuard]
  },

  { path: 'login', component: Login },
  { path: 'registro', component: Register },

  { path: '**', component: NotFound }
];