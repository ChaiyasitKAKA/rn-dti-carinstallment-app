import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

const carlogo = require("@/assets/images/carloga.png")

export default function Index() {


  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input")
    }, 3000);


    return () => clearTimeout(timer);
  }, []);

  return (

    <View style={styles.container}>
      <Image source={carlogo} style={styles.carlogo} />
      <Text style={styles.appnameen}>Smart Auto Loan</Text>
      <Text style={styles.appnameth}>วางแผนออกรถแบบมิอโปร</Text>
      <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 20 }} />
    </View>
  )
}

const styles = StyleSheet.create({
  appnameen: {
    fontFamily: "kanit_700Bold",
    fontSize: 20,
    color: '#ffffff'
  },
  appnameth: {
    fontFamily: "kanit_400Regular",
    fontSize: 20,
    color: '#ddd4d4'
  },
  carlogo: {
    width: 200,
    height: 200,
  },
  container: {
    gap: 3,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgb(7, 8, 43)"
  }
})