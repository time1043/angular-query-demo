import { Component, signal } from '@angular/core'

interface Todo {
  id: string
  title: string
}

const url = 'https://jsonplaceholder.typicode.com'

@Component({
  imports: [],
  selector: 'app-todo-component',
  styleUrl: './todo-component.css',
  templateUrl: './todo-component.html',
})
export class TodoComponent {
  todos = signal<Todo[]>([])

  async getTodos() {
    const response = await fetch(`${url}/todos`)
    if (!response.ok) {
      throw new Error(`Failed to get todos: ${response.status}`)
    }
    const data = (await response.json()) as Todo[]

    this.todos.set(data)
  }
}
