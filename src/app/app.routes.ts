import { Routes } from '@angular/router';
import { UserList } from './features/users/user-list/user-list';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/users/user-list/user-list').then(m => m.UserList),
        canActivate: [authGuard]
    }
];
