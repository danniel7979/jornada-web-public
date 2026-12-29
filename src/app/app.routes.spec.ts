import { describe, expect, it } from 'vitest';

import { routes } from './app.routes';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin-guard';
import { Login } from './pages/auth/login/login';
import { Dashboard } from './pages/dashboard/dashboard';

describe('Application routes', () => {

    it('should redirect the former registration route to login', () => {
        const route = routes.find(
            route => route.path === 'register'
        );

        expect(route).toBeDefined();
        expect(route?.redirectTo).toBe('login');
        expect(route?.pathMatch).toBe('full');
    });

    it('should not expose a registration component', () => {
        const route = routes.find(
            route => route.path === 'register'
        );

        expect(route).toBeDefined();
        expect(route?.component).toBeUndefined();
        expect(route?.loadComponent).toBeUndefined();
    });

    it('should preserve the public login route', () => {
        const route = routes.find(
            route => route.path === 'login'
        );

        expect(route?.component).toBe(Login);
        expect(route?.canActivate).toBeUndefined();
    });

    it('should protect the dashboard with authGuard', () => {
        const route = routes.find(
            route => route.path === 'dashboard'
        );

        expect(route?.component).toBe(Dashboard);
        expect(route?.canActivate).toEqual([
            authGuard
        ]);
    });

    it('should protect employee management with both guards', () => {
        const route = routes.find(
            route => route.path === 'employees'
        );

        expect(route?.loadComponent).toBeDefined();
        expect(route?.canActivate).toEqual([
            authGuard,
            adminGuard
        ]);
    });

    it('should redirect unknown routes to the dashboard', () => {
        const route = routes.find(
            route => route.path === '**'
        );

        expect(route?.redirectTo).toBe('dashboard');
        expect(routes[routes.length - 1]).toBe(route);
    });

});