import {
  createFeatureSelector,
  createSelector
} from '@ngrx/store';

import { TaskState } from './task.state';

export const selectTaskState =
  createFeatureSelector<TaskState>('tasks');

export const selectTasks =
  createSelector(
    selectTaskState,
    state => state.tasks
  );

export const selectCompletedTasks =
  createSelector(
    selectTasks,
    tasks => tasks.filter(task => task.completed)
  );

export const selectPendingTasks =
  createSelector(
    selectTasks,
    tasks => tasks.filter(task => !task.completed)
  );