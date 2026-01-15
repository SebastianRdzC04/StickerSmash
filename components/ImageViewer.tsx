import { Image } from "expo-image";
import {
  ImageSourcePropType,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

type Props = {
  imgSource: ImageSourcePropType;
};

export default function ImageViewer({ imgSource }: Props) {
  const { width, height } = useWindowDimensions();

  // Calcular tamaño responsivo manteniendo aspect ratio
  const imageWidth = Math.min(width * 0.85, 320);
  const imageHeight = imageWidth * 1.375; // Mantiene ratio 320:440

  return (
    <Image
      source={imgSource}
      style={[
        styles.image,
        {
          width: imageWidth,
          height: imageHeight,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 18,
  },
});
