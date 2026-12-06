import { Component, signal } from '@angular/core'
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals'

interface Todo {
  id: string
  title: string
}

const url = 'https://jsonplaceholder.typicode.com'

@Component({
  imports: [FormField],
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

  todoModel = signal<Todo>({
    id: String(Date.now()),
    title: '',
  })
  todoForm = form(this.todoModel, (schemaPath) => {
    required(schemaPath.title, { message: 'title is required' })
    minLength(schemaPath.title, 2, { message: 'title must be at least 2 characters' })
    pattern(schemaPath.title, /\S/, { message: 'title cannot consist entirely of spaces' })
  })

  onAddTodo() {
    if (this.todoForm().invalid()) return

    const newTodo = this.todoForm().value()
    this.addTodo(newTodo)

    this.todoForm().value.set({ id: String(Date.now()), title: '' })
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
