import { Task, TaskDTO } from "./types";

const API_URL = 'https://reactquerydemo-default-rtdb.firebaseio.com';

export const getTasks = async (): Promise<Task[]> => {
  try {
    const response = await fetch(`${API_URL}/tasks.json`);
    const data: Record<string, TaskDTO> = await response.json();
    const tasks = Object.entries(data).map<Task>(([id, task]) => {
      const createdAt = new Date(task.createdAt);
      return ({
        id,
        ...task,
        createdAt,
      });
    });
    return tasks;
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

export const toggleTaskCompletion = async (taskId: string, isComplete: boolean) => {
  try {
    const res = await fetch(`${API_URL}/tasks/${taskId}.json`, {
      method: 'PATCH',
      body: JSON.stringify({ isComplete }),
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(JSON.stringify(body, null, 2));
    }
  } catch (error) {
    console.error('failed to toggle task completion:', error);
    throw error;
  }
}

export const createTask = async (title: string) => {
  try {
    const res = await fetch(`${API_URL}/tasks.json`, {
      method: 'POST',
      body: JSON.stringify({ title, isComplete: false, createdAt: Date.now() }),
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(JSON.stringify(body, null, 2));
    }
  } catch (error) {
    console.error('failed to create task:', error);
    throw error;
  }
}

export const deleteTask = async (taskId: string) => {
  try {
    const res = await fetch(`${API_URL}/tasks/${taskId}.json`, {
      method: 'DELETE',
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(JSON.stringify(body, null, 2));
    }
  } catch (error) {
    console.error('failed to delete task:', error);
    throw error;
  }
}
