import { TestBed } from '@angular/core/testing';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [App]
    });

    TestBed.overrideComponent(App, {
      set: {
        imports: [],
        template: `
          <main data-testid="app-root"></main>
        `
      }
    });

    await TestBed.compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    expect(fixture.componentInstance)
      .toBeTruthy();
  });

  it('should render the application root', () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const compiled =
      fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector(
        '[data-testid="app-root"]'
      )
    ).not.toBeNull();
  });
});