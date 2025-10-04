// navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CreateStoryScreen from '../screens/CreateStoryScreen';
import StoryDetailScreen from '../screens/StroryDetailsScreen';

export type RootStackParamList = {
  Home: undefined;
  Dashboard: undefined;
  CreateStory: undefined;
  StoryDetail: { storyId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Top Stories' }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard' }} />
        <Stack.Screen name="CreateStory" component={CreateStoryScreen} options={{ title: 'Create Story' }} />
        <Stack.Screen name="StoryDetail" component={StoryDetailScreen} options={{ title: 'Story' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
