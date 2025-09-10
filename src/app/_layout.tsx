// import { Stack } from "expo-router";

// const StackLayout = () => {
//   return (
//     <Stack>
//       <Stack.Screen name="(navigation)" options={{ headerTitle: 'Test', headerShown: true}}  />
//       <Stack.Screen name="(drawer)" options={{ headerTitle: 'Test', headerShown: true }} />
//       <Stack.Screen name="(home)" options={{ headerTitle: 'Test', headerShown: true }} />
//     </Stack>
//   );
// };

// export default StackLayout;



import React from "react";
import { Drawer } from "expo-router/drawer";
import CustomDrawer from "../screens/drawer/CustomDrawer";

const DrawerLayout = () => {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{ headerShown: false, drawerStyle: { width: 280 } }}
    >
      {/* Main Screens */}
      <Drawer.Screen name="(main)/home" options={{ title: "Home" }} />

      {/* More Page */}
      <Drawer.Screen name="(more)/more" options={{ title: "More" }} />
      <Drawer.Screen name="(responsibleplay)/responsibleplay" options={{ title: "ResponsiblePlay" }} />
      <Drawer.Screen name="(referandearn)/invitefriends" options={{ title: "Invite Friends" }} />
      <Drawer.Screen name="(admin)/createtournament" options={{ title: "tournament" }} />
    </Drawer>
  );
};

export default DrawerLayout;
