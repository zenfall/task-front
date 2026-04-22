import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../core/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: any = { content: [], totalElements: 0, totalPages: 0 };
  page = 1;
  size = 5;
  filters: any = { status: null, priority: null, search: '' };

  constructor(private taskService: TaskService) {}

  ngOnInit() { this.loadTasks(); }

  loadTasks() {
    const params = { page: this.page - 1, size: this.size, ...this.filters };
    this.taskService.getTasks(params).subscribe(data => this.tasks = data);
  }

  applyFilters(filters: any) {
    this.filters = filters;
    this.page = 1;
    this.loadTasks();
  }

  deleteTask(id: number) {
    if (confirm('Supprimer cette tâche ?')) {
      this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
    }
  }
}
