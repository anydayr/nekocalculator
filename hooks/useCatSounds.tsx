import { Audio } from "expo-av";
import { useEffect, useRef } from "react";

type SoundType = "cat" | "cat1" | null;

export const useCatSounds = () => {
  const catRef = useRef<Audio.Sound | null>(null);
  const cat1Ref = useRef<Audio.Sound | null>(null);
  const currentPlayingRef = useRef<Audio.Sound | null>(null); // ← clave: trackea cuál está sonando

  useEffect(() => {
    async function load() {
      try {
        const { sound: cat } = await Audio.Sound.createAsync(
          require("@/assets/sounds/cat.mp3"),
          { shouldPlay: false },
        );
        catRef.current = cat;

        const { sound: cat1 } = await Audio.Sound.createAsync(
          require("@/assets/sounds/cat1.mp3"),
          { shouldPlay: false },
        );
        cat1Ref.current = cat1;
      } catch (e) {
        console.log("Error cargando maullidos", e);
      }
    }

    load();

    return () => {
      catRef.current?.unloadAsync().catch(() => {});
      cat1Ref.current?.unloadAsync().catch(() => {});
    };
  }, []);

  const play = async (type: SoundType) => {
    if (!type) return;

    const targetRef = type === "cat1" ? cat1Ref.current : catRef.current;
    if (!targetRef) return;

    try {
      // Detener lo que esté sonando actualmente (cualquiera sea)
      if (currentPlayingRef.current) {
        await currentPlayingRef.current.stopAsync().catch(() => {});
      }

      // Reproducir el nuevo
      await targetRef.replayAsync();
      currentPlayingRef.current = targetRef; // actualizamos cuál es el activo

      // Opcional: limpiar cuando termine
      targetRef.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && !status.isPlaying) {
          if (currentPlayingRef.current === targetRef) {
            currentPlayingRef.current = null;
          }
        }
      });
    } catch (e) {
      console.log("Error reproduciendo", e);
    }
  };

  return { play };
};
