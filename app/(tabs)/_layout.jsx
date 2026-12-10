import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import { colors } from '../constants/color'

const TabLayout = () => {
  return (
    <Tabs screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        headerStyle: {
            backgroundColor: colors.background.light
        },
        headerTitleStyle:{
            fontWeight: 'bold',
            color: colors.text.dark
        }
    }}>
      <Tabs.Screen 
        name='index'
        options={{
            title: "Active Tasks",
            tabBarIcon: ({color, size})=> (
                <FontAwesome name="list" size={size} color={color} />
            )
        }}
        
        />
      <Tabs.Screen 
        name='completed'
        options={{
            title: "Completed",
            tabBarIcon: ({color, size}) => (
                <FontAwesome name="check-square" size={size} color={color} />
                
            )
        }}
        />
    </Tabs>
  )
}

export default TabLayout