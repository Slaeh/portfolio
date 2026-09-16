import { HStack } from "@chakra-ui/react";
import downloadIcon from "../../../assets/download.svg";
import heartIcon from "../../../assets/heart.svg";
import optionsIcon from "../../../assets/options.svg";
import playIcon from "../../../assets/play.svg";
import shuffleIcon from "../../../assets/shuffle.svg";
import { ButtonIcon } from "../../utils/ButtonIcon";

export const CardButtons = () => {
  return (
    <HStack align="center" width="100%" py={1} px={1}>
      <HStack>
        <ButtonIcon src={playIcon} alt="Play" size="72px" iconSize="72px" />
        <ButtonIcon src={shuffleIcon} alt="Shuffle" />
        <ButtonIcon src={heartIcon} alt="Like" />
        <ButtonIcon src={downloadIcon} alt="Download" />
        <ButtonIcon src={optionsIcon} alt="Options" />
      </HStack>
    </HStack>
  );
};
