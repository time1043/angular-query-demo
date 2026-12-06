import { Component, signal } from '@angular/core'

interface Todo {
  id: string
  title: string
}

@Component({
  imports: [],
  selector: 'app-todo-component',
  styleUrl: './todo-component.css',
  templateUrl: './todo-component.html',
})
export class TodoComponent {
  todos = signal<Todo[]>([
    { id: '1', title: 'react' },
    { id: '2', title: 'vue' },
  ])
}
