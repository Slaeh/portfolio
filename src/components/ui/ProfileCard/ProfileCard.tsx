import {
  Box,
  Heading,
  Image,
  Link,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { ButtonIcon } from "@/components/utils/ButtonIcon";
import me from "../../../assets/me.jpeg";
import github from "../../../assets/github.svg";
import linkedin from "../../../assets/linkedin.svg";
import { COLORS } from "../../../../constants";

export const ProfileCard = () => {
  return (
    <VStack align="flex-start" gap="4">
      <Box
        width="100%"
        overflow="hidden"
        borderRadius="lg"
        boxShadow="0 8px 18px rgba(0, 0, 0, 0.16)"
        transition="transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
        border="1px solid transparent"
        _hover={{
          transform: "translateY(-3px)",
          borderColor: `${COLORS.accent}99`,
          boxShadow: `0 12px 24px ${COLORS.accent}33`,
        }}
      >
        <Image
          alt="Harjit Liyal"
          src={me}
          width="100%"
          height="auto"
          display="block"
          draggable={false}
        />
      </Box>
      <Heading size="md" color={COLORS.textPrimary}>
        Hi, I'm Harjit.
      </Heading>
      <Text>
        I'm a software engineer based in NYC who enjoys creating and maintaining
        end-to-end applicant experiences.
      </Text>
      <Text>
        I'm currently at American Express, where I work on the Personal{" "}
        <Link
          href="https://www.americanexpress.com/en-us/banking/checking-account/?eep=80079"
          target="_blank"
          rel="noreferrer"
          color={COLORS.accent}
        >
          Checking
        </Link>{" "}
        and{" "}
        <Link
          href="https://www.americanexpress.com/en-us/banking/personal/savings/apply/psa-begin?product=highYieldSavings&intlink=us-en-hp-product2-personal-all-hysa%2Cus-acq-consumer-banking-HYSA-openanaccount-hero&eep=81036&extlink=SEARCH-US-CPS-2025-A0000HXFXT%3D19745443878_152275927091_kwd-1635146324307_807507061169"
          target="_blank"
          rel="noreferrer"
          color={COLORS.accent}
        >
          Savings
        </Link>{" "}
        application forms, building reusable UI patterns and component-driven
        experiences with a focus on accessibility, scalability, and automated
        testing.
      </Text>
      <Text>Let's connect and build something great together!</Text>
      <Wrap gap="3" align="center" justify="flex-start" width="100%">
        <WrapItem>
          <ButtonIcon
            src={github}
            alt="GitHub"
            size="40px"
            iconSize="40px"
            bg="transparent"
            iconFilter="invert(1)"
            iconHoverFilter="brightness(0) saturate(100%) invert(72%) sepia(54%) saturate(667%) hue-rotate(78deg) brightness(91%) contrast(88%)"
            _hover={{
              bg: "transparent",
            }}
            href="https://github.com/Slaeh"
          />
        </WrapItem>
        <WrapItem>
          <ButtonIcon
            src={linkedin}
            alt="LinkedIn"
            size="40px"
            iconSize="40px"
            bg={COLORS.textPrimary}
            _hover={{
              bg: COLORS.accent,
            }}
            href="https://www.linkedin.com/in/harjitliyal/"
          />
        </WrapItem>
      </Wrap>
    </VStack>
  );
};
