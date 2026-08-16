import { styles } from "@/app/styles/longin.style";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View,Image} from "react-native";

const COLORS = Colors.dark;

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      {/* BRAND SECTION */}
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={32} color={COLORS.primary} />
        </View>
        <Text style={styles.appName}>spotlight</Text>
        <Text style={styles.tagline}>dont miss anything</Text>
      </View>
      {/* Image ILLustration */}
      <View style={styles.illustrationContainer}>
        <Image
            source={require("../../assets/images/Social share-bro (1).png")}
            style={styles.illustration}
            resizeMode="cover"
          />
      </View>
    </View>
  );
}
