import { Link, useNavigation } from "expo-router";
import { Button, View, Text } from "react-native";
import { NativeStackNavigationProp } from "react-native-screens/lib/typescript/native-stack/types";

type Screens = {
  teladois: undefined;
};

type NavigationProps = NativeStackNavigationProp<Screens>;

export default function Index() {
  const navigation = useNavigation<NavigationProps>();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        gap: 20, // Espaçamento entre os itens
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Bem-vindo ao App!</Text>
      
      <Button
        title="Abrir Calculadora"
        onPress={() => navigation.navigate("teladois")}
      />
      
      <Link href={"/teladois"} style={{ color: "blue", marginTop: 10 }}>
        Ou clique aqui para navegar
      </Link>
    </View>
  );
}