import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Button, Card } from '@rneui/themed';
import { useForm, Controller } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'; 

// รายชื่อ 77 จังหวัด
const THAI_PROVINCES = [
  'กรุงเทพมหานคร', 'กระบี่', 'กาญจนบุรี', 'กาฬสินธุ์', 'กำแพงเพชร', 'ขอนแก่น', 'จันทบุรี', 'ฉะเชิงเทรา', 'ชลบุรี', 'ชัยนาท', 
  'ชัยภูมิ', 'ชุมพร', 'เชียงราย', 'เชียงใหม่', 'ตรัง', 'ตราด', 'ตาก', 'นครนายก', 'นครปฐม', 'นครพนม', 'นครราชสีมา', 
  'นครศรีธรรมราช', 'นครสวรรค์', 'นนทบุรี', 'นราธิวาส', 'น่าน', 'บึงกาฬ', 'บุรีรัมย์', 'ปทุมธานี', 'ประจวบคีรีขันธ์', 
  'ปราจีนบุรี', 'ปัตตานี', 'พระนครศรีอยุธยา', 'พะเยา', 'พังงา', 'พัทลุง', 'พิจิตร', 'พิษณุโลก', 'เพชรบุรี', 'เพชรบูรณ์', 
  'แพร่', 'ภูเก็ต', 'มหาสารคาม', 'มุกดาหาร', 'แม่ฮ่องสอน', 'ยโสธร', 'ยะลา', 'ร้อยเอ็ด', 'ระนอง', 'ระยอง', 'ราชบุรี', 
  'ลพบุรี', 'ลำปาง', 'ลำพูน', 'เลย', 'ศรีสะเกษ', 'สกลนคร', 'สงขลา', 'สตูล', 'สมุทรปราการ', 'สมุทรสงคราม', 'สมุทรสาคร', 
  'สระแก้ว', 'สระบุรี', 'สิงห์บุรี', 'สุโขทัย', 'สุพรรณบุรี', 'สุราษฎร์ธานี', 'สุรินทร์', 'หนองคาย', 'หนองบัวลำภู', 
  'อ่างทอง', 'อำนาจเจริญ', 'อุดรธานี', 'อุตรดิตถ์', 'อุทัยธานี', 'อุบลราชธานี'
];

