import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task-filter',
  templateUrl: './task-filter.component.html'
})
export class TaskFilterComponent {
  status = '';
  priority = '';
  search = '';
  @Output() filterChanged = new EventEmitter<any>();

  onFilterChange() {
    this.filterChanged.emit({ status: this.status || null, priority: this.priority || null, search: 
this.search });
  }
}
