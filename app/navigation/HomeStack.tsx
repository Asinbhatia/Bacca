import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import {HomeStackParams} from './types';
import SearchScreen from '../screens/SearchScreen';

// const Stack = createNativeStackNavigator();
const Stack = createNativeStackNavigator<HomeStackParams>();
const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      
      {/* <Stack.Screen name="Search" component={SearchScreen} /> */}
    </Stack.Navigator>
  );
};

export default HomeStack;
