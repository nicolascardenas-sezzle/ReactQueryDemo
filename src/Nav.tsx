import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createStaticNavigation } from "@react-navigation/native";

import HomeScreen from "./screens/HomeScreen";
import AddTaskScreen from "./screens/AddTaskScreen";
import { Button } from "react-native";

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: HomeScreen,
      options: ({ navigation }) => ({
        title: 'My Tasks',
        headerRight: () => (
          <Button title="Add task" onPress={() => navigation.navigate('AddTask')} />
        )
      }),
    },
    AddTask: {
      screen: AddTaskScreen,
      options: {
        title: 'Add Task',
      },
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default Navigation;
