import { Task } from '../../models/task.model';

const savedTasks = localStorage.getItem('tasks');

let storedTasks: Task[] = [];

if (savedTasks) {
  try {
    storedTasks = JSON.parse(savedTasks);
  } catch {
    storedTasks = [];
  }
}

export interface TaskState {
  tasks: Task[];
}

export const initialTaskState: TaskState = {
  tasks: storedTasks
};