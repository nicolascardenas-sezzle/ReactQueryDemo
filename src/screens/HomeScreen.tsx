import { View, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity } from 'react-native'
import React, { useCallback } from 'react'
import { Checkbox, Text } from 'react-native-paper';

import { useDeleteTaskMutation, useTasksQuery, useToggleTaskCompletionMutation } from '../queries';
import { Task } from '../types';

const HomeScreen = () => {
  const query = useTasksQuery();
  const toggleTaskCompletionMutation = useToggleTaskCompletionMutation();
  const deleteTaskMutation = useDeleteTaskMutation();

  const renderItem = useCallback(({ item }: { item: Task }) => {
    const isPending = toggleTaskCompletionMutation.variables?.taskId === item.id &&
      (toggleTaskCompletionMutation.isPending || query.isFetching);

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => { toggleTaskCompletionMutation.mutate({ taskId: item.id, isComplete: !item.isComplete }); }}
        onLongPress={() => { deleteTaskMutation.mutate({ taskId: item.id }); }}
      >
        <View>
          <Text variant="titleMedium">{item.title}</Text>
          <Text variant="bodyMedium">{item.createdAt.toLocaleDateString()}</Text>
        </View>
        {isPending
          ? <ActivityIndicator size="small" />
          : <Checkbox status={item.isComplete ? 'checked' : 'unchecked'} />}
      </TouchableOpacity>
    );
  }, [toggleTaskCompletionMutation, query.isFetching, deleteTaskMutation]);

  const renderSeparator = useCallback(() => {
    return <View style={styles.separator} />;
  }, []);

  if (query.isPending) {
    return <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
    </View>
  }

  if (query.isError) {
    return <View style={styles.loadingContainer}>
      <Text style={styles.errorText}>Error: {query.error.message}</Text>
    </View>
  }

  return (
    <FlatList
      style={styles.container}
      data={query.data}
      renderItem={renderItem}
      ItemSeparatorComponent={renderSeparator}
      contentContainerStyle={styles.contentContainer}
    />
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  separator: {
    height: 8,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
  },
});

export default HomeScreen;
