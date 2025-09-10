// import React, { useState } from 'react';
// import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
// import { Svg, Circle } from 'react-native-svg';
// import { Feather } from '@expo/vector-icons'; // For chevron icons

// const InviteFriends = () => {
//   const [showAllMilestones, setShowAllMilestones] = useState(false);
//   const [faqOpen, setFaqOpen] = useState(Array(5).fill(false));

//   const toggleMilestones = () => setShowAllMilestones(!showAllMilestones);
//   const toggleFAQ = (index: number) => {
//     const newFaqState = [...faqOpen];
//     newFaqState[index] = !newFaqState[index];
//     setFaqOpen(newFaqState);
//   };

//   const milestones = [
//     { title: 'Milestone 1', description: 'Plays for ¥100 yen', reward: '+200' },
//     { title: 'Milestone 2', description: 'Plays for ¥300 yen', reward: '+400' },
//     { title: 'Milestone 3', description: 'Plays for ¥500 yen', reward: '+700' },
//     { title: 'Milestone 4', description: '', reward: '+1300' },
//     { title: 'Milestone 5', description: '', reward: '+2000' },
//     { title: 'Milestone 6', description: '', reward: '+3000' },
//     { title: 'Milestone 7', description: '', reward: '+5000' },
//     { title: 'Milestone 8', description: '', reward: '+10000' },
//     { title: 'Milestone 9', description: '', reward: '+20000' },
//     { title: 'Milestone 10', description: '', reward: '+100000' },
//   ];

//   return (
//     <ScrollView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerText}>Invite Friends</Text>
//       </View>

//       {/* Banner Image */}
//       <Image source={require('../../assets/images/invite_banner.png')} style={styles.banner} />

//       {/* Main Text (Aligned Left) */}
//       <Text style={styles.leftTitle}>They play, you collect</Text>
//       <Text style={styles.description}>
//         Every time your friend reaches a milestone, you collect exciting rewards.
//       </Text>

//       {/* Milestone Box */}
//       <View style={styles.milestoneBox}>
//         {/* Friends Actions Section (Light Background) */}
//         <View style={styles.heavyBg}>
//           <Text style={styles.boldText}>Friends Actions</Text>
//           <Text style={styles.boldText}>You Collect</Text>
//         </View>

//         {/* Milestone List */}
//         <View style={styles.milestoneList}>
//           {milestones.slice(0, showAllMilestones ? milestones.length : 3).map((item, index) => (
//             <View key={index}>
//               <View style={styles.milestoneItem}>
//                 <Svg height="30" width="30">
//                   <Circle cx="15" cy="15" r="5" fill="black" />
//                 </Svg>
//                 <View style={styles.milestoneText}>
//                   <Text style={styles.milestoneTitle}>{item.title}</Text>
//                   {item.description ? <Text style={styles.milestoneDesc}>{item.description}</Text> : null}
//                 </View>
//                 <Text style={styles.rewardText}>{item.reward} 🪙</Text>
//               </View>
//               {index < milestones.length - 1 && <View style={styles.dottedLine} />}
//             </View>
//           ))}
//         </View>

//         {/* Toggle Milestones (With Down Chevron) */}
//         <TouchableOpacity onPress={toggleMilestones} style={styles.viewAllButton}>
//           <Text style={styles.viewAllText}>
//             {showAllMilestones ? 'Hide Milestones ▲' : 'View all Milestones ▼'}
//           </Text>
//         </TouchableOpacity>

//         {/* Total DreamCoins Section (Light Background) */}
//         <View style={styles.heavyBg}>
//           <Text style={styles.boldText}>Total DreamCoins</Text>
//           <Text style={styles.rewardText}>200000 🪙</Text>
//         </View>
//       </View>

//       {/* Rewards Section (Light Background) */}
//       <View style={styles.lightBg}>
//         <Image source={require('../../assets/images/rewards.png')} style={styles.rewardImage} />
//         <Text style={styles.title}>Earn Rewards using your FantasyCoins</Text>
//         <Text style={styles.description}>
//           Get the latest discounts, offers, merchandise, and more.
//         </Text>
//         <Text style={styles.smallText}>
//           * Applicable only on public cash contests {'\n'}
//           ** These DreamCoins are Bonus DreamCoins, and do not contribute to your level progress
//         </Text>
//       </View>

