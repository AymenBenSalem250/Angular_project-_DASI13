import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should navigate between /home, /conferences, and NotFound for unknown routes', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('');
    await fixture.whenStable();
    expect(router.url).toBe('/home');

    await router.navigateByUrl('/conferences');
    await fixture.whenStable();
    expect(router.url).toBe('/conferences');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-conference-list')).toBeTruthy();

    await router.navigateByUrl('/route-inexistante');
    await fixture.whenStable();
    expect(compiled.querySelector('app-not-found')).toBeTruthy();
  });
});
