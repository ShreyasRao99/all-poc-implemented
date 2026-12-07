import { Component, effect, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { PokemonListResponse } from '../../../types/pokemon.type';
import { HttpErrorResponse } from '@angular/common/http';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../../app/common/interface/ToDo.interface';
import { NgClass } from '@angular/common';

@Component({
  imports: [NgClass],
  selector: 'app-pokemon-todo',
  styleUrl: './pokemon-todo.css',
  templateUrl: './pokemon-todo.html',
})
export class PokemonTodo implements OnInit {
  apiService = inject(ApiService);
  todoService = inject(TodoService);

  ngOnInit(): void {
    this.getData();
  }

  onCaught(pokemon: Todo) {
    const newTodo: Todo = { name: pokemon.name, status: 'caught' };
    this.todoService.setAsCaught(newTodo);
  }

  getData() {
    this.apiService.getLimitedPokemon(`pokemon?limit=150`).subscribe({
      next: (res: PokemonListResponse) => {
        const apiRes = res.results;
        const transformedRes: Todo[] = apiRes.map((r: any) => ({ name: r.name, status: 'caught' }));
        console.log(transformedRes);
        this.todoService.todoList.set(transformedRes);
      },
      error: (error: HttpErrorResponse) => {
        console.log(error);
      },
    });
  }
}
