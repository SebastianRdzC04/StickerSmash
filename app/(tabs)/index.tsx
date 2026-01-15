import Button from "@/components/Button";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";

import ImageViewer from "@/components/ImageViewer";

const PlaceholderImage = require("@/assets/images/background-image.png");

export default function Index() {
  const { width, height } = useWindowDimensions();
  const isSmallScreen = height < 700;

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View
          style={[
            styles.imageContainer,
            { height: isSmallScreen ? height * 0.45 : height * 0.55 },
          ]}
        >
          <ImageViewer imgSource={PlaceholderImage} />
        </View>
        <View
          style={[
            styles.footerContainer,
            { paddingVertical: isSmallScreen ? 10 : 20 },
          ]}
        >
          <Button label="Choose a photo" />
          <Button label="Use this photo" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  footerContainer: {
    width: "100%",
    alignItems: "center",
    gap: 10,
  },
});