export default function WeatherScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // ฟอร์มเหลือแค่ province ตัวเดียว
  const { control, handleSubmit } = useForm({
    defaultValues: { province: 'กรุงเทพมหานคร' }
  });

  const fetchTMDData = async (formData) => {
    setLoading(true);
    setErrorMsg('');
    setWeatherData(null);

    // 🔴 🔴 🔴 ใส่ Token ตรงนี้ 🔴 🔴 🔴
    const myTmdToken = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6ImRkY2M2MWM0ZmJkMzc4MmQzMGQxMGYwNzU2MDgxNDYwNzNlY2E1ZmMzNGU3MDI0N2JjMmIzMGU4MDcwNDgwNjUyNGQxZDkwYTY2YzI3MTVkIn0.eyJhdWQiOiIyIiwianRpIjoiZGRjYzYxYzRmYmQzNzgyZDMwZDEwZjA3NTYwODE0NjA3M2VjYTVmYzM0ZTcwMjQ3YmMyYjMwZTgwNzA0ODA2NTI0ZDFkOTBhNjZjMjcxNWQiLCJpYXQiOjE3NzQyNzU4NzgsIm5iZiI6MTc3NDI3NTg3OCwiZXhwIjoxODA1ODExODc4LCJzdWIiOiI1MDk0Iiwic2NvcGVzIjpbXX0.fch4eC8qroJieIu5PUP353ydF9AO_Budm9u-lx_JkwaOP8XrcHiICdh6WNnZkhzEhOe7VwwF1SdRboGfB1SrlcsrG6lATdCDLpT7qcWuVd85MmYtmoHEqqcXKZY87rXKuv4LYs0JcGWNYZ6XFNzp916VO0GZsXB6BjHoNh_IQm6CYTU2NUt1Za-EPwbAM4xPI4POrNzku5KUPTqDCAzemv7WJTLF8J3HyQ4Rpe8avewOPOHa8oOS-_o7-i3anppw1wy8w0k2yOAT2fmrzWZndqsL_bLfTyxQlGU9rnRxit1hhTn-kxgCsBeeWtPGx1W9d59KrFCIbBbKdJXd8UozaDGiSJ5CIetdiIrLooW0U8ptsUcMSZ4Y-UjXVxtzRaeuAjkJEoiDpRpMNggF9ns9s_c7YqgEjJJZU9vVGUh9wSxVhLrVgT8lV8TY8BPJfWJ_Ja9pX_OjaH4jE8IxfWPKa1tdP4B90diTs3CyVldvC7BpFhGZZ5G77JS2oA7oiqWYIwqXmed8o3TOL1aI8NunTi4MwhkPk_5y5bydOoy0DBPrjNyIN0OhDr0Ssj6Jj1EPoNkzU65WGriNkEl7zAX3YvcYE1ws6Wjmk04KBeZsh4mWy5Ww817gZ9ihGKoiyqrCqMyr8dKvIR0x_Y21OqVgjVv5PGNlZAABgJNFuGIg3l4'; 

    try {
      // ดึงแค่ระดับจังหวัดตามเดิม
      const url = `https://data.tmd.go.th/nwpapi/v1/forecast/location/daily/place?province=${formData.province}&fields=tc_max,tc_min,rh`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${myTmdToken}` }
      });

      if (!response.ok) throw new Error(`ดึงข้อมูลไม่สำเร็จ (Status: ${response.status}) กรุณาตรวจสอบ Token อีกครั้ง`);
      
      const json = await response.json();
      
      if (json.WeatherForecasts && json.WeatherForecasts.length > 0) {
          setWeatherData(json); 
      } else {
          throw new Error('ไม่พบข้อมูลของสถานที่นี้จากกรมอุตุฯ');
      }

    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getThaiDate = () => {
    const date = new Date();
    return date.toLocaleDateString('th-TH', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerText}>พยากรณ์อากาศประจำวัน</Text>

        {/* Dropdown เลือกจังหวัดอย่างเดียว */}
        <View style={styles.pickerContainer}>
          <Text style={{fontSize: 24, marginRight: 10}}>📍</Text>
          <Controller
            control={control}
            name="province"
            render={({ field: { onChange, value } }) => (
              <Picker selectedValue={value} onValueChange={onChange} style={styles.picker}>
                {THAI_PROVINCES.map((prov) => (
                  <Picker.Item key={prov} label={prov} value={prov} />
                ))}
              </Picker>
            )}
          />
        </View>

        <Button 
          title="ค้นหาข้อมูลอุณหภูมิ" 
          onPress={handleSubmit(fetchTMDData)} 
          disabled={loading}
          buttonStyle={styles.searchButton}
          containerStyle={{borderRadius: 10, overflow: 'hidden', marginTop: 10}}
        />

        {loading && <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />}
        
        {errorMsg !== '' && <Text style={styles.errorText}>{errorMsg}</Text>}

        {weatherData && weatherData.WeatherForecasts && weatherData.WeatherForecasts.length > 0 && (
          <Card containerStyle={styles.resultCard}>
            <View style={styles.cardHeader}>
                <Text style={{fontSize: 20}}>📍</Text>
                {/* แสดงแค่ชื่อจังหวัด */}
                <Text style={styles.cardProvince}>{weatherData.WeatherForecasts[0].location.province}</Text>
            </View>
            
            <Text style={styles.cardDate}>{getThaiDate()}</Text>
            <Card.Divider color='#eee' style={{marginVertical: 15}}/>
            
            <View style={styles.cardContent}>
              <Text style={styles.forecastHeader}>คาดการณ์อุณหภูมิตลอดวัน</Text>
              
              {/* อุณหภูมิจัดวางแบบแนวตั้ง (บน-ล่าง) */}
              <View style={styles.tempColumn}>
                 <View style={styles.tempBoxStack}>
                    <Text style={{fontSize: 35, marginRight: 15}}>🔥</Text>
                    <View>
                        <Text style={styles.tempLabel}>สูงสุด</Text>
                        <Text style={styles.maxTempText}>
                            {weatherData.WeatherForecasts[0].forecasts[0].data.tc_max}°C
                        </Text>
                    </View>
                 </View>

                 <View style={styles.tempBoxStack}>
                    <Text style={{fontSize: 35, marginRight: 15}}>❄️</Text>
                    <View>
                        <Text style={styles.tempLabel}>ต่ำสุด</Text>
                        <Text style={styles.minTempText}>
                            {weatherData.WeatherForecasts[0].forecasts[0].data.tc_min}°C
                        </Text>
                    </View>
                 </View>
              </View>

              <View style={styles.humidityBox}>
                 <Text style={{fontSize: 22, marginRight: 10}}>💧</Text>
                 <Text style={styles.humidityLabel}>ความชื้นสัมพัทธ์: </Text>
                 <Text style={styles.humidityValue}>
                    {weatherData.WeatherForecasts[0].forecasts[0].data.rh}%
                 </Text>
              </View>
            </View>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  scroll: { padding: 20, paddingBottom: 40 },
  headerText: { fontSize: 24, fontWeight: 'bold', marginBottom: 25, textAlign: 'center', color: '#1E3A8A' },
  errorText: { color: 'red', textAlign: 'center', marginTop: 15, backgroundColor: '#FEE2E2', padding: 10, borderRadius: 5 },
  
  pickerContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10,
    marginBottom: 10, paddingHorizontal: 15, elevation: 3, shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 2,
  },
  picker: { flex: 1, height: 50 },
  searchButton: { backgroundColor: '#2563EB', paddingVertical: 12 },
  
  resultCard: { borderRadius: 20, padding: 20, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, borderWidth: 0, marginTop: 25 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E3A8A', padding: 12, borderRadius: 10, marginBottom: 5 },
  cardProvince: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginLeft: 8 },
  cardDate: { fontSize: 13, color: '#6B7280', textAlign: 'right', marginTop: 8 },
  
  cardContent: { alignItems: 'center' },
  forecastHeader: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginBottom: 20 },
  
  tempColumn: { width: '100%', flexDirection: 'column', alignItems: 'center', marginBottom: 20, gap: 15 },
  tempBoxStack: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', width: '90%', backgroundColor: '#fff', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#eee' },
  tempLabel: { fontSize: 14, color: '#6B7280', fontWeight: '600' },
  maxTempText: { fontSize: 40, fontWeight: 'bold', color: '#DC2626' }, 
  minTempText: { fontSize: 40, fontWeight: 'bold', color: '#0284C7' }, 
  
  humidityBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E0F2FE', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 15, width: '90%', justifyContent: 'center' },
  humidityLabel: { fontSize: 16, color: '#0369A1', fontWeight: '500' },
  humidityValue: { fontSize: 20, fontWeight: 'bold', color: '#0284C7' }
});