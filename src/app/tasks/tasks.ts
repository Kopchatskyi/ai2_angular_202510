import {Component, OnInit} from '@angular/core';
import { Task } from '../task';
import {TasksService} from '../tasks';
import {FormsModule} from '@angular/forms';
import {forkJoin, Observable} from 'rxjs';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule,
    DatePipe
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})

export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {
    title: '',
    completed: false,
    archived: false
  };
  /* mialem problem z Date, php nie mogl podpowiedziac w zaden sposob:(*/
  newTaskDeadlineString: string = '';

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.tasksService.index().subscribe((tasks ) =>{
      this.tasks=tasks;
    })
  }
  addTask(): void {
    if (!this.newTask.title || this.newTask.title.trim() === '') {
      return;
    }
    if (this.newTaskDeadlineString) {
      this.newTask.deadline = new Date(this.newTaskDeadlineString);
    }

    this.tasksService.post(this.newTask).subscribe({
      next: () => {
        this.newTask = {
          title: '',
          completed: false,
          archived: false
        };
        this.newTaskDeadlineString = '';
        this.ngOnInit();
      },
      error: (error) => {
        console.error('error:', error);
      }
    });
  }
  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      next: (any) => {
        console.log('success');
      },
      error: (err) => {
        alert(err);
        this.ngOnInit();
      }
    });
  }
  archiveCompleted(): void {
    const observables: Observable<any>[] = [];

    for (const task of this.tasks) {
      if (!task.completed) {
        continue;
      }
      task.archived = true;
      observables.push(this.tasksService.put(task));
    }

    // refresh page when all updates finished
    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    });
  }

}
