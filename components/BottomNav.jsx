import { View, TouchableOpacity, Text, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function BottomNav() {
  return (
    <View className="flex-row justify-between items-center h-16 px-6 bg-white border-t border-gray-300">
      
      {/* Home */}
      <TouchableOpacity className="items-center">
        <Icon name="home-outline" size={28} color="black" />
        <Text className="text-xs">Home</Text>
      </TouchableOpacity>

      {/* Search */}
      <TouchableOpacity className="items-center">
        <Icon name="search-outline" size={28} color="black" />
        <Text className="text-xs">Search</Text>
      </TouchableOpacity>

      {/* Create */}
      <TouchableOpacity className="items-center">
        <Icon name="add-circle-outline" size={28} color="black" />
        <Text className="text-xs">Create</Text>
      </TouchableOpacity>

      {/* Reels */}
      <TouchableOpacity className="items-center">
        <Icon name="videocam-outline" size={28} color="black" />
        <Text className="text-xs">Reels</Text>
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity className="items-center">
        <Image
          source={require('../assets/images/dragon.png')} // your profile pic
          className="w-6 h-6 rounded-full"
        />
        <Text className="text-xs">You</Text>
      </TouchableOpacity>

    </View>
  );
}
