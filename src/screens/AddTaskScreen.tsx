import { View, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { Button, TextInput } from 'react-native-paper';
import { useCreateTaskMutation } from '../queries';
import { useNavigation } from '@react-navigation/native';

const AddTaskScreen = () => {
  const navigation = useNavigation();

  const [taskName, setTaskName] = useState<string>();
  const createTaskMutation = useCreateTaskMutation({
    onSuccess: () => {
      navigation.goBack();
    },
  });

  const handleCreateTask = () => {
    if (taskName && taskName.trim() !== '') {
      createTaskMutation.mutate({ title: taskName.trim() });
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        label="Task Name"
        value={taskName}
        onChangeText={setTaskName}
        mode="outlined"
        style={styles.input}
      />
      <Button
        style={styles.button}
        mode="contained"
        onPress={handleCreateTask}
      >
        Create Task
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  input: {
    marginTop: 16,
  },
  button: {
    marginTop: 16,
  },
});

export default AddTaskScreen;