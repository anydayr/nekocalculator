import { globalStyles } from "@/style/global.style";
import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import { Pressable, Text, View } from "react-native";

interface CalculatorButtonProps {
  label: string;
  onPress: () => void;
  type?: "number" | "operator" | "function";
  color?: string;
  blackText?: boolean;
  backgroundColor?: string;
  doubleSize?: boolean;
  sound?: boolean; // activa/desactiva sonido en general
  soundType?: "cat" | "cat1"; // ← nueva prop: cuál de los dos sonidos usar
  catEye?: boolean;
}

const CalculatorButton = ({
  onPress,
  label,
  color = "white",
  blackText,
  backgroundColor = "#E0E5EC",
  doubleSize,
  sound = false, // por defecto con sonido
  soundType = "cat", // por defecto cat (podes cambiarlo)
  catEye,
}: CalculatorButtonProps) => {
  const catSoundRef = useRef<Audio.Sound | null>(null);
  const cat1SoundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    async function loadSounds() {
      try {
        // Cargar cat.mp3
        const { sound: catSound } = await Audio.Sound.createAsync(
          require("@/assets/sounds/cat.mp3"),
          { shouldPlay: false },
        );
        catSoundRef.current = catSound;

        // Cargar cat1.mp3
        const { sound: cat1Sound } = await Audio.Sound.createAsync(
          require("@/assets/sounds/cat2.mp3"),
          { shouldPlay: false },
        );
        cat1SoundRef.current = cat1Sound;
      } catch (error) {
        console.log("Error cargando sonidos:", error);
      }
    }

    loadSounds();

    // Cleanup
    return () => {
      catSoundRef.current?.unloadAsync().catch(() => {});
      cat1SoundRef.current?.unloadAsync().catch(() => {});
    };
  }, []); // solo al montar

  const handlePress = async () => {
    Haptics.selectionAsync();

    if (sound) {
      const selectedRef =
        soundType === "cat1" ? cat1SoundRef.current : catSoundRef.current;

      if (selectedRef) {
        try {
          // Obtenemos el estado actual (es async, pero muy rápido)
          const status = await selectedRef.getStatusAsync();

          // Si está cargado y reproduciéndose → lo detenemos (corta el sonido actual)
          if (status.isLoaded && status.isPlaying) {
            await selectedRef.stopAsync(); // ← Esto es lo que pediste: stop al principio
          }

          // Ahora reproducimos desde el principio (incluso si no estaba sonando)
          await selectedRef.replayAsync();
        } catch (err) {
          console.log(`Error manejando sonido ${soundType}:`, err);
        }
      }
    }

    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => ({
        ...globalStyles.button,
        opacity: pressed ? 0.8 : 1,
        backgroundColor: backgroundColor || "#E0E5EC",
        width: doubleSize ? 180 : 80,
        ...(!pressed ? globalStyles.shadow : globalStyles.shadowInner),
      })}
    >
      {catEye ? (
        <View
          style={{
            width: doubleSize ? 30 : 18,
            height: doubleSize ? 25 : 10,
            backgroundColor: "black",
            borderRadius: 999,
            transform: [{ scaleX: 0.15 }],
            position: "absolute",
            top: "75%",
            left: "50%",
            marginLeft: -(doubleSize ? 15 : 9),
            marginTop: -(doubleSize ? 30 : 18),
          }}
        />
      ) : (
        <Text
          style={{
            ...globalStyles.buttonText,
            color: blackText ? "black" : color,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
};

export default CalculatorButton;
