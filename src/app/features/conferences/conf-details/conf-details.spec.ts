import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Conference } from '../../../models/conference';
import { ConfDetails } from './conf-details';

describe('ConfDetails', () => {
  let component: ConfDetails;
  let fixture: ComponentFixture<ConfDetails>;
  let httpMock: HttpTestingController;

  const mockConference: Conference = {
    id: 7606,
    titre: 'testtttt',
    description: 'hhhhhhhhhhhhhhhhh',
    date: new Date('2026-10-31'),
    lieu: 'bizerte',
    prix: 200,
    imageUrl: 'images/event.png',
    nbPlaces: 10,
    category: 'seminaire',
    nbLikes: 0,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfDetails],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ConfDetails);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', '7606');
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:3000/conferences/7606');
    expect(req.request.method).toBe('GET');
    req.flush(mockConference);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and load conference details', () => {
    expect(component).toBeTruthy();
    expect(component.confD()).toEqual(mockConference);
  });
});
