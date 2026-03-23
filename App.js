import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@rneui/themed';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ✅ 1. Import หน้าพยากรณ์อากาศสุดสวยที่เราเพิ่งทำเสร็จมา
import WeatherScreen from './WeatherScreen'; 

const Stack = createStackNavigator();

// 🏠 หน้า Home Screen (จุดเริ่มต้นของความกวน)
function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.title}>HomeScreen</Text>
      
      {/* 😈 ปั่นที่ 1: บอกจะไปหน้าพยากรณ์อากาศ แต่ส่งไปหน้า C เฉยเลย */}
      <Button 
        title="ไปหน้า A (พยากรณ์อากาศ)" 
        buttonStyle={styles.btnStyle}
        containerStyle={styles.btnContainer}
        onPress={() => navigation.navigate('ScreenC')} 
      />
      
      {/* 😈 ปั่นที่ 2: บอกจะไปหน้า B แต่ดันพาเข้าหน้าพยากรณ์อากาศ (หน้า A) จริงๆ */}
      <Button 
        title="ไปหน้า B" 
        buttonStyle={styles.btnStyle}
        containerStyle={styles.btnContainer}
        onPress={() => navigation.navigate('WeatherScreen')} 
      />
      
      {/* 😈 ปั่นที่ 3: บอกจะไปหน้า C แต่ส่งไปหน้า B แทน */}
      <Button 
        title="ไปหน้า C" 
        buttonStyle={styles.btnStyle}
        containerStyle={styles.btnContainer}
        onPress={() => navigation.navigate('ScreenB')} 
      />
    </View>
  );
}

// 🟡 หน้า B (คนกลางที่โดนสลับมั่ว)
function ScreenB({ navigation }) {
  return (
    <View style={[styles.dummyContainer, { backgroundColor: '#FFF3E0' }]}>
      <Text style={styles.dummyTitle}>🅱️ ยินดีต้อนรับสู่หน้า B</Text>
      <Text style={{marginBottom: 20}}>คุณกดปุ่ม "ไปหน้า C" มาใช่ไหมล่ะ? โดนหลอกแล้ว!</Text>
      <Button title="กลับไปตั้งหลักหน้า Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

// 🔵 หน้า C (ปลายทางมั่วซั่ว)
function ScreenC({ navigation }) {
  return (
    <View style={[styles.dummyContainer, { backgroundColor: '#E3F2FD' }]}>
      <Text style={styles.dummyTitle}>©️ โผล่มาหน้า C ได้ไง!</Text>
      <Text style={{marginBottom: 20}}>กะจะไปดูพยากรณ์อากาศล่ะสิ เสียใจด้วยนะ 555</Text>
      <Button title="กลับไปหน้า Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

// 📦 ตัวรวม Navigation ทั้งหมด
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        {/* หน้า Home */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Home', headerTitleAlign: 'center' }} 
        />
        {/* หน้า A (พยากรณ์อากาศของจริง) */}
        <Stack.Screen 
          name="WeatherScreen" 
          component={WeatherScreen} 
          options={{ title: 'TMD Weather API', headerTitleAlign: 'center' }} 
        />
        {/* หน้า B */}
        <Stack.Screen name="ScreenB" component={ScreenB} options={{ title: 'หน้า B' }} />
        {/* หน้า C */}
        <Stack.Screen name="ScreenC" component={ScreenC} options={{ title: 'หน้า C' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// 🎨 ตกแต่งสไตล์ให้เหมือนรูปเป๊ะๆ
const styles = StyleSheet.create({
  homeContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 40, color: '#000' },
  btnContainer: { width: '80%', marginBottom: 15 },
  btnStyle: { backgroundColor: '#2196F3', paddingVertical: 12 },
  
  dummyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  dummyTitle: { fontSize: 30, fontWeight: 'bold', marginBottom: 10, color: '#333' }
});