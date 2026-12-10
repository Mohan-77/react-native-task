import { SafeAreaView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '../constants/color';
import TaskList from '../../components/TaskList';



export default function App() {

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.content}> 
            <TaskList/>
        </View>
      </SafeAreaView>
  );
}



const styles = StyleSheet.create({

    container : {
      flex: 1,
      backgroundColor : colors.background.light
    },
 
   content : {
    flex:1
   }
   
})