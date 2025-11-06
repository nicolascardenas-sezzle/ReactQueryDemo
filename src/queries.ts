import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { createTask, deleteTask, getTasks, toggleTaskCompletion } from "./api";

export const queryClient = new QueryClient();

export const useTasksQuery = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });
};

export const useToggleTaskCompletionMutation = () => {
  return useMutation<void, Error, { taskId: string, isComplete: boolean }>({
    mutationFn: ({ taskId, isComplete }) => {
      return toggleTaskCompletion(taskId, isComplete);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

export const useCreateTaskMutation = ({ onSuccess }: { onSuccess: () => void }) => {
  return useMutation<void, Error, { title: string }>({
    mutationFn: ({ title }) => {
      return createTask(title);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      onSuccess();
    },
  });
};

export const useDeleteTaskMutation = () => {
  return useMutation<void, Error, { taskId: string }>({
    mutationFn: ({ taskId }) => {
      return deleteTask(taskId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};
