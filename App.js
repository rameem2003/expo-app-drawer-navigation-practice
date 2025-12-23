import { StyleSheet } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import Home from "./screens/Home";
import About from "./screens/About";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import CustomDrawerComponent from "./component/CustomDrawerComponent";
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
        <Drawer.Navigator
          drawerContent={(props) => <CustomDrawerComponent {...props} />}
          screenOptions={{
            drawerContentStyle: {
              // backgroundColor: "#000",
            },
            // drawerPosition: "right",
            drawerType: "slide",
            drawerItemStyle: {
              borderRadius: 0,
            },
            // drawerActiveBackgroundColor: "#f4511e",
            // drawerActiveTintColor: "#fff",
            // headerStyle: {
            //   backgroundColor: "#f4511e",
            // },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >
          <Drawer.Screen
            options={{
              drawerIcon: ({ focused, color, size }) => (
                <MaterialCommunityIcons name="home" size={size} color={color} />
              ),
              drawerActiveBackgroundColor: "#f4511e",
              drawerActiveTintColor: "#fff",
              headerStyle: {
                backgroundColor: "#f4511e",
              },
              drawerLabel: "Welcome Screen",
              headerTitle: "Home Page",
            }}
            name="Home"
            component={Home}
          />
          <Drawer.Screen
            options={{
              drawerIcon: ({ focused, color, size }) => (
                <MaterialCommunityIcons
                  name="information"
                  size={size}
                  color={color}
                />
              ),
              drawerActiveBackgroundColor: "#5e1ef4ff",
              drawerActiveTintColor: "#fff",
              headerStyle: {
                backgroundColor: "#5e1ef4ff",
              },
              drawerLabel: "About Screen",
              headerTitle: "About Page",
            }}
            name="About"
            component={About}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
