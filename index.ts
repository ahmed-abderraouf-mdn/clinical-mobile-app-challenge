import { registerRootComponent } from "expo";

import App from "./App";

// SDK 57 no longer ships `node_modules/expo/AppEntry.js`; the root component is
// registered explicitly from a project-owned entry file instead.
registerRootComponent(App);
