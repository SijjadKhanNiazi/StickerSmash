import { Text, View, StyleSheet, Pressable } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

type Props = {
  label: string;
  theme?: "primary" | "secondary";
  onPress?: () => void;
};

export default function Button({ label, theme = "secondary", onPress }: Props) {
  if (theme === "primary") {
    return (
      <View
        style={[
          styles.buttonContainer,
          { borderWidth: 4, borderColor: "#ffd33d", borderRadius: 10 },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            { backgroundColor: pressed ? "#f0f0f0" : "#fff" },
          ]}
          onPress={onPress}
        >
          <FontAwesome
            name="picture-o"
            size={18}
            color="#25292e"
            style={styles.btnIcon}
          />
          <Text style={[styles.btnLabel, { color: "#000" }]}>{label}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Pressable
        style={({ pressed }) => [styles.btn, { opacity: pressed ? 0.7 : 1 }]}
        onPress={onPress}
      >
        <Text style={styles.btnLabel}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
  },
  btn: {
    borderRadius: 5,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  btnLabel: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  btnIcon: {
    marginRight: 10,
  },
});
