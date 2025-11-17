import Application from '@/components/Application';
import Settings from '@/components/Settings';
import { AntDesign } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from "react-native-toast-message";
const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MainScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const tabIndicatorPosition = useRef(new Animated.Value(0)).current;

  const handleTabPress = (index: number) => {
    setActiveTab(index);
    scrollViewRef.current?.scrollTo({
      x: index * SCREEN_WIDTH,
      animated: true,
    });

    Animated.spring(tabIndicatorPosition, {
      toValue: index,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  };

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(offsetX / SCREEN_WIDTH);
    if (currentIndex !== activeTab) {
      setActiveTab(currentIndex);

      Animated.spring(tabIndicatorPosition, {
        toValue: currentIndex,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();
    }
  };

  const tabWidth = (SCREEN_WIDTH - 40) / 2; 
  const indicatorTranslateX = tabIndicatorPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 20 + tabWidth],
  });

  return (
    <SafeAreaProvider style={styles.container}>

      <StatusBar backgroundColor="#4CAF7E" barStyle="light-content" />
      <View style={styles.header}>
        <View style={{ width: "96%" }}>
          <TouchableOpacity onPress={() => {
            Toast.show({
              type: "error",
              text1: "⚠️ Feature Locked! 🔒",
              text2: "Want this? Hire me! 💪😎🎉💸"
            })
          }}>

            <AntDesign name="left" size={20} color="#fff" style={{ marginTop: 10 }} />
          </TouchableOpacity>
        </View>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Image source={require("../assets/images/profileImage.png")} style={styles.avatarImage} />
          </View>
        </View>
        <Text style={styles.userName}>Suvojit</Text>
        <View style={styles.connectedBadge}>
          <Text style={styles.connectedText}>Connected</Text>
          <FontAwesome name="check-circle" size={24} color="#4CAF7E" style={styles.checkIcon} />
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={styles.tabButton}
            onPress={() => handleTabPress(0)}
          >
            <Text style={[styles.tabText, activeTab === 0 && styles.tabTextActive]}>
              Applications
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tabButton}
            onPress={() => handleTabPress(1)}
          >
            <Text style={[styles.tabText, activeTab === 1 && styles.tabTextActive]}>
              Settings
            </Text>
          </TouchableOpacity>

          <Animated.View
            style={[
              styles.tabIndicator,
              {
                width: tabWidth,
                transform: [{ translateX: indicatorTranslateX }],
              },
            ]}
          />
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        <View style={[styles.screen, { width: SCREEN_WIDTH }]}>
          <Application />
        </View>
        <View style={[styles.screen, { width: SCREEN_WIDTH }]}>
          <Settings />
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#4CAF7E',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 0,
  },
  avatarContainer: {
    marginBottom: 12,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 26,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 16,
    marginBottom: 16,
  },
  connectedText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  checkIcon: {
    marginLeft: 2,
  },
  tabsContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 12,
    position: 'relative',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    zIndex: 1,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#FFFFFF',
    opacity: 0.7,
  },
  tabTextActive: {
    opacity: 1,
    fontWeight: '500',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 8,
    height: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
});