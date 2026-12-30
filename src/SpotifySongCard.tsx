import { Box, Skeleton } from "@chakra-ui/react";
import { useState } from "react";
import { COLORS } from "../constants";

export const SpotifySongCard = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Box
      position="relative"
      overflow="hidden"
      bg={COLORS.surface}
      borderRadius="12px"
      lineHeight="0"
    >
      {!isLoaded && (
        <Skeleton
          position="absolute"
          inset={0}
          height="152px"
          borderRadius="12px"
          bg={COLORS.surfaceHover}
          zIndex={1}
        />
      )}
      <iframe
        title="Spotify song player"
        src="https://open.spotify.com/embed/track/0EeOf7vFKG9BQeyX0XdkGE?utm_source=generator&si=5405220ec88e46d3"
        width="100%"
        height="152"
        style={{ display: "block", border: 0, borderRadius: "12px" }}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
      />
    </Box>
  );
};
