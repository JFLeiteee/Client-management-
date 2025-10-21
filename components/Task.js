import { View, Text } from "react-native";
import { styles } from "../styles/style";

export default function Task({task, date, clientName}) {
    return(
        <View style={[styles.row, styles.sb]}>
            <Text style={[styles.text]}>{task}</Text>
            <Text style={[styles.clientName]}>{clientName}</Text>
            <Text style={{color:"#8E6780", fontSize: 12, fontWeight: 'bold'}}>Até: <Text style={[styles.text]}>{date}</Text></Text>
        </View>
    );
}