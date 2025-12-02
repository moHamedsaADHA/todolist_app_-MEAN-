import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent implements OnInit {
  form: FormGroup;
  todos: any[] = [];

  constructor(private fb: FormBuilder, private todoService: TodoService) {
    this.form = this.fb.group({ text: [''] });
  }

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe((data: any) => {
      this.todos = data;
    });
  }

  submit() {
    const text = this.form.value.text;
    if (!text || !text.trim()) return;
    this.todoService.addTodo(text.trim()).subscribe(() => {
      this.form.reset();
      this.loadTodos();
    });
  }
}
