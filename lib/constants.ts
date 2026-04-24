import { Todo } from '@/types/todo';

export const STORAGE_KEY = 'todo-training-app-items';

export const INITIAL_TODOS: Todo[] = [
  {
    id: '1',
    title: 'Read the app folder structure',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Add a new todo item',
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Try filtering active and completed tasks',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];
