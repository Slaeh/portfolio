import { HStack } from "@chakra-ui/react";
import downloadIcon from "../../../assets/download.svg";
import heartIcon from "../../../assets/heart.svg";
import optionsIcon from "../../../assets/options.svg";
import playIcon from "../../../assets/play.svg";
import shuffleIcon from "../../../assets/shuffle.svg";
import { ButtonIcon } from "../../utils/ButtonIcon";

export const CardButtons = () => {
  return (
    <HStack justify="space-between" align="center" width="100%">
      <HStack gap={3}>
        <ButtonIcon src={playIcon} alt="Play" size="25%" iconSize="94px" />
        <ButtonIcon src={shuffleIcon} alt="Shuffle" size="36px" iconSize="36px" />
        <ButtonIcon src={heartIcon} alt="Like" size="36px" iconSize="36px" />
        <ButtonIcon src={downloadIcon} alt="Download" size="36px" iconSize="36px" />
        <ButtonIcon src={optionsIcon} alt="Options" size="36px" iconSize="36px" />
      </HStack>
    </HStack>
  );
};
