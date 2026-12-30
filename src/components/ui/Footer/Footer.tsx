import { Text } from "@chakra-ui/react";
import { COLORS } from "../../../../constants";

export const Footer = () => {
  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: COLORS.pageBackground,
        padding: "1rem 0",
      }}
    >
      <Text
        maxW="1600px"
        mx="auto"
        textAlign="center"
        fontSize="xs"
        color={COLORS.textPrimary}
      >
        Built by Harjit Liyal · © {new Date().getFullYear()}
      </Text>
    </footer>
  );
};
