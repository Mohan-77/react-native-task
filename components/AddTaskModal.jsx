import { View, Text, Modal, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React , {useState} from 'react'
import { colors } from '../app/constants/color'

const AddTaskModal = ({ isModalVisible , onAdd , onClose}) => {

    const [title, setTitle] = useState("")

    const handleAdd = () => {
        if(title.trim()){
            onAdd(title);
            onClose();
            setTitle("")
        } 
    }

  return (
    <Modal
        visible={isModalVisible}
        animationType='slide'
        transparent={true}
    >
        <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Add New Task</Text>
                    <TextInput
                        placeholder='Enter Task Title'
                        style={styles.input}
                        onChangeText={setTitle}
                    />
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity 
                            style={[styles.button, styles.cancelButton]}
                            onPress={onClose}
                            >
                            <Text style={styles.buttonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[ styles.button, styles.addButton]}
                            onPress={handleAdd}                            >
                            <Text style={styles.buttonText}>Add Task</Text>
                        </TouchableOpacity>
                    </View>
            </View>
      </View>
    </Modal>
  )
}


const styles = StyleSheet.create({
    modalContainer :{
     flex: 1,
     justifyContent: "center",
     backgroundColor: `${colors.background.primary}99`   
    },
    modalContent :{
        backgroundColor: colors.background.secondary,
        margin: 20,
        borderRadius: 10,
        padding:20,
        shadowColor: colors.ui.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },

    modalTitle: {
        fontSize: 20,
        padding:10,
        fontWeight:"bold",
        color: colors.text.light,
        textAlign: "center"
    },
    input: {
        borderWidth: 1,
        borderColor: colors.ui.border,
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        fontSize: 16,
        color: colors.text.light,
        backgroundColor: colors.background.primary,
      },
      buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      button: {
        flex: 1,
        padding: 15,
        borderRadius: 5,
        marginHorizontal: 5,
      },
      cancelButton: {
        backgroundColor: colors.background.primary,
      },
      addButton: {
        backgroundColor: colors.primary,
      },
      buttonText: {
        color: colors.text.light,
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '600',
      },
})

export default AddTaskModal