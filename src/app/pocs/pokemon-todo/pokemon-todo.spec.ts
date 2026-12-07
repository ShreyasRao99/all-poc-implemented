import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokemonTodo } from './pokemon-todo';

describe('PokemonTodo', () => {
  let component: PokemonTodo;
  let fixture: ComponentFixture<PokemonTodo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonTodo],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonTodo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
