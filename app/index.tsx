import Hands from "@/assets/images/hands.png";
import CalculatorButton from "@/component/CalculatorButton";
import ThemeText from "@/component/ThemeText";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/style/global.style";
import { BlurView } from "expo-blur";
import React, { useRef, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    buildNumber,
    clean,
    toggleSign,
    deleteLastDigit,
    prevNumber,
    divideOperations,
    multiplyOperations,
    addOperations,
    subtractOperations,
    calculateResult,
  } = useCalculator();

  const [showOverlay, setShowOverlay] = useState(false);

  const slideAnim = useRef(new Animated.Value(-300)).current;

  const handleClean = () => {
    clean();

    setShowOverlay(true);
    slideAnim.setValue(-300);

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 10,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        Animated.timing(slideAnim, {
          toValue: 500, // Sale por la derecha
          duration: 400,
          useNativeDriver: true,
        }).start(() => {
          setShowOverlay(false); // Oculta todo al finalizar
        });
      }, 1500); // Tiempo que permanece visible en el centro (1.5 segundos)
    });
  };

  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Contenedor de resultados (con posición relativa para superponer elementos) */}
      <View style={styles.resultContainer}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {prevNumber === formula ? (
          <ThemeText variant="h2"></ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}

        {/* Overlay con blur + imagen animada (solo cuando showOverlay es true) */}
        {showOverlay && (
          <>
            {/* Blur que cubre toda el área de resultados */}
            <BlurView
              intensity={100} // Ajusta entre 60-100 según el efecto deseado
              style={StyleSheet.absoluteFill}
              tint="light" // "dark", "light" o "default"
            />

            {/* Imagen que se desliza */}
            <Animated.Image
              source={Hands} // Podés cambiar por otra imagen si querés
              style={[
                styles.slidingImage,
                {
                  transform: [{ translateX: slideAnim }],
                },
              ]}
            />
          </>
        )}
      </View>

      {/* Fila 1 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          onPress={handleClean} // ← Usa el wrapper con animación
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="+/-"
          onPress={() => toggleSign()}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="del"
          onPress={() => deleteLastDigit()}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="÷"
          onPress={() => divideOperations()}
          type="operator"
          color="#4A4A4A"
        />
      </View>

      {/* Fila 2 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          onPress={() => buildNumber("7")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="8"
          onPress={() => buildNumber("8")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="9"
          onPress={() => buildNumber("9")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="x"
          onPress={() => multiplyOperations()}
          type="operator"
          color="#4A4A4A"
        />
      </View>

      {/* Fila 3 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          onPress={() => buildNumber("4")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="5"
          onPress={() => buildNumber("5")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="6"
          onPress={() => buildNumber("6")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="-"
          onPress={() => subtractOperations()}
          type="operator"
          color="#4A4A4A"
        />
      </View>

      {/* Fila 4 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          onPress={() => buildNumber("1")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="2"
          onPress={() => buildNumber("2")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="3"
          onPress={() => buildNumber("3")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="+"
          onPress={() => addOperations()}
          type="operator"
          color="#4A4A4A"
        />
      </View>

      {/* Fila 5 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          onPress={() => buildNumber("0")}
          type="number"
          color="#4A4A4A"
          doubleSize
          backgroundColor="#F5A927"
          catEye
          soundType="cat"
          sound
        />
        <CalculatorButton
          label="."
          onPress={() => buildNumber(".")}
          type="number"
          color="#4A4A4A"
        />
        <CalculatorButton
          label="="
          onPress={() => calculateResult()}
          type="operator"
          color="#4A4A4A"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  resultContainer: {
    position: "relative",
    width: "100%",
    height: 200,
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 30,
    overflow: "hidden",
  },
  slidingImage: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -90 }, { translateY: -90 }], // Centra la imagen
    zIndex: 10, // Encima del blur
  },
});

export default CalculatorApp;
