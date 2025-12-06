import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksService } from '../tasks';
import { Task } from '../task';

@Component({
  selector: 'app-archive',
  imports: [CommonModule],
  templateUrl: './archive.html',
  styleUrl: './archive.css'
})
export class Archive implements OnInit {
  public tasks: Task[] = [];

  constructor(
    private tasksService: TasksService
  ) { }

  ngOnInit(): void {
    this.tasksService.index({ archived: true }).subscribe((tasks: Task[]) => {
      this.tasks = tasks;
    });
  }

  delete(task: Task): void {
    if (!confirm('Are you sure?')) {
      return;
    }
    this.tasksService.delete(task).subscribe(() => {
      this.ngOnInit();
    });
  }
}
