import { Image, ImageSource } from "expo-image";
import { StyleSheet } from "react-native";

type props = {
  ImgSource: ImageSource;
};
export default function ImageViewer({ ImgSource }: props) {
  return <Image source={ImgSource} style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 350,
    height: 400,
    borderRadius: 5,
  },
});
