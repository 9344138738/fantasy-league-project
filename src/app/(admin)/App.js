import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TournamentsList from "./TournamentsList";
import ContestsList from "./ContestsList";
// import ContestDetailsScreen from '../screens/ContestDetailsScreen';
import ContestDetailsScreen from '../(main)/ContestDetailsScreen';

import { Router } from "expo-router";

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="TournamentsList" component={TournamentsList} options={{ title: "Tournaments" }} />
        <Stack.Screen name="ContestsList" component={ContestsList} options={{ title: "Contests" }} />
        <Stack>
        </Stack>
        <Stack.Screen name="ContestDetails" component={ContestDetailsScreen} options={{ title: "Prize Distribution" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
