import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../core/task.service';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  stats: any = { totalTasks: 0, tasksByStatus: {}, tasksByPriority: {} };
  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getStats().subscribe(data => {
      this.stats = data;
      this.renderCharts();
    });
  }

  renderCharts() {
    new Chart('statusChart', {
      type: 'pie',
      data: { labels: ['TODO', 'IN_PROGRESS', 'DONE'], datasets: [{ data: [this.stats.tasksByStatus.TODO, 
this.stats.tasksByStatus.IN_PROGRESS, this.stats.tasksByStatus.DONE] }] }
    });
    new Chart('priorityChart', {
      type: 'bar',
      data: { labels: ['LOW', 'MEDIUM', 'HIGH'], datasets: [{ label: 'Nombre de tâches', data: 
[this.stats.tasksByPriority.LOW, this.stats.tasksByPriority.MEDIUM, this.stats.tasksByPriority.HIGH] }] }
    });
  }
}
