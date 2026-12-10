import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import React, {useCallback, useEffect, useState} from 'react'
import Task from './Task'
import { colors } from '../app/constants/color'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import AddTaskModal from './AddTaskModal'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from 'expo-router'

const TaskList = ({ showCompleted = false }) => {

    
    const [tasks, setTasks] = useState([])
    const [isModalVisible, setIsModalVisible] = useState(false);


    const loadTasks = async ()=> {
       
        try {
             const storedTasks  = await AsyncStorage.getItem("tasks");
            if(storedTasks){
                setTasks(JSON.parse(storedTasks))
            }
        } catch (error) {
            console.log("error getting async storage", error)
        }
       
    }

    useFocusEffect(
        useCallback(()=> {
            loadTasks()
        },[])
    )

    useEffect(()=> {
        loadTasks()
    },[])


    const updateTasks = async(newTask) => {
        try {
            await AsyncStorage.setItem('tasks', JSON.stringify(newTask))
            setTasks(newTask)
        } catch (error) {
            console.log("error saving async storage", error)
        }
    }

    const handleAdd = (taskTitle)=> {
        const task = {
            id : Date.now().toString(),
            title : taskTitle,
            completed: false,
            createdAt: new Date().toISOString()
        }
        updateTasks([task, ...tasks])
        
    }

    const deleteTask = (taskId)=> {
        const updatedTask =  tasks.filter((task => task.id != taskId));
        updateTasks(updatedTask)
    }

    const toggleComplete = (taskId) =>  {
        const updatedTask = tasks.map(task => task.id == taskId ? {...task , completed: !task.completed }: task);
        updateTasks(updatedTask)
    }

    const  filteredTasks = tasks.filter(task => task.completed == showCompleted)


  return (
    <View style={styles.container}>
        <FlatList 
            data={filteredTasks}
            renderItem={({item}) => (
                <Task 
                    task={item}
                    onComplete={toggleComplete}
                    onDelete={deleteTask}
                    />
            )}
            keyExtractor={item => item.id}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
                <Text style={styles.emptyText}>
                    {showCompleted ? "No Completed Tasks yet!" : " No Active Tasks"} 
                </Text>
            }
        />

       {!showCompleted && <TouchableOpacity 
            style={styles.fab}
            onPress={() => setIsModalVisible(true)}
        >
            <FontAwesome  name='plus' size={24} color={"white"}/>
        </TouchableOpacity>
        }
        <AddTaskModal 
            isModalVisible={isModalVisible}
            onAdd={handleAdd}
            onClose={ () => setIsModalVisible(false)}    
        />
    </View>
  )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.light
    },
    list: {
        flex:1
    },
    listContent: {
        padding:10,
        paddingBottom: 80
    },
    emptyText : {
        textAlign: "center",
        color: colors.text.secondary,
        margin: 20,
        fontSize: 16
    },
    fab: {
        backgroundColor: colors.primary,
        position: "absolute",
        right: 20,
        bottom: 20,
        width: 56,
        height:56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems : "center",
        shadowColor: colors.ui.shadow,
        shadowOffset: {
            width: 0,
            height:2
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5
    }
})

export default TaskList