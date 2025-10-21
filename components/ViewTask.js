import { Text, TouchableOpacity } from "react-native";
import { styles } from "../styles/style";

export default function ViewTasks() {
    return(
        <TouchableOpacity style={[styles.button]} activeOpacity={0.6}>
            <Text style={[styles.text]}>Ver tarefas</Text>
        </TouchableOpacity>
    );
}