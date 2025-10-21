import { Text, TouchableOpacity } from 'react-native';
import { styles } from "../styles/style";

export default function NewTask() {
    return(
        <TouchableOpacity style={[styles.button]} activeOpacity={0.6}>
            <Text style={[styles.text]}>+ Nova tarefa</Text>
        </TouchableOpacity>
    );
}