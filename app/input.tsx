import React, { useState } from 'react'
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// Note: ScrollView/TextInput can be imported from 'react-native' directly or 'react-native-gesture-handler' depending on your setup. 
// Standard React Native is usually safer for basic inputs.
const car = require("@/assets/images/car.png")
const DOWN_PAYMENT = [5, 10, 15, 20, 25, 30, 35]
const MONTH_SELECT = [24, 36, 48, 60, 72]
export default function Input() {

  const [carPrice, setCarPrice] = useState("");
  const [carDownpayment, setCarDownpayment] = useState("");
  const [carMonth, setCarMonth] = useState("");
  const [carInterest, setCarInterest] = useState("");
  const [carInstallment, setCarInstallment] = useState("");


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* SHOW IMAGE */}
        <Image source={car} style={styles.car} />

        {/* INPUT FORM */}
        <View style={styles.inputContainer}>
          <Text style={styles.headerTitle}>คำนวณค่างวดรถ</Text>

          {/* Car Price */}
          <Text style={styles.inputTitle}>ราคารถ (บาท)</Text>
          <TextInput
            placeholder='เช่น 850000'
            keyboardType='numeric'
            style={styles.inputValue}
            value={carPrice}
            onChangeText={setCarPrice}
          />

          {/* Down Payment Selection */}
          <Text style={styles.inputTitle}>เลือกเงินดาวน์ (%)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} >
            {DOWN_PAYMENT.map((item) => (
              <TouchableOpacity
                key={item}
                style={[styles.downpayment,
                carDownpayment === item.toString() && styles.downpaymetselect
                ]}
                onPress={() => setCarDownpayment(item.toString())}>
                <Text style={[styles.downlabel,
                carDownpayment === item.toString() && styles.downlabelselect
                ]}>{item}%</Text>

              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.inputTitle}>ระยะเวลาผ่อน (งวด)</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {MONTH_SELECT.map((item) => (
              <TouchableOpacity
                key={item}
                style={[styles.monthoption,
                carMonth === item.toString() && styles.downpaymetselect
                ]}
                onPress={() => setCarMonth(item.toString())}>
                <Text style={[styles.monthlabel,
                carMonth === item.toString() && styles.downlabelselect
                ]}>{item}</Text>

              </TouchableOpacity>
            ))}
          </View>

          {/* Interest Rate */}
          <Text style={styles.inputTitle}>ดอกเบี้ย (% ต่อปี)</Text>
          <TextInput
            placeholder='เช่น 2.59'
            keyboardType='numeric'
            style={styles.inputValue}
            value={carInterest}
            onChangeText={setCarInterest}
          />

          <TouchableOpacity style={styles.btncal}>
            <Text style={styles.labelcal}>
              คำนวณค่างวดรถ
            </Text>
          </TouchableOpacity>
          {/* Spacer for bottom scrolling */}
          <View style={{ height: 50 }} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontFamily: "kanit_700Bold",
    fontSize: 26,
    marginBottom: 10,
  },
  inputValue: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#cbd5e1",
    backgroundColor: "#f8fafc",
    fontFamily: "kanit_400Regular",
  },
  inputTitle: {
    fontFamily: "kanit_600SemiBold",
    fontSize: 18,
    color: "#474646",
    marginTop: 18,
    marginBottom: 8,
  },
  car: {
    width: "100%",
    height: 266,
    resizeMode: "cover"
  },
  inputContainer: {
    backgroundColor: "#e9e9e7",
    //minHeight: "100%",
    marginTop: -40,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 25,
  },
  downpayment: {
    backgroundColor: "#f1f5f9",
    padding: 20,
    margin: 5,
    paddingVertical: 20,
    paddingHorizontal: 20,
    //width: 100,
    // height: 50,
    // alignItems: "center",
    // justifyContent: "center",
    borderRadius: 20,

  },

  downlabel: {
    fontFamily: "kanit_600SemiBold",
    fontSize: 16,
    color: "#777777"

  },

  btncal: {
    backgroundColor: "rgba(28, 42, 236, 0.93)",
    padding: 25,
    marginTop: 25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },

  labelcal: {
    fontFamily: "kanit_600SemiBold",
    fontSize: 20,
    color: "#ffffff"
  },

  monthoption: {
    backgroundColor: "#f1f5f9",
    padding: 20,
    margin: 5,
    paddingVertical: 20,
    paddingHorizontal: 20,
    //width: 100,
    // height: 50,
    // alignItems: "center",
    // justifyContent: "center",
    borderRadius: 20,

  },

  monthlabel: {
    fontFamily: "kanit_600SemiBold",
    fontSize: 16,
    color: "#777777"

  },

  downpaymetselect: {
    backgroundColor: "#000000",
  },

  downlabelselect: {
    backgroundColor: "#f1f5f9",
  },
})