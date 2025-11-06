export type TaskDTO = {
  title: string;
  isComplete: boolean;
  createdAt: number;
}

export type Task = {
  id: string;
  title: string;
  isComplete: boolean;
  createdAt: Date;
}