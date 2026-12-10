import { View, Text , StyleSheet} from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { colors } from '../constants/color'

import  FontAwesome  from '@expo/vector-icons/FontAwesome';

const UserInfo = () => {

    const {id, title,  completed,createdAt} = useLocalSearchParams()

    const formatDate = (dateString) => {
      if (!dateString) return 'Date not available';
      const date = new Date(dateString);
      return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    };
  
  return (
    <View style={styles.container}>
    <View style={styles.content}>
      <View style={styles.taskCard}>
        <View style={styles.statusContainer}>
          <FontAwesome 
            name={completed === 'true' ? 'check-circle' : 'circle-o'} 
            size={30} 
            color={completed === 'true' ? colors.primary : colors.text.secondary} 
          />
          <Text style={styles.statusText}>
            {completed === 'true' ? 'Completed' : 'In Progress'}
          </Text>
        </View>
        
        <Text style={styles.taskTitle}>{title}</Text>

        <View style={styles.metaInfo}>
          <Text style={styles.metaText}>Task ID: {id}</Text>
          <Text style={styles.metaText}>
            Created: {formatDate(createdAt)}
          </Text>
        </View>
      </View>
    </View>
  </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  taskCard: {
    backgroundColor: colors.background.primary,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: colors.ui.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: colors.background.secondary,
    padding: 12,
    borderRadius: 10,
  },
  statusText: {
    marginLeft: 12,
    fontSize: 18,
    fontWeight: '500',
    color: colors.text.light,
  },
  taskTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: colors.text.light,
  },
  metaInfo: {
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
    paddingTop: 16,
    marginTop: 16,
  },
  metaText: {
    color: colors.text.secondary,
    marginBottom: 8,
    fontSize: 14,
  },
}); 
export default UserInfo