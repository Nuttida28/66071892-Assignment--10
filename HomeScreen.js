import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@rneui/themed';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HomeScreen</Text>
      
      {/* กดแล้วไปหน้าดึง API กรมอุตุฯ */}
      <Button 
        title="ไปหน้า A (พยากรณ์อากาศ)" 
        containerStyle={styles.btnContainer}
        onPress={() => navigation.navigate('Weather')}
      />
      
      <Button 
        title="ไปหน้า B" 
        containerStyle={styles.btnContainer}
        // onPress={() => navigation.navigate('PageB')}
      />
      
      <Button 
        title="ไปหน้า C" 
        containerStyle={styles.btnContainer}
        // onPress={() => navigation.navigate('PageC')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    // fontFamily: 'CustomFont', // เรียกใช้ฟอนต์ที่โหลดไว้
  },
  btnContainer: {
    width: '80%',
    marginVertical: 10,
  }
});