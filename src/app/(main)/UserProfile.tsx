// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

// const UserProfile = () => {
//   const user = {
//     name: 'Gokul',
//     userId: 'GK12345',
//     avatar: require('../../assets/images/rewards.png'), // Replace with your asset
//     walletBalance: 1250,
//     points: 800,
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.header}>
//         <Image source={user.avatar} style={styles.avatar} />
//         <View>
//           <Text style={styles.name}>{user.name}</Text>
//           <Text style={styles.userId}>ID: {user.userId}</Text>
//         </View>
//       </View>

//       <View style={styles.walletContainer}>
//         <View style={styles.walletCard}>
//           <Text style={styles.walletLabel}>Wallet Balance</Text>
//           <Text style={styles.walletValue}>₹{user.walletBalance}</Text>
//         </View>
//         <View style={styles.walletCard}>
//           <Text style={styles.walletLabel}>Points</Text>
//           <Text style={styles.walletValue}>{user.points}</Text>
//         </View>
//       </View>

//       <View style={styles.menu}>
//         <ProfileMenuItem label="My Contests" onPress={() => {}} />
//         <ProfileMenuItem label="My Teams" onPress={() => {}} />
//         <ProfileMenuItem label="Transaction History" onPress={() => {}} />
//         <ProfileMenuItem label="Refer & Earn" onPress={() => {}} />
//         <ProfileMenuItem label="Edit Profile" onPress={() => {}} />
//         <ProfileMenuItem label="Logout" onPress={() => {}} />
//       </View>
//     </ScrollView>
//   );
// };

// const ProfileMenuItem = ({ label, onPress }: { label: string; onPress: () => void }) => (
//   <TouchableOpacity style={styles.menuItem} onPress={onPress}>
//     <Text style={styles.menuLabel}>{label}</Text>
//   </TouchableOpacity>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     padding: 16,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   avatar: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     marginRight: 16,
//   },
//   name: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   userId: {
//     fontSize: 14,
//     color: '#666',
//   },
//   walletContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   walletCard: {
//     flex: 1,
//     backgroundColor: '#f0f0f0',
//     padding: 16,
//     borderRadius: 10,
//     marginHorizontal: 5,
//     alignItems: 'center',
//   },
//   walletLabel: {
//     fontSize: 14,
//     color: '#555',
//   },
//   walletValue: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 4,
//   },
//   menu: {
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//     marginTop: 10,
//   },
//   menuItem: {
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   menuLabel: {
//     fontSize: 16,
//     color: '#333',
//   },
// });

// export default UserProfile;





import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';

const UserProfile = () => {
  const user = {
    name: 'GOKULC1 ALPHAS',
    skillScore: 'locked',
    followers: 0,
    following: 0,
    friends: 0,
    contests: 0,
    matches: 1,
    series: 1,
    sports: 1,
    startDate: 'Sep 2020'
  };

  return (
<View style={styles.container}>
    {/* Static Banner */}
    <Image source={require('../../assets/images/rewards.png')} style={styles.banner} />

    <ScrollView style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarPlaceholder} />
        <View style={{ flex: 1 }}>
          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.skillScore}>Skill Score: <Text style={{ color: '#ff7043' }}>🔒</Text></Text>
        </View>
      </View>

      {/* Follows */}
      <View style={styles.followRow}>
        <Text style={styles.followText}>0 Followers</Text>
        <Text style={styles.followText}>0 Following</Text>
        <Text style={styles.followText}>0 Friends</Text>
      </View>

      {/* Add Team Name */}
      <View style={styles.teamNameBox}>
        <Text style={styles.teamNameText}>You haven't given your team a name yet!</Text>
        <TouchableOpacity><Text style={styles.addText}>ADD</Text></TouchableOpacity>
      </View>

      {/* Champions Club */}
      <View style={styles.sectionBox}>
        <Text style={styles.sectionTitle}>Champions Club</Text>
        <View style={styles.clubBox}>
          <Image source={require('../../assets/images/rewards.png')} style={styles.clubImage} />
          <View>
            <Text style={styles.clubTitle}>Enter the Champions Club</Text>
            <Text style={styles.clubDesc}>Earn DreamCoins to get exclusive benefits</Text>
          </View>
        </View>
      </View>

      {/* Skill Score & Career Stats */}
      <View style={styles.skillCareerRow}>
        <View style={styles.skillCard}>
          <Text style={styles.locked}>🔒</Text>
          <Text style={styles.skillPrompt}>Play 3 more matches to unlock</Text>
        </View>
        <View style={styles.careerCard}>
          <Text style={styles.careerText}>Contests: {user.contests}</Text>
          <Text style={styles.careerText}>Matches: {user.matches}</Text>
          <Text style={styles.careerText}>Series: {user.series}</Text>
          <Text style={styles.careerText}>Sports: {user.sports}</Text>
        </View>
      </View>

      {/* Start Date */}
      <Text style={styles.startDate}>You have been playing on Dream11 since <Text style={{ fontWeight: 'bold' }}>{user.startDate}</Text></Text>

      {/* Recently Played */}
      <View style={styles.sectionBox}>
        <Text style={styles.sectionTitle}>Recently Played</Text>
        <Text style={styles.emptyText}>You have not played any matches recently</Text>
      </View>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: { width: '100%',height: 150,resizeMode: 'cover',},
  scrollContent: {padding: 16,paddingTop: 10,},

  container: { flex: 1, backgroundColor: '#111', padding: 16 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatarPlaceholder: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#444', marginRight: 16 },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  skillScore: { fontSize: 12, color: '#ccc', marginTop: 2 },
  followRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12 },
  followText: { color: '#ccc', fontSize: 12 },
  teamNameBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1c1c1c', padding: 10, borderRadius: 8, marginBottom: 16 },
  teamNameText: { color: '#ccc', fontSize: 12 },
  addText: { color: '#00aaff', fontWeight: 'bold', fontSize: 12 },
  sectionBox: { backgroundColor: '#1c1c1c', borderRadius: 10, padding: 16, marginBottom: 16 },
  sectionTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  clubBox: { flexDirection: 'row', alignItems: 'center' },
  clubImage: { width: 50, height: 50, marginRight: 16 },
  clubTitle: { color: '#fff', fontWeight: 'bold' },
  clubDesc: { color: '#ccc', fontSize: 12 },
  skillCareerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  skillCard: { backgroundColor: '#1c1c1c', flex: 1, marginRight: 8, borderRadius: 10, alignItems: 'center', padding: 16 },
  locked: { fontSize: 24, color: '#f44336' },
  skillPrompt: { color: '#ccc', fontSize: 12, marginTop: 8, textAlign: 'center' },
  careerCard: { backgroundColor: '#1c1c1c', flex: 1, marginLeft: 8, borderRadius: 10, padding: 16 },
  careerText: { color: '#fff', fontSize: 12, marginBottom: 4 },
  startDate: { color: '#ccc', fontSize: 12, textAlign: 'center', marginBottom: 16 },
  emptyText: { color: '#888', fontSize: 12, textAlign: 'center', marginTop: 10 },
});

export default UserProfile;
