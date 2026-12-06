import { Service, signal } from '@angular/core'

export interface Todo {
  id: string
  title: string
}

const url = 'https://jsonplaceholder.typicode.com'

@Service()
export class TodoService {
  todos = signal<Todo[]>([])

  async getTodos() {
    const response = await fetch(`${url}/todos`)
    if (!response.ok) {
      throw new Error(`Failed to get todos: ${response.status}`)
    }
    const data = (await response.json()) as Todo[]

    this.todos.set(data)
  }

  async addTodo(todo: Todo) {
    const response = await fetch(`${url}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    })
    if (!response.ok) {
      throw new Error('Failed to add todo')
    }
    const data = (await response.json()) as Todo

    this.todos.update((todoList) => [...todoList, data])
  }
}
