import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should navigate between /home, /conferences, /conferences/7606, and NotFound', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('');
    await fixture.whenStable();
    expect(router.url).toBe('/home');

    await router.navigateByUrl('/conferences');
    fixture.detectChanges();
    const listReq = httpMock.expectOne('http://localhost:3000/conferences');
    listReq.flush([]);
    await fixture.whenStable();
    expect(router.url).toBe('/conferences');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-conference-list')).toBeTruthy();

    await router.navigateByUrl('/conferences/add');
    await fixture.whenStable();
    expect(router.url).toBe('/conferences/add');
    expect(compiled.querySelector('app-confform')).toBeTruthy();

    await router.navigateByUrl('/conferences/7606');
    fixture.detectChanges();
    const detailReq = httpMock.expectOne('http://localhost:3000/conferences/7606');
    detailReq.flush({
      id: 7606,
      titre: 'testtttt',
      description: 'hhhhhhhhhhhhhhhhh',
      date: '2026-10-31',
      lieu: 'bizerte',
      prix: 200,
      imageUrl: 'images/event.png',
      nbPlaces: 10,
      category: 'seminaire',
      nbLikes: 0,
    });
    await fixture.whenStable();
    expect(router.url).toBe('/conferences/7606');
    expect(compiled.querySelector('app-conf-details')).toBeTruthy();

    await router.navigateByUrl('/route-inexistante');
    await fixture.whenStable();
    expect(compiled.querySelector('app-not-found')).toBeTruthy();
  });
});
