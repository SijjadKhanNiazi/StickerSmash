import { Text, View, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";
export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "NotFoundScreen" }} />
      <View style={styles.container}>
        <Text style={styles.text}>Page Not Found!</Text>
        <Link href={"/(tab)"}>
          <Text style={styles.btn}>Go back to home screen.</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "grey",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "red",
  },
  btn: {
    color: "blue",
    textDecorationLine: "underline",
  },
});
