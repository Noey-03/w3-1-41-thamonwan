import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Cal() {

  const router = useRouter()
  const [side, setside] = useState(0)
  const [area, setArea] = useState(0)

  function CalArea() {
      var result = side * side
      setArea(result)
  }

  return (
    <SafeAreaView  style={{backgroundColor : '#FF9999',flex:1,
    justifyContent:'center',width:"100%",height:"100%",padding:10}}>
      <View style={{backgroundColor:'#FFFFFF',height:"50%",borderRadius:10,padding:10,justifyContent:'center'}}>
        <View style={{alignItems:"center"}}>
        <Text style={{fontSize:30,marginBottom:10,padding:20}}>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
        <Text style={{fontSize:15}}>ขนาดของด้าน : {side}, พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
        
      </View>
      <TextInput 
        style={{borderWidth:1,borderRadius:10,backgroundColor : '#CCCCFF',margin:25}} 
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setside(Number(e))}
        />
        <View style={{borderWidth:1,borderRadius:1 , margin:6,gap:3,marginBottom:10}}>
          <Button color='#3366CC' title='คำนวณ' onPress={() => CalArea()}/> 
        </View>
      
      <View style={{borderWidth:1,borderRadius:1 , margin:6,gap:3,marginBottom:10}}>
         <Button color='#339999' title='กลับหน้าหลัก' onPress={()=>router.navigate("/")} />
      </View>

      </View>
      
     
      
    </SafeAreaView>
  )
}