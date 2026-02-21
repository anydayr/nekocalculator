import { Text, TextProps } from "react-native";

interface ThemeTextProps extends TextProps {
  variant?: "h1" | "h2";
}
const ThemeText: React.FC<ThemeTextProps> = ({
  variant = "h1",
  children,
  ...rest
}: ThemeTextProps) => {
  const fontSize = variant === "h1" ? 70 : 40;
  return (
    <Text
      style={{
        fontSize,
        fontWeight: "bold",
        color: "#4A4A4A",
        textAlign: "right",
      }}
      numberOfLines={1}
      adjustsFontSizeToFit
      {...rest}
    >
      {children}
    </Text>
  );
};

export default ThemeText;
