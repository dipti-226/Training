import { AsyncPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { Task as TaskModel } from '../models/task.model';

import {
  addTask,
  deleteTask,
  toggleTask,
  clearTasks
} from '../store/tasks/task.actions';

import { selectTasks } from '../store/tasks/task.selectors';

@Component({
  selector: 'app-task',
  imports: [AsyncPipe],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class TaskComponent implements OnInit {

  private store = inject(Store);

  tasks$ = this.store.select(selectTasks);

  ngOnInit(): void {

    this.tasks$.subscribe(tasks => {

      localStorage.setItem(
        'tasks',
        JSON.stringify(tasks)
      );

    });

  }

  addNewTask(title: string): void {

    if (!title.trim()) {
      return;
    }

    const task: TaskModel = {
      id: Date.now(),
      title: title.trim(),
      completed: false
    };

    this.store.dispatch(
      addTask({ task })
    );
  }

  deleteTask(id: number): void {

    this.store.dispatch(
      deleteTask({ id })
    );
  }

  toggleTask(id: number): void {

    this.store.dispatch(
      toggleTask({ id })
    );
  }

  clearAllTasks(): void {

    this.store.dispatch(
      clearTasks()
    );
  }
}