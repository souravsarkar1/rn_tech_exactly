import { Feather } from '@expo/vector-icons';
import axios from 'axios';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

const Application = () => {
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [apps, setApps] = useState([]);
  const [toggleStates, setToggleStates] = useState({});
  
  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    setLoading(true);
    try {
      const headersList = {
        "Accept": "*/*",
        "User-Agent": "Thunder Client (https://www.thunderclient.com)"
      };
      
      const reqOptions = {
        url: "https://navkiraninfotech.com/g-mee-api/api/v1/apps/list?kid_id=378",
        method: "POST",
        headers: headersList,
      };
      
      const response = await axios.request(reqOptions);
      
      if (response.data.success && response.data.data.app_list) {
        const appsList = response.data.data.app_list;
        setApps(appsList);
        setFilteredApps(appsList);
        
        const initialToggleStates : any = {};
        appsList.forEach((app : any) => {
          initialToggleStates[app.app_id] = app.status === 'Active' || app.status === 'active';
        });
        setToggleStates(initialToggleStates);
      } else {
        Alert.alert('Error', 'Failed to fetch apps');
      }
    } catch (error) {
      console.error('Error fetching apps:', error);
      Alert.alert('Error', 'Failed to fetch apps. Please try again.');
    } finally {
      setLoading(false);
    }
  };
      
  const handleSearch = (text: string) => {
    setSearchQuery(text);
    
    if (text === '') {
      setFilteredApps(apps);
    } else {
      const filtered = apps.filter((app: any) =>
        app.app_name.toLowerCase().startsWith(text.toLowerCase())
      );
      setFilteredApps(filtered);
    }
  };

  const handleToggle = (appId: number) => {
    setToggleStates((prevStates : any) => ({
      ...prevStates,
      [appId]: !prevStates[appId],
    }));
    
  };

  

  const renderAppItem = ({ item }: { item: any }) => (
    <View style={styles.appItem}>
      <View style={styles.appIconContainer}>
        <Image
          source={{ uri: item.app_icon }}
          style={styles.appIcon}
        />
      </View>
      <Text style={styles.appName}>{item.app_name}</Text>
      <Switch
      //@ts-ignore
        value={toggleStates[item.app_id] || false}
        onValueChange={() => handleToggle(item.app_id)}
        trackColor={{ false: '#D1D5DB', true: '#4CAF7E' }}
        thumbColor="#FFFFFF"
        style={styles.switch}
      />
    </View>
  );

  return (
    <View style={styles.tabContent}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <Feather name="search" size={18} color="#9CA3AF" style={styles.searchIcon} />

      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF7E" />
        </View>
      ) : (
        <FlatList
          data={filteredApps}
          renderItem={renderAppItem}
          keyExtractor={(item) => item.app_id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default Application;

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
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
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
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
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
  scrollView: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  listContent: {
    paddingBottom: 20,
  },
  appItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  appIconContainer: {
    width: 40,
    height: 40,
    marginRight: 16,
  },
  appIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  appName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#1F2937',
  },
  switch: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsText: {
    fontSize: 18,
    color: '#6B7280',
  },
});