import { computed, Service, signal } from '@angular/core';
import { Todo } from '../../app/common/interface/ToDo.interface';

@Service()
export class TodoService {
  todoList = signal<Todo[]>([]);
  savedList = signal<Todo[]>([]);

  filteredList = computed<Todo[]>(() => {
    const savedPokemon = new Set(this.savedList().map((l) => l.name));
    return this.todoList().map((l) =>
      savedPokemon.has(l.name) ? { ...l, status: 'notCaught' } : l,
    );
  });

  constructor() {
    const savedPokemon = localStorage.getItem('caught-pokemon');
    if (savedPokemon) this.savedList.set(JSON.parse(savedPokemon));
  }

  setAsCaught(pokemon: Todo) {
    const allCaughtPokemon = [...this.savedList(), pokemon];
    localStorage.setItem('caught-pokemon', JSON.stringify(allCaughtPokemon));
    this.savedList.set(allCaughtPokemon);
  }
}
