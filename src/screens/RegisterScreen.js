import React, { useState, useContext } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
  ImageBackground,
} from "react-native";
import { Input, Button, Text, Icon } from "react-native-elements";
import { AuthContext } from "../context/AuthContext";

const { width, height } = Dimensions.get("window");

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [formVisible, setFormVisible] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setPopupMessage("⚠️ Please fill all fields");
      setPopupType("error");
      setPopupVisible(true);
      return;
    }
    try {
      const user = await register(name, email, password);
      setPopupMessage("✅ Registered Successfully!");
      setPopupType("success");
      setPopupVisible(true);
      setTimeout(() => {
        setPopupVisible(false);
        setFormVisible(false);
        navigation.replace("Bikes", { userId: user.id });
      }, 1500);
    } catch (err) {
      setPopupMessage(err.message || "❌ Registration Failed");
      setPopupType("error");
      setPopupVisible(true);
    }
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1582703749153-7f3b24111890?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      }}
      style={styles.backgroundImage}
      blurRadius={2}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.mainContent}>
            <Text h3 style={styles.welcomeText}>
              🚴 Welcome to Bike Rental
            </Text>
            <Button
              title="Register Now"
              onPress={() => setFormVisible(true)}
              buttonStyle={styles.mainBtn}
            />
            <Button
              title="Already have an account? Login"
              type="clear"
              onPress={() => navigation.navigate("Login")}
              titleStyle={{ color: "#fff" }}
              containerStyle={{ marginTop: 15 }}
            />
          </View>
          <Modal visible={formVisible} transparent animationType="slide">
            <View style={styles.formContainer}>
              <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                style={styles.formBox}
              >
                <Text h3 style={styles.title}>
                  🏍️ Create Account
                </Text>

                <Input
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
                  leftIcon={{
                    type: "material",
                    name: "person",
                    color: "#007bff",
                  }}
                  inputStyle={{ color: "#333" }}
                  containerStyle={{ marginTop: 15 }}
                />

                <Input
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={{
                    type: "material",
                    name: "email",
                    color: "#007bff",
                  }}
                  inputStyle={{ color: "#333" }}
                />

                <Input
                  placeholder="Password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  leftIcon={{
                    type: "material",
                    name: "lock",
                    color: "#007bff",
                  }}
                  inputStyle={{ color: "#333" }}
                />

                <Button
                  title="Register"
                  onPress={handleRegister}
                  buttonStyle={styles.registerBtn}
                  containerStyle={{ marginTop: 10 }}
                />

                <Button
                  title="Cancel"
                  type="outline"
                  onPress={() => setFormVisible(false)}
                  buttonStyle={{ borderColor: "red" }}
                  titleStyle={{ color: "red" }}
                  containerStyle={{ marginTop: 10 }}
                />
              </KeyboardAvoidingView>
            </View>
          </Modal>

          {/* Popup Feedback */}
          <Modal visible={popupVisible} transparent animationType="fade">
            <View style={styles.popupContainer}>
              <View
                style={[
                  styles.popupBox,
                  popupType === "success"
                    ? { borderColor: "green" }
                    : { borderColor: "red" },
                ]}
              >
                <Icon
                  name={popupType === "success" ? "check-circle" : "error"}
                  type="material"
                  color={popupType === "success" ? "green" : "red"}
                  size={50}
                />
                <Text style={styles.popupText}>{popupMessage}</Text>
                <Button
                  title="OK"
                  onPress={() => setPopupVisible(false)}
                  buttonStyle={styles.popupBtn}
                  containerStyle={{ marginTop: 15 }}
                />
              </View>
            </View>
          </Modal>
        </View>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
    justifyContent: "center",
  },
  container: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  welcomeText: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
  },
  mainBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  formContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  formBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    width: "85%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#007bff",
    textAlign: "center",
    marginBottom: 10,
  },
  registerBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
  },
  popupContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  popupBox: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 12,
    width: "75%",
    alignItems: "center",
    borderWidth: 2,
  },
  popupText: {
    fontSize: 18,
    marginTop: 10,
    textAlign: "center",
    color: "#333",
  },
  popupBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingHorizontal: 25,
  },
});
