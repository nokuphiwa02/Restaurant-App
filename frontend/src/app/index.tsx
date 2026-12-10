import { Text, View, StyleSheet } from "react-native";
import Landing from "../pages/Landing";
import Home from "../pages/Home";

export default function Index() {
  return (
    <View style={styles.container}>
     <Landing/>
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
