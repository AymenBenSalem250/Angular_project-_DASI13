import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ConferenceList } from './conference-list';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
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
