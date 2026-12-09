import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Card } from './card';
import { Conference } from '../../models/conference';

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;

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
      imports: [Card],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('confCard', mockConference);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
