import { View, Image } from "react-native";
import { Stack } from "expo-router";
import Profile from "../components/Profile";
import Post from "../components/Post";
export default function Index() {
  return (
    <View className="flex-1 bg-white">
      <Stack.Screen 
        options={{ 
          headerTitle: () => (
      
            <View className="flex-1 flex-row items-center justify-between px-2"> 
              
              <Image
                source={require('../assets/images/Camera-Icon.png')} 
                className="w-6 h-6" 
                resizeMode="contain"
              />

  
              <Image
                source={require('../assets/images/Instagram-Logo.png')} 
                className="w-24 h-7" 
                resizeMode="contain"
              />

              <View className="flex-row">
                <Image
                  source={require('../assets/images/IGTV.png')} 
                  className="w-6 h-6 mr-4" 
                  resizeMode="contain"
                />
                <Image
                  source={require('../assets/images/Messanger.png')} 
                  className="w-6 h-6"
                  resizeMode="contain"
                />
              </View>
            </View>
          ),
          
          headerBackTitleVisible: false, 
          // You might also want to set the header background color here
          headerStyle: { backgroundColor: '#fff' } 
        }} 
      />
      <View>
<Profile/>

      </View>
    
<Post/>
    </View>
  );
}