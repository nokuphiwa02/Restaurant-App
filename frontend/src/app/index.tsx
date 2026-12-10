import { Text, View, StyleSheet } from "react-native";
import Landing from "../pages/Landing";
import Register from "../pages/Register";
import Login from "../pages/Login";

export default function Index() {
  return (
    <View style={styles.container}>
      <Landing />
      <Register />
      <Login />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