//       {/* FAQ Section (Light Background) */}
//       <View style={styles.lightBg}>
//         <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
//         {faqOpen.map((open, index) => (
//           <TouchableOpacity key={index} onPress={() => toggleFAQ(index)} style={styles.faqBox}>
//             <View style={styles.faqRow}>
//               <Text style={styles.faqQuestion}>Lorem ipsum dolor sit amet?</Text>
//               <Feather name={open ? "chevron-up" : "chevron-down"} size={18} color="black" />
//             </View>
//             {open && <Text style={styles.faqAnswer}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>}
//           </TouchableOpacity>
//         ))}
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f9f9f9' },
//   header: { backgroundColor: '#00ffff', padding: 16, alignItems: 'center' },
//   headerText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
//   banner: { width: '100%', height: 180, resizeMode: 'cover' },
//   leftTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 20, marginTop: 10 },
//   title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
//   description: { fontSize: 14, textAlign: 'center', paddingHorizontal: 20 },
//   milestoneBox: { backgroundColor: 'white', padding: 20, margin: 10, borderRadius: 10, elevation: 3 },
//   lightBg: { backgroundColor: '#f0f0f0', padding: 10, borderRadius: 5, marginVertical: 5 },
//   heavyBg: { backgroundColor: '#00ffff', padding: 10, borderRadius: 5, marginVertical: 5 },
//   boldText: { fontWeight: 'bold', fontSize: 16 },
//   milestoneList: { paddingLeft: 10 },
//   milestoneItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
//   milestoneText: { flex: 1, marginLeft: 10 },
//   milestoneTitle: { fontWeight: 'bold' },
//   milestoneDesc: { fontSize: 12, color: 'gray' },
//   rewardText: { fontWeight: 'bold', color: '#ff9800' },
//   dottedLine: { borderLeftWidth: 1, borderStyle: 'dotted', height: 20, marginLeft: 15 },
//   viewAllButton: { alignItems: 'center', marginVertical: 10 },
//   viewAllText: { color: '#6200ea', fontWeight: 'bold' },
//   rewardImage: { width: 350, height: 80, alignSelf: 'center', marginVertical: 10 },
//   smallText: { fontSize: 12, textAlign: 'center', color: 'gray', marginTop: 5 },
//   faqTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginVertical: 10, textDecorationLine: 'underline' },
//   faqBox: { backgroundColor: 'white', padding: 15, margin: 5, borderRadius: 5 },
//   faqRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   faqQuestion: { fontWeight: 'bold' },
//   faqAnswer: { marginTop: 5, fontSize: 12 },
// });

// export default InviteFriends;


import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Svg, Circle } from 'react-native-svg';
import { Feather } from '@expo/vector-icons'; // For chevron icons
import { useNavigation } from '@react-navigation/native'; // For back button navigation

