// import React, { useEffect, useState } from 'react';
// import { StyleSheet, View, Text } from 'react-native';
// import Styles from '../common/Styles';
// import Colors from '../design/Colors';
// import MyHeader from '../components/MyHeader';
// import Animated, { FadeIn, useAnimatedRef } from 'react-native-reanimated';
// import Home from '../app/(home)/home'; // Import Home component correctly

// export default function ColorScreen({ route, navigation }) {
//   const viewRef = useAnimatedRef(null);
//   const [bgColor, setBgColor] = useState();
//   const [isHome, setIsHome] = useState(false); // Track if the route is 'Home'

//   useEffect(() => {
//     switch (route.name) {
//       case 'Home': {
//         setIsHome(true); 
//         break;
//       }
//       case 'Matches': {
//         setIsHome(false);
//         setBgColor(Colors.green);
//         break;
//       }
//       case 'Rewards': {
//         setIsHome(false);
//         setBgColor(Colors.red);
//         break;
//       }
//       case 'History': {
//         setIsHome(false);
//         setBgColor(Colors.purple);
//         break;
//       }
//     }
//   }, [route.name]);

//   return (
//     <Animated.View
//       ref={viewRef}
//       entering={FadeIn.duration(800)}
//       style={[Styles.container, { backgroundColor: bgColor }]}
//     >
//       <MyHeader
//         menu
//         onPressMenu={() => navigation.goBack()}
//         title={route.name}
//         right="more-vertical"
//         onRightPress={() => console.log('right')}
//       />
//       <View style={[Styles.container, { backgroundColor: bgColor }]}>
//         {/* Render Home component only if the route is 'Home' */}
//         {isHome ? (
//           <Home />
//         ) : (
//           <Text style={{ fontSize: 18, color: Colors.black }}>
//             {route.name} Content
//           </Text>
//         )}
//       </View>
//     </Animated.View>
//   );
// }

// const styles = StyleSheet.create({});



import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Styles from '../common/Styles';
import Colors from '../design/Colors';
import Animated, { FadeIn, useAnimatedRef } from 'react-native-reanimated';
import Home from '../app/(main)/Home'; 
import Matches from '../app/(main)/Matches'; 
import RewardsPage from '../app/(main)/Rewards';

export default function ColorScreen({ route, navigation }) {
  const viewRef = useAnimatedRef(null);
  const [bgColor, setBgColor] = useState(Colors.white); 
  const [ScreenComponent, setScreenComponent] = useState(null); // Dynamic component rendering

  useEffect(() => {
    switch (route.name) {
      case 'Home':
        setBgColor(Colors.blue);
        setScreenComponent(<Home />);
        break;
      case 'Matches':
        setBgColor(Colors.green);
        setScreenComponent(<Matches />);
        break;
      case 'Rewards':
        setBgColor(Colors.red);
        setScreenComponent(<rewards />);
        break;
      case 'History':
        setBgColor(Colors.purple);
        setScreenComponent(<History />);
        break;
      default:
        setBgColor(Colors.white);
        setScreenComponent(
          <Text style={{ fontSize: 18, color: Colors.black }}>
            {route.name} Content Not Found
          </Text>
        );
        break;
    }
  }, [route.name]);

  return (
    <Animated.View
      ref={viewRef}
      entering={FadeIn.duration(800)}
      style={[Styles.container, { backgroundColor: bgColor }]}
    >
      {/* Header */}
      <MyHeader
        menu
        onPressMenu={() => navigation.goBack()}
        title={route.name}
        right="more-vertical"
        onRightPress={() => console.log('right')}
      />

      {/* Dynamic Screen Content */}
      <View style={[Styles.container, { backgroundColor: bgColor }]}>
        {ScreenComponent}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({});
