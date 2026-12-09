import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Conference } from '../../../models/conference';
import { ConferenceList } from './conference-list';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;
  let httpMock: HttpTestingController;

  const mockConferences: Conference[] = [
    {
      id: 1,
      titre: 'Angular Workshop',
      description: 'Description 1',
      date: new Date('2026-10-15'),
      lieu: 'Tunis',
      prix: 50,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 30,
      category: 'Technologie',
      nbLikes: 0,
    },
    {
      id: 2,
      titre: 'Music Festival 2026',
      description: 'Description 2',
      date: new Date('2026-10-22'),
      lieu: 'Sousse',
      prix: 80,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 500,
      category: 'Musique',
      nbLikes: 12,
    },
    {
      id: 3,
      titre: 'AI & Innovation Conference',
      description: 'Description 3',
      date: new Date('2026-11-18'),
      lieu: 'Hammamet',
      prix: 100,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 0,
      category: 'Technologie',
      nbLikes: 0,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:3000/conferences');
    expect(req.request.method).toBe('GET');
    req.flush(mockConferences);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render only conferences with nbPlaces > 0', () => {
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('app-card');
    expect(cards.length).toBe(2);
  });

  it('should filter conferences by title with search()', () => {
    component.searchitem = 'angular';
    const results = component.search();
    expect(results.length).toBe(1);
    expect(results[0].titre).toBe('Angular Workshop');
  });

  it('should add conference to favorites and prevent duplicates', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const conf = component.confList()[0];

    component.addToFavorite(conf);
    expect(component.favoriteListe().length).toBe(1);

    component.addToFavorite(conf);
    expect(component.favoriteListe().length).toBe(1);
    expect(alertSpy).toHaveBeenCalledWith(
      'Cette conférence est déjà dans votre liste de favoris.'
    );
    alertSpy.mockRestore();
  });

  it('should increment nbLikes immutably with liker()', () => {
    const initial = component.confList().find((c) => c.id === 1)!;
    expect(initial.nbLikes).toBe(0);

    component.liker(1);
    const updated = component.confList().find((c) => c.id === 1)!;
    expect(updated.nbLikes).toBe(1);
    expect(updated).not.toBe(initial);
  });
});
