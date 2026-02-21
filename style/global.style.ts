import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  calculatorContainer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 20,
  },
  mainResult: {
    fontSize: 70,
    fontWeight: "500",
    color: Colors.primary,
    textAlign: "right",
    paddingHorizontal: 20,
  },
  subresult: {
    fontSize: 40,
    color: Colors.secondary,
    textAlign: "right",
    paddingHorizontal: 20,
    marginBottom: 10,
    fontWeight: "300",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginBottom: 18,
    gap: 10,
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    textAlign: "center",
    padding: 10,
    fontSize: 20,
    color: Colors.primary,
    fontWeight: "bold",
  },
  shadow: {
    boxShadow:
      "6px 6px 10px rgba(163, 177, 198, 0.75), -6px -6px 10px rgba(255, 255, 255, 0.75)",
  },
  shadowInner: {
    boxShadow: "inset 8px 8px 5px #a3b1c6bf",
  },
});