const InviteFriends = () => {
  const navigation = useNavigation(); // Navigation hook for back button
  const [showAllMilestones, setShowAllMilestones] = useState(false);
  const [faqOpen, setFaqOpen] = useState(Array(5).fill(false));

  const toggleMilestones = () => setShowAllMilestones(!showAllMilestones);
  const toggleFAQ = (index: number) => {
    const newFaqState = [...faqOpen];
    newFaqState[index] = !newFaqState[index];
    setFaqOpen(newFaqState);
  };

  const milestones = [
    { title: 'Milestone 1', description: 'Plays for ¥100 yen', reward: '+200' },
    { title: 'Milestone 2', description: 'Plays for ¥300 yen', reward: '+400' },
    { title: 'Milestone 3', description: 'Plays for ¥500 yen', reward: '+700' },
    { title: 'Milestone 4', description: '', reward: '+1300' },
    { title: 'Milestone 5', description: '', reward: '+2000' },
    { title: 'Milestone 6', description: '', reward: '+3000' },
    { title: 'Milestone 7', description: '', reward: '+5000' },
    { title: 'Milestone 8', description: '', reward: '+10000' },
    { title: 'Milestone 9', description: '', reward: '+20000' },
    { title: 'Milestone 10', description: '', reward: '+100000' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Invite Friends</Text>
      </View>

      {/* Banner Image */}
      <Image source={require('../../assets/images/invite_banner.png')} style={styles.banner} />

      {/* Main Text (Aligned Left) */}
      <Text style={styles.leftTitle}>They play, you collect</Text>
      <Text style={styles.description}>
        Every time your friend reaches a milestone, you collect exciting rewards.
      </Text>

      {/* Milestone Box */}
      <View style={styles.milestoneBox}>
        {/* Friends Actions Section (Light Background) */}
        <View style={styles.heavyBg}>
          <Text style={styles.boldText}>Friends Actions</Text>
          <Text style={styles.boldText}>You Collect</Text>
        </View>

        {/* Milestone List */}
        <View style={styles.milestoneList}>
          {milestones.slice(0, showAllMilestones ? milestones.length : 3).map((item, index) => (
            <View key={index}>
              <View style={styles.milestoneItem}>
                <Svg height="30" width="30">
                  <Circle cx="15" cy="15" r="5" fill="black" />
                </Svg>
                <View style={styles.milestoneText}>
                  <Text style={styles.milestoneTitle}>{item.title}</Text>
                  {item.description ? <Text style={styles.milestoneDesc}>{item.description}</Text> : null}
                </View>
                <Text style={styles.rewardText}>{item.reward} 🪙</Text>
              </View>
              {index < milestones.length - 1 && <View style={styles.dottedLine} />}
            </View>
          ))}
        </View>

        {/* Line above "View all Milestones" */}
        {/* <View style={styles.separator} /> */}

        {/* Toggle Milestones (With Down Chevron) */}
        <TouchableOpacity onPress={toggleMilestones} style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>
            {showAllMilestones ? 'Hide Milestones ▲' : 'View all Milestones ▼'}
          </Text>
        </TouchableOpacity>

        {/* Total DreamCoins Section (Light Background) */}
        <View style={styles.heavyBg}>
          <Text style={styles.boldText}>Total FantasyCoins</Text>
          <Text style={styles.totalRewardText}>200000 🪙</Text>
        </View>
      </View>

      {/* Rewards Section (Light Background) */}
      <View style={styles.lightBg}>
        <Image source={require('../../assets/images/rewards.png')} style={styles.rewardImage} />
        <Text style={styles.title}>Earn Rewards using your FantasyCoins</Text>
        <Text style={styles.description}>
          Get the latest discounts, offers, merchandise, and more.
        </Text>
        <Text style={styles.smallText}>
          * Applicable only on public cash contests {'\n'}
          ** These FantasyCoins are Bonus FantasyCoins, and do not contribute to your level progress
        </Text>
      </View>

      {/* FAQ Section (Light Background) */}
      <View style={styles.lightBg}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        {faqOpen.map((open, index) => (
          <TouchableOpacity key={index} onPress={() => toggleFAQ(index)} style={styles.faqBox}>
            <View style={styles.faqRow}>
              <Text style={styles.faqQuestion}>Lorem ipsum dolor sit amet?</Text>
              <Feather name="chevron-right" size={18} color="black" />
            </View>
            {open && <Text style={styles.faqAnswer}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>}
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#00ffff', padding: 16 },
  backButton: { marginRight: 10 },
  headerText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  banner: { width: '100%', height: 180, resizeMode: 'cover' },
  leftTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 20, marginTop: 10 },
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  description: { fontSize: 14, textAlign: 'center', paddingHorizontal: 20 },
  milestoneBox: { backgroundColor: 'white', padding: 20, margin: 10, borderRadius: 10, elevation: 3 },
  lightBg: { backgroundColor: '#f0f0f0', padding: 10, borderRadius: 5, marginVertical: 5 },
  heavyBg: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#00ffff', padding: 10, borderRadius: 5, marginVertical: 5 },
  boldText: { fontWeight: 'bold', fontSize: 16 },
  milestoneList: { paddingLeft: 10 },
  milestoneItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  milestoneText: { flex: 1, marginLeft: 10 },
  milestoneTitle: { fontWeight: 'bold' },
  milestoneDesc: { fontSize: 12, color: 'gray' },
  rewardText: { fontWeight: 'bold', color: '#ff9800' },
  totalRewardText: { fontWeight: 'bold', color: '#ff9800', alignSelf: 'flex-end' },
  dottedLine: { borderLeftWidth: 1, borderStyle: 'dotted', height: 20, marginLeft: 15 },
  separator: { borderBottomWidth: 1, borderColor: '#ddd', marginVertical: 10 },
  viewAllButton: { alignItems: 'center', marginVertical: 10 },
  viewAllText: { color: '#6200ea', fontWeight: 'bold' },
  rewardImage: { width: 350, height: 80, alignSelf: 'center', marginVertical: 10 },
  smallText: { fontSize: 12, textAlign: 'center', color: 'gray', marginTop: 5 },
  faqTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginVertical: 10, textDecorationLine: 'underline' },
  faqBox: { backgroundColor: 'white', padding: 15, margin: 5, borderRadius: 5 },
  faqRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontWeight: 'bold' },
  faqAnswer: { marginTop: 5, fontSize: 12 },
});

export default InviteFriends;

