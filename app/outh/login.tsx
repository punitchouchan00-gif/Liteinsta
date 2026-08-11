import React from "react";
import {
  View,
  Text,
  
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSSO } from "@clerk/expo";

const { height } = Dimensions.get("window");

export default function Login() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (setActive && createdSessionId) {
        await setActive({
          session: createdSessionId,
        });

        router.replace("/(tabs)");
      }
    } catch (error) {
      console.error("OAuth error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Background decoration */}
      <View style={styles.circleTop} />
      <View style={styles.circleLeft} />

      {/* BRAND */}
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={38} color="#FFFFFF" />
        </View>

        <Text style={styles.appName}>spotlight</Text>

        <Text style={styles.tagline}>dont miss anything</Text>
      </View>

      {/* ILLUSTRATION */}
      <View style={styles.illustrationContainer}>
    

        {/* Floating heart */}
        <View style={styles.heartBubble}>
          <Ionicons name="heart" size={22} color="#FFFFFF" />
        </View>
      </View>

      {/* LOGIN CARD */}
      <View style={styles.loginCard}>
        <Text style={styles.welcome}>Welcome back 👋</Text>

        <Text style={styles.subtitle}>
          Sign in to continue to your account
        </Text>

        {/* GOOGLE BUTTON */}
        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleSignIn}
          activeOpacity={0.8}
        >
          <View style={styles.googleIcon}>
            <Text style={styles.googleG}>G</Text>
          </View>

          <Text style={styles.buttonText}>
            Continue with Google
          </Text>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#4285F4"
          />
        </TouchableOpacity>

        {/* DIVIDER */}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* EMAIL BUTTON */}
        <TouchableOpacity
          style={styles.emailButton}
          activeOpacity={0.8}
        >
          <View style={styles.emailIconContainer}>
            <Ionicons
              name="mail-outline"
              size={25}
              color="#4285F4"
            />
          </View>

          <Text style={styles.buttonText}>
            Continue with Email
          </Text>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#4285F4"
          />
        </TouchableOpacity>

        {/* TERMS */}
        <Text style={styles.terms}>
          By continuing, you agree to our
        </Text>

        <View style={styles.termsRow}>
          <Text style={styles.link}>Terms of Service</Text>

          <Text style={styles.and}> and </Text>

          <Text style={styles.link}>Privacy Policy</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },

  /* DECORATION */

  circleTop: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: "#EEF5FF",
    right: -70,
    top: 80,
    opacity: 0.8,
  },

  circleLeft: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: "#F1F7FF",
    left: -80,
    top: 390,
  },

  /* BRAND */

  brandSection: {
    alignItems: "center",
    marginTop: 65,
  },

  logoContainer: {
    width: 82,
    height: 82,
    borderRadius: 25,
    backgroundColor: "#4285F4",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#4285F4",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 8,
  },

  appName: {
    marginTop: 18,
    fontSize: 48,
    fontWeight: "800",
    color: "#101B3F",
    letterSpacing: -2,
  },

  tagline: {
    marginTop: 4,
    fontSize: 19,
    color: "#8B98B5",
    letterSpacing: 0.2,
  },

  /* IMAGE */

  illustrationContainer: {
    height: height * 0.34,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  illustration: {
    width: "100%",
    height: "100%",
  },

  heartBubble: {
    position: "absolute",
    right: 55,
    top: "43%",
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#4285F4",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#4285F4",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  /* LOGIN */

  loginCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,

    paddingHorizontal: 28,
    paddingTop: 30,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 10,
  },

  welcome: {
    textAlign: "center",
    fontSize: 27,
    fontWeight: "800",
    color: "#101B3F",
  },

  subtitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#8995B0",
    marginTop: 8,
    marginBottom: 25,
  },

  /* BUTTONS */

  googleButton: {
    height: 65,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E2E7F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    backgroundColor: "#FFFFFF",
  },

  emailButton: {
    height: 65,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E2E7F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    backgroundColor: "#FFFFFF",
  },

  googleIcon: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  googleG: {
    fontSize: 28,
    fontWeight: "700",
    color: "#4285F4",
  },

  emailIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 17,
    fontWeight: "700",
    color: "#101B3F",
  },

  /* DIVIDER */

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E9F0",
  },

  orText: {
    marginHorizontal: 15,
    fontSize: 14,
    fontWeight: "600",
    color: "#8B98B5",
  },

  /* TERMS */

  terms: {
    textAlign: "center",
    marginTop: 25,
    fontSize: 14,
    color: "#8B98B5",
  },

  termsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
  },

  link: {
    fontSize: 14,
    color: "#4285F4",
    fontWeight: "600",
  },

  and: {
    fontSize: 14,
    color: "#8B98B5",
  },
});