import { Box } from "@chakra-ui/react";

export const SpotifySongCard = () => {
  return (
    <Box overflow="hidden" bg="#121212" borderRadius="12px" lineHeight="0">
      <iframe
        title="Spotify song player"
        aria-label="Spotify song player"
        src="https://open.spotify.com/embed/track/0EeOf7vFKG9BQeyX0XdkGE?utm_source=generator&si=5405220ec88e46d3"
        width="100%"
        height="152"
        style={{ display: "block", border: 0, borderRadius: "12px" }}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </Box>
  );
};
