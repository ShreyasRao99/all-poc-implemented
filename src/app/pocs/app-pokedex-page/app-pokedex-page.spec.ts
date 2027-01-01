import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppPokedexPage } from './app-pokedex-page';

describe('AppPokedexPage', () => {
  let component: AppPokedexPage;
  let fixture: ComponentFixture<AppPokedexPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppPokedexPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AppPokedexPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
