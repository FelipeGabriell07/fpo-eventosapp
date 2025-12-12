import { Stack } from "expo-router";

export default function RootLayout() {
  return (
 <Stack
   screenOptions={{
    headerStyle: { backgroundColor: "#0b3d0b" },
      headerTintColor: "#fff",
        headerTitleAlign: "center",
      }}
>
   <Stack.Screen 
 name="index" 
 options={{ title: "EVENTOS FPO" }} 
/>
 </Stack>
  );
}
