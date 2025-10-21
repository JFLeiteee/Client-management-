import { Text, View } from "react-native";
import { styles } from "./styles/style";
import Task from "./components/Task";
import NewTask from "./components/NewTask";
import ViewTasks from "./components/ViewTask";

export default function App() {
  return (
    <View style={[styles.background]}>
      <View style={[styles.container]}>
        <Text style={styles.title}>Próximas entregas:</Text>
          <Task task="Arrumar ziper" date="22/10" clientName="Dona Ana" />
          <Task task="Fazer a barra" date="23/10" clientName="Marcia" />
          <Task task="Colocar o botão" date="23/10" clientName="Paula" />
          <Task task="Arrumar ziper" date="24/10" clientName="Sonia" />
          <Task task="Fazer a bainha" date="24/10" clientName="Cleide" />
          <Task task="Arrumar o elástico" date="24/10" clientName="Pedro" />
          <Task task="Fazer a barra" date="24/10" clientName="Simone" />
          <Task task="Fechar o ziper" date="25/10" clientName="Dona Cleusa" />
      </View>

      <View style={[styles.row, styles.buttonSpace]}>
        <NewTask />
        <ViewTasks />
      </View>
    </View>
  );
}
