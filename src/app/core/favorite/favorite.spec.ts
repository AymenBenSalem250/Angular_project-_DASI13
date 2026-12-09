import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Favorite } from './favorite';
import { Conference } from '../../models/conference';

describe('Favorite', () => {
  let component: Favorite;
  let fixture: ComponentFixture<Favorite>;

  const mockConference: Conference = {
    id: 1,
    titre: 'Angular Workshop',
    description: 'Description test',
    date: new Date('2026-10-15'),
    lieu: 'Tunis',
    prix: 50,
    imageUrl: 'images/conf.jpg',
    nbPlaces: 30,
    category: 'Technologie',
    nbLikes: 0,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Favorite],
    }).compileComponents();

    fixture = TestBed.createComponent(Favorite);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('favconf', mockConference);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

