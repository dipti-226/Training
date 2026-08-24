import { createReducer, on } from '@ngrx/store';

import { initialTaskState } from './task.state';

import {
  addTask,
  deleteTask,
  toggleTask,
  clearTasks
} from './task.actions';

export const taskReducer = createReducer(

  initialTaskState,

  on(addTask, (state, { task }) => ({
    ...state,
    tasks: [...state.tasks, task]
  })),

  on(deleteTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter(task => task.id !== id)
  })),

  on(toggleTask, (state, { id }) => ({
    ...state,

    tasks: state.tasks.map(task =>
      task.id === id
        ? {
            ...task,
            completed: !task.completed
          }
        : task
    )
  })),

  on(clearTasks, state => ({
    ...state,
    tasks: []
  }))
);