import { HStack } from "@chakra-ui/react";
import downloadIcon from "../../../assets/download.svg";
import heartIcon from "../../../assets/heart.svg";
import optionsIcon from "../../../assets/options.svg";
import pauseIcon from "../../../assets/pause.svg";
import playIcon from "../../../assets/play.svg";
import { ButtonIcon } from "../../utils/ButtonIcon";

type CardButtonsProps = {
  isPlaying: boolean;
  onPlay: () => void;
};

export const CardButtons = ({ isPlaying, onPlay }: CardButtonsProps) => {
  return (
    <HStack align="center" width="100%" py={1} px={1}>
      <HStack>
        <ButtonIcon
          src={isPlaying ? pauseIcon : playIcon}
          alt={isPlaying ? "Pause experience" : "Play experience"}
          size="72px"
          iconSize="72px"
          onClick={onPlay}
          aria-label={isPlaying ? "Pause experience" : "Play experience"}
        />
        <ButtonIcon src={heartIcon} alt="Like" />
        <ButtonIcon src={downloadIcon} alt="Download" />
        <ButtonIcon src={optionsIcon} alt="Options" />
      </HStack>
    </HStack>
  );
};
