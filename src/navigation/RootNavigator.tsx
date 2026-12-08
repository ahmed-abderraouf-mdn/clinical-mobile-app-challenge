import { Platform, StyleSheet, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RootStackParamList } from "./types";
import HomeScreen from "@/screens/HomeScreen";
import PatientInfoScreen from "@/screens/PatientInfoScreen";
import DischargeSummaryScreen from "@/screens/DischargeSummaryScreen";
import ClinicalNotesScreen from "@/screens/ClinicalNotesScreen";
import Header from "@/components/Header";
import AddClinicalNoteScreen from "@/screens/AddClinicalNoteScreen";
import { colors } from "@/theme/tokens";
import { COMMON, SCREEN_TITLES } from "@/constants/constants";

const Stack = createNativeStackNavigator<RootStackParamList>();

// Fix UI isse : Header has its own padding: 16, and iOS native-stack sizes the header to fit its title view
const HeaderTitle = () => (
  <View style={Platform.OS === "ios" ? styles.iosTitle : null}>
    <Header />
  </View>
);

const styles = StyleSheet.create({
  iosTitle: {
    marginVertical: -16,
  },
});

const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        headerTitle: () => <HeaderTitle />,
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.onPrimary,
        headerTitleAlign: "center",
        headerBackTitle: COMMON.back,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: SCREEN_TITLES.home }}
      />
      <Stack.Screen
        name="PatientInfo"
        component={PatientInfoScreen}
        options={{ title: SCREEN_TITLES.patientInfo }}
      />
      <Stack.Screen
        name="DischargeSummary"
        component={DischargeSummaryScreen}
        options={{ title: SCREEN_TITLES.dischargeSummary }}
      />
      <Stack.Screen
        name="ClinicalNotes"
        component={ClinicalNotesScreen}
        options={{ title: SCREEN_TITLES.clinicalNotes }}
      />
      <Stack.Screen
        name="AddClinicalNote"
        component={AddClinicalNoteScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
