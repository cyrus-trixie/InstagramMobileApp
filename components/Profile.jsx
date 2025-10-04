import { ScrollView } from "react-native";
import ProfileCard from "./ProfileCard";

const CYRUS_PROFILE_IMAGE = require("../assets/images/85329.jpg");
const PROFILE_IMAGE = require("../assets/images/249390.jpg");
const PROFILE_IMAGE2 = require("../assets/images/323243.jpg");
const PROFILE_IMAGE3 = require("../assets/images/logo.png");
const PROFILE_IMAGE4 = require("../assets/images/1344123.jpeg");
const PROFILE_IMAGE5 = require("../assets/images/dragon.png");
const PROFILE_IMAGE6 = require("../assets/images/album.png");

export default function Profile() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      overScrollMode="never"
      contentContainerStyle={{
        paddingHorizontal: 8,
        alignItems: "center",      // center the cards vertically
      }}
      style={{
        flexGrow: 0,               
      }}
    >
      <ProfileCard image={CYRUS_PROFILE_IMAGE} name="Your Story" />
      <ProfileCard image={PROFILE_IMAGE} name="zack_k" />
      <ProfileCard image={PROFILE_IMAGE2} name="mercyFay🥰" />
      <ProfileCard image={PROFILE_IMAGE3} name="jjgooner" />
      <ProfileCard image={PROFILE_IMAGE4} name="mne2b0" />
      <ProfileCard image={PROFILE_IMAGE5} name="navya" />
      <ProfileCard image={PROFILE_IMAGE6} name="meaty_momo" />
      <ProfileCard image={PROFILE_IMAGE6} name="@vx" />
      <ProfileCard image={PROFILE_IMAGE4} name="nairobi_guy" />
      <ProfileCard image={PROFILE_IMAGE5} name="jwalant" />
    </ScrollView>
  );
}
