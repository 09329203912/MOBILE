import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
const SERVER_URL = "https://malana-class-manager-server.vercel.app/"
const SimpleForm = () => {
  const [lastName, setLastName] = useState(``); 
  const [firstName, setFirstName] = useState(``); 
  const [section, setSection] = useState(``); 
  const [status, setStatus] = useState(``);
  const [message, setMessage] = useState(``)

  const handlePresent = async() => {
    setMessage("present");

    try {
      const response = await fetch (SERVER_URL, {
        method : "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section : section,
          status : "Present",
        }),
      });
      if(!response.ok) {
        throw new Error ("Server Not Responding");
      }

      const result = await response.json();
      setMessage("Attendance is Submitted");
      setLastName("");
      setFirstName("");
      setSection("");
    }

    catch(error) {
      console.error(error);
      setMessage(`Server Error`)
    }
  }

  const handleAbsent = async() => {
    setMessage("absent");
    try {
      const response = await fetch (SERVER_URL, {
        method : "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section : section,
          status : "Absent",
        }),
      });
      if(!response.ok) {
        throw new Error ("Server Not Responding");
      }

      const result = await response.json();
      setMessage("Attendance is Submitted");
      setLastName("");
      setFirstName("");
      setSection("");
    }

    catch(error) {
      console.error(error);
      setMessage(`Server Error`)
    }
    
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Form</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput
            value = {lastName}
            onChangeText={setLastName}
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
            value = {firstName}
            onChangeText={setFirstName}
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
            value = {section}
            onChangeText={setSection}
            style={styles.input}
          />
        </View>
      </View>

      <Text> {message} </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.submitButton} onPress={handlePresent}>
          <Text style={styles.submitButtonText}>Present</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.absentButton} onPress={handleAbsent}>
          <Text style={styles.absentButtonText}>Absent</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    marginBottom: 30,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  label: {
    width: 100, 
    fontSize: 16,
    color: "#333",
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  submitButton: {
    flex: 1,
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 2,
  },
  absentButton: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#007AFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  absentButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 2,
  },
});

export default SimpleForm;
