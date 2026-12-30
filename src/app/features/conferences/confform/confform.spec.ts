import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Confform } from './confform';

describe('Confform', () => {
  let component: Confform;
  let fixture: ComponentFixture<Confform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confform],
    }).compileComponents();

    fixture = TestBed.createComponent(Confform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create with invalid initial form and validate fields', () => {
    expect(component).toBeTruthy();
    expect(component.confForm.valid).toBe(false);

    component.confForm.patchValue({
      titre: 'Angular Conf 2026',
      description: 'Conférence Angular 21 et ses nouveautés.',
      category: 'Technologie',
      date: '2026-11-20',
      nbPlaces: 50,
      imageUrl: 'images/conf2.jpg',
      lieu: 'Tunis Centre',
      prix: 100,
    });
    expect(component.confForm.valid).toBe(true);
  });
});
