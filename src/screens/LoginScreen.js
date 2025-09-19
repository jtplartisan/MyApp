import React, { useState, useContext } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
  ImageBackground,
} from "react-native";
import { Input, Button, Card, Text } from "react-native-elements";
import { AuthContext } from "../context/AuthContext";

const { width, height } = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [formVisible, setFormVisible] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  const handleLogin = async () => {
    if (!email || !password) {
      setPopupMessage("⚠️ Please enter all fields");
      setPopupType("error");
      setPopupVisible(true);
      return;
    }
    try {
      const user = await login(email, password);

      if (user) {
        setPopupMessage("✅ Login Successful!");
        setPopupType("success");
        setPopupVisible(true);
        setFormVisible(false);
        navigation.replace("Bikes", { userId: user.id });
      } else {
        setPopupMessage("❌ Invalid Credentials");
        setPopupType("error");
        setPopupVisible(true);
      }
    } catch (err) {
      setPopupMessage("❌ Something went wrong");
      setPopupType("error");
      setPopupVisible(true);
    }
  };

  return (
    <ImageBackground
      source={{
        uri: "https://media.istockphoto.com/id/1727604054/vector/motorcycle-black-and-white-vector-illustration-for-coloring-book.jpg?s=2048x2048&w=is&k=20&c=1QsfG5UjvZRc2_et647N4Y2dUKShnFWPqHQxg5-KgPM=",
      }} // ✅ 8K HD Bike Background
      style={styles.backgroundImage}
    >
      <View style={styles.centerBtn}>
        <Button
          title="Login to Continue"
          onPress={() => setFormVisible(true)}
          buttonStyle={styles.mainBtn}
        />
      </View>
      <Modal visible={formVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.popupContainer}>
            <Card containerStyle={styles.card}>
              <Card.Title style={styles.title}>🏍️ Bike Rental Login</Card.Title>
              <Card.Divider />

              <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon={{ type: "material", name: "email", color: "#007bff" }}
              />

              <Input
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                leftIcon={{ type: "material", name: "lock", color: "#007bff" }}
              />

              <Button
                title="Login"
                onPress={handleLogin}
                buttonStyle={styles.loginBtn}
                containerStyle={{ marginTop: 10 }}
              />

              <Button
                title="Register"
                type="outline"
                onPress={() => {
                  setFormVisible(false);
                  navigation.navigate("Register");
                }}
                buttonStyle={styles.registerBtn}
                titleStyle={{ color: "#007bff" }}
                containerStyle={{ marginTop: 10 }}
              />

              <Button
                title="Close"
                type="clear"
                onPress={() => setFormVisible(false)}
                titleStyle={{ color: "red" }}
                containerStyle={{ marginTop: 10 }}
              />
            </Card>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <Modal visible={popupVisible} transparent animationType="fade">
        <View style={styles.popupContainer}>
          <View
            style={[
              styles.feedbackBox,
              popupType === "success"
                ? { borderColor: "green" }
                : { borderColor: "red" },
            ]}
          >
            <Text
              style={[
                styles.feedbackText,
                popupType === "success" ? { color: "green" } : { color: "red" },
              ]}
            >
              {popupMessage}
            </Text>
            <Button
              title="OK"
              onPress={() => setPopupVisible(false)}
              buttonStyle={styles.popupBtn}
              containerStyle={{ marginTop: 15 }}
            />
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  centerBtn: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mainBtn: {
    backgroundColor: "#ff5722",
    borderRadius: 25,
    paddingHorizontal: 40,
    paddingVertical: 15,
  },
  popupContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    borderRadius: 15,
    padding: 20,
    width: "85%",
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007bff",
  },
  loginBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
  },
  registerBtn: {
    borderColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
  },
  feedbackBox: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 12,
    width: "75%",
    alignItems: "center",
    borderWidth: 2,
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  popupBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingHorizontal: 25,
  },
});
