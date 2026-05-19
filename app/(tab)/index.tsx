import { useState } from "react";
import Button from "@/components/button";
import ImageViewer from "@/components/imageviewer";
import { View, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function HomeScreen() {
  const defaultImg = require("../../assets/images/bg.jpg");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickImageAsync = async () => {
    // Ask permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Sorry, we need camera roll permissions to pick an image!");
      return;
    }

    // Open image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.ImgContainer}>
        <ImageViewer
          ImgSource={selectedImage ? { uri: selectedImage } : defaultImg}
        />
      </View>
      <View style={styles.footerContainer}>
        <Button
          label={"Pick an Image"}
          theme="primary"
          onPress={pickImageAsync}
        />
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
    gap: 10,
  },
});
