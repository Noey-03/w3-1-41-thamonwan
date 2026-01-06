import { View, Text , Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function EllipseArea() {

  const router = useRouter()
  
  const [A, setA] = useState(0)
  const [B, setB] = useState(0)
  const [Area, setArea] = useState(0)

  function EllipseArea() {
      var result =  A * B * 3.14
      setArea(result)
  }

  return (
    <SafeAreaView style={{backgroundColor : '#FF99CC',flex:1,justifyContent:'center',width:"100%",height:"100%",padding:10}}>

      <View style={{backgroundColor:'#FFFFFF',height:"50%",borderRadius:10,padding:20}}>
        <View style={{alignItems:"center"}}>
        <Text style={{fontSize:30,marginBottom:10,padding:20}}>คำนวณพื้นที่วงรี</Text>
        <Text style={{fontSize:15,marginBottom:10}}>ครึ่งความยาวแกนแนวตั้ง : {A} ครึ่งความยาวแกนแนวตั้ง : {B} </Text>
        <Text style={{fontSize:15}}>พื้นที่วงรี : {Area}</Text>
      </View>
     
      <View style={{ margin:25}}>

         <TextInput 
        style={{borderWidth:1,borderRadius:10, backgroundColor : '#CCFFCC',marginBottom:10}} 
        placeholder='กรอกครึ่งความยาวแกนแนวนอน'
        value={A.toString()}
        onChangeText={(e) => setA(Number(e))}
        />
        <TextInput 
        style={{borderWidth:1,borderRadius:10, backgroundColor : '#CCFFFF'}} 
        placeholder='กรอกครึ่งความยาวแกนแนวตั้ง'
        value={B.toString()}
        onChangeText={(e) => setB(Number(e))}
        />
      </View>
       
        <View style={{borderWidth:1 ,borderRadius:1 , margin:6,gap:3,marginBottom:10}}>
            <Button color='#6600CC' title='คำนวณ' onPress={() =>EllipseArea()}/> 
        </View>
          
          
        
        <View style={{borderWidth:1,borderRadius:1 , margin:6,gap:3,marginBottom:10}}>
            <Button color='#33CCCC' title='กลับหน้าหลัก' onPress={()=>router.navigate("/")} />
        </View>
      </View>
      
    </SafeAreaView>
  )
}