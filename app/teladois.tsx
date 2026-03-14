import { useNavigation } from "expo-router";
import { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TelaCalculadora() {
  const navigation = useNavigation();
  const [display, setDisplay] = useState("0");
  const [lastValue, setLastValue] = useState("");
  const [operation, setOperation] = useState("");

  const handleTap = (type: string, value?: string | number) => {
    if (type === "number") {
      setDisplay(display === "0" ? String(value) : display + value);
    }

    if (type === "clear") {
      setDisplay("0");
      setLastValue("");
      setOperation("");
    }

    if (type === "operator") {
      setOperation(String(value));
      setLastValue(display);
      setDisplay("0");
    }

    if (type === "equal") {
      const current = parseFloat(display);
      const previous = parseFloat(lastValue);

      if (operation === "+") setDisplay(String(previous + current));
      if (operation === "-") setDisplay(String(previous - current));
      if (operation === "*") setDisplay(String(previous * current));
      if (operation === "/") setDisplay(String(previous / current));

      setOperation("");
      setLastValue("");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header com botão estilizado */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Voltar</Text>
        </TouchableOpacity>

        {/* Display Profissional */}
        <View style={styles.displayContainer}>
          <Text style={styles.historyText}>{lastValue} {operation}</Text>
          <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {display}
          </Text>
        </View>

        {/* Grade de Botões */}
        <View style={styles.grid}>
          <View style={styles.row}>
            <Button label="C" double theme="accent" onPress={() => handleTap("clear")} />
            <Button label="/" theme="operator" onPress={() => handleTap("operator", "/")} />
          </View>

          <View style={styles.row}>
            <Button label="7" onPress={() => handleTap("number", 7)} />
            <Button label="8" onPress={() => handleTap("number", 8)} />
            <Button label="9" onPress={() => handleTap("number", 9)} />
            <Button label="×" theme="operator" onPress={() => handleTap("operator", "*")} />
          </View>

          <View style={styles.row}>
            <Button label="4" onPress={() => handleTap("number", 4)} />
            <Button label="5" onPress={() => handleTap("number", 5)} />
            <Button label="6" onPress={() => handleTap("number", 6)} />
            <Button label="-" theme="operator" onPress={() => handleTap("operator", "-")} />
          </View>

          <View style={styles.row}>
            <Button label="1" onPress={() => handleTap("number", 1)} />
            <Button label="2" onPress={() => handleTap("number", 2)} />
            <Button label="3" onPress={() => handleTap("number", 3)} />
            <Button label="+" theme="operator" onPress={() => handleTap("operator", "+")} />
          </View>

          <View style={styles.row}>
            <Button label="0" double onPress={() => handleTap("number", 0)} />
            <Button label="." onPress={() => handleTap("number", ".")} />
            <Button label="=" theme="equal" onPress={() => handleTap("equal")} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Componente de Botão Interno para facilitar a leitura
const Button = ({ label, onPress, theme, double }: any) => {
  const buttonStyles: any[] = [styles.button];
  const textStyles: any[] = [styles.buttonText];

  if (double) buttonStyles.push(styles.buttonDouble);
  if (theme === "operator") buttonStyles.push(styles.btnOperator);
  if (theme === "accent") {
      buttonStyles.push(styles.btnAccent);
      textStyles.push({ color: '#fff' });
  }
  if (theme === "equal") buttonStyles.push(styles.btnEqual);

  return (
    <TouchableOpacity onPress={onPress} style={buttonStyles}>
      <Text style={textStyles}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#17171C" },
  content: { flex: 1, padding: 20 },
  backBtn: { marginBottom: 20 },
  backBtnText: { color: "#4B5EFC", fontSize: 18, fontWeight: "600" },
  displayContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginBottom: 40,
  },
  displayText: { color: "#FFFFFF", fontSize: 80, fontWeight: "300" },
  historyText: { color: "#747477", fontSize: 24, marginBottom: 10 },
  grid: { gap: 15 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 15 },
  button: {
    backgroundColor: "#2E2F38",
    flex: 1,
    height: 72,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonDouble: { flex: 2.15 },
  buttonText: { color: "#FFFFFF", fontSize: 28, fontWeight: "500" },
  btnOperator: { backgroundColor: "#4B5EFC" },
  btnAccent: { backgroundColor: "#4E505F" },
  btnEqual: { backgroundColor: "#4B5EFC" },
});