import { Component, inject, signal } from '@angular/core'
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals'
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query'
import { Todo, TodoService } from './todo-service'

@Component({
  imports: [FormField],
  selector: 'app-todo-component',
  styleUrl: './todo-component.css',
  templateUrl: './todo-component.html',
})
export class TodoComponent {
  private readonly queryClient = inject(QueryClient)
  private readonly todoService = inject(TodoService)

  readonly todosQuery = injectQuery(() => ({
    queryKey: ['todos'],
    queryFn: () => this.todoService.getTodos(),
    // enabled: true, // default true
  }))

  readonly addTodoMutation = injectMutation(() => ({
    mutationFn: (todo: Todo) => this.todoService.addTodo(todo),
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  }))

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
    this.addTodoMutation.mutate(newTodo)

    this.todoForm().value.set({ id: String(Date.now()), title: '' })
  }
}
