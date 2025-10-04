import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function PostCard(props) {
  return (
    <View className="flex flex-col space-y-2 bg-white mb-4">

      {/* Profile Row */}
      <View className="flex flex-row gap-2 items-center px-2 py-1">    
        <View className="w-14 h-14 rounded-full border-2 border-pink-800 overflow-hidden">
          <Image 
            source={props.profile} 
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>

        <View className="flex flex-col space-y-1">
          <Text className="font-semibold">{props.name}</Text>
          <Text className="text-gray-600">{props.country}, {props.city}</Text>
        </View>
      </View>

      {/* Post Image */}
      <View className="w-full h-[500px] overflow-hidden">
        <Image
          source={props.image}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      {/* Action Row */}
      <View className="flex flex-row justify-between px-4 mt-2 items-center">
        {/* Left icons */}
        <View className="flex flex-row items-center gap-4">
          {/* Heart + likes */}
          <TouchableOpacity className="flex flex-row items-center gap-1">
            <Icon name="heart-outline" size={28} color="black" />
            <Text className="text-black font-semibold">{props.likes || '0'}</Text>
          </TouchableOpacity>

          {/* Comment (no number) */}
          <TouchableOpacity>
            <Icon name="chatbubble-outline" size={28} color="black" />
          </TouchableOpacity>

          {/* Share + number */}
          <TouchableOpacity className="flex flex-row items-center gap-1">
            <Icon name="paper-plane-outline" size={28} color="black" />
            <Text className="text-black font-semibold">{props.shares || '0'}</Text>
          </TouchableOpacity>
        </View>

        {/* Right icon */}
        <TouchableOpacity>
          <Icon name="bookmark-outline" size={28} color="black" />
        </TouchableOpacity>
      </View>

      {/* Comment Section */}
      <View className="px-2 mt-2">
        <View className="flex flex-row items-center gap-2 mb-1">
          <View className="w-8 h-8 rounded-full border-2 border-pink-800 overflow-hidden">
            <Image 
              source={props.commentImage} 
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
          <Text className="text-black font-semibold">{props.comment}</Text>
        </View>
        <Text className="text-black text-base leading-5">{props.caption}</Text>
      </View>

    </View>
  );
}
