import { View, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import PostCard from './PostCard';
import BottomNav from './BottomNav';

const PROFILE_IMAGE3 = require("../assets/images/logo.png");        // jjgooner
const PROFILE_IMAGE4 = require("../assets/images/1344123.jpeg");     // kilimani post
const PROFILE_IMAGE5 = require("../assets/images/dragon.png");       // chaotic_carl / crazy_cara
const PROFILE_IMAGE6 = require("../assets/images/album.png");        // comment images
const PROFILE_IMAGE7 = require("../assets/images/323243.jpg");       // hannah_🌹
const PROFILE_IMAGE9 = require("../assets/images/baddie.jpeg");      // white dress

const PROFILE_IMAGE10 = require("../assets/images/cj.jpeg");     // chaotic_carl
const PROFILE_IMAGE11 = require("../assets/images/goofy.jpeg");     // serious_sally
const PROFILE_IMAGE12 = require("../assets/images/meme.jpeg");     // weird_walter
const PROFILE_IMAGE13 = require("../assets/images/funny.jpeg");     // funny_fiona
const PROFILE_IMAGE14 = require("../assets/images/dark.jpeg");     // dark_dan
const PROFILE_IMAGE15 = require("../assets/images/crazy.jpeg");     // crazy_cara
const PROFILE_IMAGE16 = require("../assets/images/misto.jpeg");     // mysterious_mike


export default function Post() {
  const insets = useSafeAreaInsets(); // get safe area values

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['bottom']}>
      
      <ScrollView
        contentContainerStyle={{ 
          paddingTop: 0,                  // no extra top space
          paddingBottom: insets.bottom + 60, // enough space so last post isn't hidden behind BottomNav
        }}
        showsVerticalScrollIndicator={false}
      >
        <PostCard
          profile={PROFILE_IMAGE3}
          name={'jjgooner'}
          country={'Kenya'}
          city={'Nairobi'}
          likes={'7'}
          image={PROFILE_IMAGE4}
          comment={'Liked by Kash and 6 others'}
          commentImage={PROFILE_IMAGE6}
          caption={'The event in Kilimani was amazing! 🌆✨ So many good vibes, awesome people, and memories that’ll last forever. Can’t wait for the next one! 😎🔥 #KilimaniVibes #EpicNight #GoodTimes #Memories'}
        />

        <PostCard
          profile={PROFILE_IMAGE7}
          name={'hannah_🌹'}
          country={'Florida'}
          city={'Miami'}
          image={PROFILE_IMAGE9}
          comment={'Liked by Leo and 44,685 others'}
          commentImage={PROFILE_IMAGE3}
          likes={'44,686'}
          shares={'12,345'}
          caption={`Just me, my white dress, and the vibes 🖤 Feeling like a whole mood today 😏 #Mood`}
        />


        <PostCard
          profile={PROFILE_IMAGE6}
          name={'chaotic_carl'}
          country={'Los Santos'}
          city={'Vinewood'}
          image={PROFILE_IMAGE10}
          comment={'Liked by Mike and 12,345 others'}
          commentImage={PROFILE_IMAGE4}
          likes={'12,346'}
          shares={'1,234'}
          caption={`Nothing like a drive-by to clear your head... JK 😅 #DarkHumor #LosSantosLife`}
        />

        <PostCard
          profile={PROFILE_IMAGE5}
          name={'serious_sally'}
          country={'Kenya'}
          city={'Nairobi'}
          image={PROFILE_IMAGE11}
          comment={'Liked by Alex and 9,876 others'}
          commentImage={PROFILE_IMAGE6}
          likes={'9,877'}
          shares={'876'}
          caption={`Just spilled coffee on my shirt. Guess the day’s over ☕💀 #MondayMood #Oops`}
        />

        <PostCard
          profile={PROFILE_IMAGE7}
          name={'weird_walter'}
          country={'Los Santos'}
          city={'Davis'}
          image={PROFILE_IMAGE12}
          comment={'Liked by Nina and 5,432 others'}
          commentImage={PROFILE_IMAGE3}
          likes={'5,433'}
          shares={'432'}
          caption={`Found a body, but it's just a mannequin 🤡 #NothingToSeeHere #LosSantos`}
        />

        <PostCard
          profile={PROFILE_IMAGE3}
          name={'funny_fiona'}
          country={'Kenya'}
          city={'Mombasa'}
          image={PROFILE_IMAGE13}
          comment={'Liked by Leo and 8,765 others'}
          commentImage={PROFILE_IMAGE7}
          likes={'8,766'}
          shares={'654'}
          caption={`Tried cooking. Set off the smoke alarm. Again 🔥 #ChefFail #LightHumor`}
        />

        <PostCard
          profile={PROFILE_IMAGE4}
          name={'dark_dan'}
          country={'Los Santos'}
          city={'Blaine County'}
          image={PROFILE_IMAGE14}
          comment={'Liked by Jules and 6,543 others'}
          commentImage={PROFILE_IMAGE6}
          likes={'6,544'}
          shares={'321'}
          caption={`Lost a fight with a goat today. They are ruthless 😈 #GTAProblems #DarkLaughs`}
        />

        <PostCard
          profile={PROFILE_IMAGE5}
          name={'crazy_cara'}
          country={'Usa'}
          city={'Ohio'}
          image={PROFILE_IMAGE15}
          comment={'Liked by Marco and 7,654 others'}
          commentImage={PROFILE_IMAGE12}
          likes={'7,655'}
          shares={'543'}
          caption={`Someone stole my snack. Revenge will be served 😏 #SnackWars #LightlyDark`}
        />

        <PostCard
          profile={PROFILE_IMAGE6}
          name={'mysterious_mike'}
          country={'Los Santos'}
          city={'Del Perro'}
          image={PROFILE_IMAGE16}
          comment={'Liked by Hana and 4,321 others'}
          commentImage={PROFILE_IMAGE15}
          likes={'4,322'}
          shares={'210'}
          caption={`Came for the sunset, stayed for the chaos 🌅`}
        />

     
      </ScrollView>

      {/* BottomNav positioned at the very bottom with safe area padding */}
      <View style={{ position: 'absolute', bottom: insets.bottom, left: 0, right: 0 }}>
        <BottomNav />
      </View>

    </SafeAreaView>
  );
}
