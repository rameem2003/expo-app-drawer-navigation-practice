import { Linking, StyleSheet, Text, View } from "react-native";
import React from "react";
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";

const CustomDrawerComponent = (props) => {
  return (
    <DrawerContentScrollView {...props}>
      <View
        style={{
          padding: 16,
          backgroundColor: "#b1e918ff",
          marginBottom: 16,
        }}
      >
        <Text>CustomDrawerComponent</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Help"
        onPress={() => Linking.openURL("https://mywebsite.com/help")}
      />
    </DrawerContentScrollView>
  );
};

export default CustomDrawerComponent;

const styles = StyleSheet.create({});
