import { Heading, Text, VStack, Wrap, WrapItem } from "@chakra-ui/react";
import { ButtonIcon } from "@/components/utils/ButtonIcon";
import meImg from "../../../assets/me.png";
import github from "../../../assets/github.svg";
import linkedin from "../../../assets/linkedin.svg";
import { PROJECT_COLORS } from "../../../../constants";

export const ProfileCard = () => {
  return (
    <VStack align="flex-start" gap="4">
      <img alt="Harjit Liyal" width="100%" src={meImg} />
      <Heading size="md">Hi, I'm Harjit.</Heading>
      <Text>I'm a software engineer based in NYC. Let's connect!</Text>
      <Wrap gap="2" align="center" justify="flex-start" width="100%">
        <WrapItem>
          <ButtonIcon
            src={github}
            alt="Github"
            size="40px"
            iconSize="40px"
            bg={PROJECT_COLORS.white}
            border={"none"}
          />
        </WrapItem>
        <WrapItem>
          <ButtonIcon
            src={linkedin}
            alt="LinkedIn"
            size="40px"
            iconSize="40px"
            bg={PROJECT_COLORS.white}
          />
        </WrapItem>
      </Wrap>
    </VStack>
  );
};
