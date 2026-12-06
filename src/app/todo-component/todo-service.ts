import { HttpClient } from '@angular/common/http'
import { inject, Service } from '@angular/core'
import { lastValueFrom } from 'rxjs'

export interface Todo {
  id: string
  title: string
}

const url = 'https://jsonplaceholder.typicode.com'

@Service()
export class TodoService {
  private readonly httpClient = inject(HttpClient)

  getTodos() {
    return lastValueFrom(this.httpClient.get<Todo[]>(`${url}/todos`))
  }

  addTodo(todo: Todo) {
    this.httpClient.post<Todo>(`${url}/todos`, todo).subscribe((data) => {
      // this.todos.update((todoList) => [...todoList, data])
    })
  }
}
