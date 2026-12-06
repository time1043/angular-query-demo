import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { TodoComponent } from './todo-component/todo-component'

@Component({
  imports: [RouterOutlet, TodoComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
