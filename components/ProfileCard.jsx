import { View, Text, Image } from "react-native";

export default function ProfileCard(props) {
    return (
        <View className='flex flex-col space-y-2 items-center justify-center m-4'> 
            <View className='w-20 h-20 rounded-full  border-4 border-pink-800'>
                
                <Image 
                    source={props.image} 
                    className='w-full h-full rounded-full'
                />
            </View>
            <Text className='text-black text-lg font-semibold'>{props.name}</Text>
        </View>
    );
}