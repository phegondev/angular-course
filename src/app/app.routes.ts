import { Routes } from '@angular/router';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { Lifecycle } from './lifecycle/lifecycle';

export const routes: Routes = [

    // { path: 'home', component: Home },
    { path: 'data', component: DataBinding },
    { path: 'directives', component: Directives },
    { path: 'lifecycle', component: Lifecycle },


    {
        path: 'home',
        loadComponent: () => import('./home/home').then(m => m.Home)
    },

    { path: '**', redirectTo: '/home' }
];
