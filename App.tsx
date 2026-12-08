import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "@/navigation/RootNavigator";
import { PatientProvider } from "@/state/PatientProvider";

/** App root: shared patient state wraps the navigator so every screen reads one fetch. */
const App = () => (
  <SafeAreaProvider>
    <StatusBar style="light" />
    <PatientProvider>
      <RootNavigator />
    </PatientProvider>
  </SafeAreaProvider>
);

export default App;
