import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Login } from './login';
import { AuthService } from '../../../core/services/auth';
import { environment } from '../../../../environments/environment';

describe('Login', () => {

    const originalDemo = environment.demo;
    const originalDemoPassword = environment.demoPassword;

    beforeEach(async () => {
        environment.demo = true;
        environment.demoPassword = 'TestDemoPassword!';

        TestBed.configureTestingModule({
            imports: [Login],
            providers: [
                {
                    provide: AuthService,
                    useValue: {
                        login: vi.fn()
                    }
                },
                {
                    provide: Router,
                    useValue: {
                        navigate: vi.fn()
                    }
                }
            ]
        });

        TestBed.overrideComponent(Login, {
            set: {
                imports: [],
                template: ''
            }
        });

        await TestBed.compileComponents();
    });

    afterEach(() => {
        environment.demo = originalDemo;
        environment.demoPassword = originalDemoPassword;
    });

    it('should create the login component', () => {
        const fixture = TestBed.createComponent(Login);

        expect(fixture.componentInstance).toBeTruthy();
    });

    it('should initialize the form with empty credentials', () => {
        const fixture = TestBed.createComponent(Login);
        const component = fixture.componentInstance;

        expect(component.loginForm.getRawValue()).toEqual({
            email: '',
            password: ''
        });
    });

    it('should fill administrator demo credentials', () => {
        const fixture = TestBed.createComponent(Login);
        const component = fixture.componentInstance;

        component.useDemoAccount('ADMIN');

        expect(component.loginForm.getRawValue()).toEqual({
            email: 'admin.demo@jornadalaboral.test',
            password: 'TestDemoPassword!'
        });
    });

    it('should fill employee demo credentials', () => {
        const fixture = TestBed.createComponent(Login);
        const component = fixture.componentInstance;

        component.useDemoAccount('EMPLOYEE');

        expect(component.loginForm.getRawValue()).toEqual({
            email: 'empleado.demo@jornadalaboral.test',
            password: 'TestDemoPassword!'
        });
    });

    it('should clear previous errors when selecting a demo account', () => {
        const fixture = TestBed.createComponent(Login);
        const component = fixture.componentInstance;

        component.errorMessage.set('Error de autenticación');

        component.useDemoAccount('ADMIN');

        expect(component.errorMessage()).toBe('');
    });

    it('should prevent filling demo credentials outside demo mode', () => {
        environment.demo = false;

        const fixture = TestBed.createComponent(Login);
        const component = fixture.componentInstance;

        component.useDemoAccount('ADMIN');
        component.useDemoAccount('EMPLOYEE');

        expect(component.loginForm.getRawValue()).toEqual({
            email: '',
            password: ''
        });
    });
});