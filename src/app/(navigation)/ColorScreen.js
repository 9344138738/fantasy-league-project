// import React, { useEffect } from 'react';
// import { StyleSheet, View } from 'react-native';
// import * as Animatable from 'react-native-animatable';
// import Styles from '../../design/Styles';
// import MyHeader from '../../design/MyHeader';
// import Animated, { FadeIn, useAnimatedRef } from 'react-native-reanimated';

// export default function ColorScreen({ route, navigation }) {
//   const viewRef = useAnimatedRef(null);
  
//   useEffect(() => {
//     switch (route.name) {
//       case 'Home': { navigation.navigate('Home'); break; }
//       case 'Search': { navigation.navigate('Matches'); break; }
//       case 'Add': { navigation.navigate('rewards'); break; }
//       case 'Account': { navigation.navigate('chat'); break; }
//       // case 'Like': { navigation.navigate('LikeScreen'); break; }
//       default: { navigation.navigate('Home'); }
//     }
//   }, [route.name, navigation]);

//   return (
//     <Animated.View ref={viewRef} entering={FadeIn.duration(800)} style={Styles.container}>
//       <MyHeader
//         menu
//         onPressMenu={() => navigation.goBack()}
//         title={route.name}
//         right="more-vertical"
//         onRightPress={() => console.log('right')}
//       />
//       <View style={Styles.container}></View>
//     </Animated.View>
//   );
// }

// const styles = StyleSheet.create({});




import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Styles from '../../design/Styles';
import Colors from '../../design/Colors';
// import MyHeader from '../components/MyHeader';
import Animated, { FadeIn, useAnimatedRef } from 'react-native-reanimated';
import Home from '../(main)/Home'; 
import Matches from '../(main)/Matches';
import Rewards from '../(main)/Rewards';
import ChatPage from '../(main)/chat';

export default function ColorScreen({ route, navigation }) {
  const viewRef = useAnimatedRef(null);
  const [bgColor, setBgColor] = useState(Colors.white); 
  const [ScreenComponent, setScreenComponent] = useState(null);

  useEffect(() => {
    switch (route.name) {
      case 'Home':
        setBgColor(Colors.blue);
        setScreenComponent(() => Home);
        break;
      case 'Matches':
        setBgColor(Colors.green);
        setScreenComponent(() => Matches);
        break;
      case 'Rewards':
        setBgColor(Colors.red);
        setScreenComponent(() => Rewards);
        break;
      case 'History':
        setBgColor(Colors.purple);
        setScreenComponent(() => ChatPage);
        break;
      default:
        setBgColor(Colors.white);
        setScreenComponent(() => () => (
          <Text style={{ fontSize: 18, color: Colors.black }}>
            {route.name} Content Not Found
          </Text>
        ));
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
      {/* <MyHeader
        menu
        onPressMenu={() => navigation.goBack()}
        title={route.name}
        right="more-vertical"
        onRightPress={() => console.log('right')}
      /> */}

      {/* Dynamic Screen Content */}
      <View style={[Styles.container, { backgroundColor: bgColor }]}>
        {ScreenComponent && <ScreenComponent />}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({});
