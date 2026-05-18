import Button from "@/components/button";
import ImageViewer from "@/components/imageviewer";
import { View, StyleSheet } from "react-native";
export default function HomeScreen() {
  const imgUrl = require("../../assets/images/bg.jpg");
  return (
    <View style={styles.container}>
      <View style={styles.ImgContainer}>
        <ImageViewer ImgSource={imgUrl} />
      </View>
      <View style={styles.footerContainer}>
        <Button label={"Click me"} theme="secondary" />
        <Button label={"hehehe"} theme="primary" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#25292e",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 150,
  },
  ImgContainer: {
    backgroundColor: "white",
    padding: 1,
    borderRadius: 5,
  },
  footerContainer: {
    flex: 0.9,
    alignItems: "center",
  },
});
