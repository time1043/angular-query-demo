import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'

export interface Todo {
  id: string
  title: string
}

const url = 'https://jsonplaceholder.typicode.com'

@Service()
export class TodoService {
  private readonly httpClient = inject(HttpClient)

  todos = signal<Todo[]>([])

  getTodos() {
    this.httpClient.get<Todo[]>(`${url}/todos`).subscribe((data) => {
      this.todos.set(data)
    })
  }

  addTodo(todo: Todo) {
    this.httpClient.post<Todo>(`${url}/todos`, todo).subscribe((data) => {
      this.todos.update((todoList) => [...todoList, data])
    })
  }
}
