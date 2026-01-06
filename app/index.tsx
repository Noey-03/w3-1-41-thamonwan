import { useRouter } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {

    const router = useRouter()

  return (
    <SafeAreaView style={{backgroundColor : '#CC99CC',flex:1,justifyContent:'center',padding:20}}>
      
      <View style={{backgroundColor:'#FFFFFF',height:"30%",borderRadius:10,padding:20,justifyContent:'center'}}>

        <View style={{alignItems:'center' , margin:5}}>
        <Text style={{fontSize :30,margin:20}}>หน้าหลัก</Text>
      </View>
      <View style={{borderWidth:1 , borderRadius:1 , margin:10, gap:10,}}>
        <Button color='#6699FF' title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={()=>router.navigate("/Cal")}/>
       </View>
       <View style={{borderWidth:1 , borderRadius:1, margin:10, gap:10,marginBottom:20}}>
        <Button color='#66CCFF' title='หน้าคำนวณพื้นที่วงรี' onPress={()=>router.navigate("/Ellipse area")}/>
       </View>

      </View>

      
       
        
    </SafeAreaView>
    
  )
}//ข้อ13