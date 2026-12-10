import { View, Text, StyleSheet, Touchable, TouchableOpacity } from 'react-native'
import React from 'react'
import { colors } from '../app/constants/color';
import  FontAwesome  from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

const Task = ({ task, onDelete, onComplete }) => {

    const router = useRouter()

    const handleDelete = () => {
        onDelete(task.id)
    }

    const handleComplete = ()=> {
        onComplete(task.id)
    }

    const navigateToDetail = () => {
        router.push({

            pathname: `/task/${task.id}`,
            params: {
              id: task.id,
              title: task.title,
              completed: task.completed.toString(),
              createdAt: task.createdAt,
            },
        })
    }

  return (
    <View
        style={[
        styles.container
      ]}
    >
        <TouchableOpacity
               style={styles.completeButton} 
               onPress={handleComplete}
        >
             <FontAwesome 
          name={task.completed ? "check-circle" : "circle-o"} 
          size={24} 
          color={task.completed ? colors.primary : colors.text.secondary} 
        />
        </TouchableOpacity>



        <TouchableOpacity 
            style={styles.titleContainer}
            onPress={navigateToDetail}
        >
            <Text style={[
                styles.title,
                task.completed && styles.completedTitle
            ]}>
                {task.title}
            </Text>
      </TouchableOpacity>
      <TouchableOpacity
          onPress={handleDelete}
        >
        <FontAwesome name="trash-o" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  )
}




const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background.primary,
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      marginVertical: 4,
      marginHorizontal: 8,
      borderRadius: 12,
    //   borderLeftWidth: 4,
    //   borderLeftColor: colors.primary,
      shadowColor: colors.ui.shadow,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    completedContainer: {
      backgroundColor: colors.background.secondary,
      borderLeftColor: colors.status.success,
      opacity: 0.8,
    },
    completeButton: {
      marginRight: 12,
    },
    titleContainer: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.text.light,
    },
    completedTitle: {
      textDecorationLine: 'line-through',
      color: colors.text.secondary,
    },
    deleteButton: {
      marginLeft: 12,
      padding: 4,
    },
  });


export default Task