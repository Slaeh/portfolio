import { Heading, Link, Text, VStack, Wrap, WrapItem } from "@chakra-ui/react";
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
      <Text>
        I'm a software engineer based in NYC who enjoys creating and maintaining
        end-to-end applicant experiences.
      </Text>
      <Text>
        I'm currently at American Express, where I work on Personal{" "}
        <Link
          href="https://www.americanexpress.com/en-us/banking/checking-account/?eep=80079"
          target="_blank"
          rel="noreferrer"
          color={PROJECT_COLORS.green}
        >
          Checking
        </Link>{" "}
        and{" "}
        <Link
          href="https://www.americanexpress.com/en-us/banking/personal/savings/apply/psa-begin?product=highYieldSavings&intlink=us-en-hp-product2-personal-all-hysa%2Cus-acq-consumer-banking-HYSA-openanaccount-hero&eep=81036&extlink=SEARCH-US-CPS-2025-A0000HXFXT%3D19745443878_152275927091_kwd-1635146324307_807507061169"
          target="_blank"
          rel="noreferrer"
          color={PROJECT_COLORS.green}
        >
          Savings
        </Link>{" "}
        forms, building reusable UI patterns and component-driven experiences
        with a focus on accessibility, scalability, and automated testing.
      </Text>
      <Text>Let's connect and build something great together!</Text>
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
