import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import OnboardingScreen from "../components/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen"; // ✅ 1. Import the new screen

import OwnerNavigator from "../src/navigation/OwnerNavigator";
import RenterNavigator from "../src/navigation/RenterNavigator";
import KYCNavigator from "../src/navigation/KYCNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Login">
              {(props) => (
                <LoginScreen
                  {...props}
                  setIsLoggedIn={setIsLoggedIn}
                  setUserData={setUserData}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Register" component={RegisterScreen} />
            
            {/* ✅ 2. Add ForgotPassword to the Auth Stack */}
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        ) : userData?.role === "Owner" ? (
          <>
            <Stack.Screen name="OwnerApp">
              {(props) => (
                <OwnerNavigator
                  {...props}
                  userData={userData}
                  setIsLoggedIn={setIsLoggedIn}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="KYCFlow">
              {(props) => (
                <KYCNavigator
                  {...props}
                  rootNavigation={props.navigation}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="RenterApp">
              {(props) => (
                <RenterNavigator
                  {...props}
                  userData={userData}
                  setIsLoggedIn={setIsLoggedIn}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="KYCFlow">
              {(props) => (
                <KYCNavigator
                  {...props}
                  rootNavigation={props.navigation}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}