import { Text } from "@chakra-ui/react";
import { PROJECT_COLORS } from "../../../../constants";

export const Footer = () => {
  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: PROJECT_COLORS.background,
        padding: "1rem 0",
      }}
    >
      <Text
        maxW="1600px"
        mx="auto"
        textAlign="center"
        fontSize="xs"
        color={PROJECT_COLORS.white}
      >
        Built by Harjit Liyal · © {new Date().getFullYear()}
      </Text>
    </footer>
  );
};
