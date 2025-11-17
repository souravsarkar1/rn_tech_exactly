import { useIsFocused } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Settings = () => {
    const is = useIsFocused();
    console.log(is);
  return (
   <View style={styles.tabContent}>
         <View style={styles.settingsContent}>
           <Text style={styles.settingsText}>Settings Screen</Text>
         </View>
       </View>
  )
}


const styles = StyleSheet.create({
 
 
  tabContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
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

export default Settings
