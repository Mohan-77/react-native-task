import { View, Text, StyleSheet, SafeAreaView } from 'react-native'
import React from 'react'
import TaskList from '../../components/TaskList'
import { colors } from '../constants/color'

const profile = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>            
          <TaskList showCompleted={true}/>
      </View>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  content: {
    flex: 1,
  },
}); 

export default profile