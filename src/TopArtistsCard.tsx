import { Box, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { TOP_ARTIST_DATA } from "../constants";
import { PROJECT_COLORS } from "../constants";

export const TopArtistsCard = () => {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} gap={{ base: 5, md: 6 }}>
      {TOP_ARTIST_DATA.map((artist) => (
        <Box
          key={artist.name}
          role="group"
          textAlign="left"
          p={2}
          borderRadius="md"
          boxShadow="0 8px 18px rgba(0, 0, 0, 0.16)"
          transition="background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease"
          _hover={{
            bg: "#1f1f1f",
            transform: "translateY(-3px)",
            boxShadow: `0 12px 24px ${PROJECT_COLORS.green}33`,
          }}
        >
          <Link
            href={artist.link}
            target="_blank"
            rel="noreferrer"
            display="block"
            mx="auto"
            borderRadius="full"
            _focusVisible={{ outline: "2px solid white", outlineOffset: "4px" }}
          >
            <Box position="relative" width="fit-content" mx="auto">
              <Image
                src={artist.src}
                alt={artist.name}
                boxSize={{
                  base: "180px",
                  sm: "200px",
                  md: "220px",
                  lg: "220px",
                  xl: "210px",
                }}
                objectFit="cover"
                borderRadius="full"
                transition="transform 0.2s ease"
                _groupHover={{ transform: "scale(1.02)" }}
              />
            </Box>
          </Link>
          <Text
            mt={3}
            fontSize="lg"
            color="white"
            fontWeight="normal"
            lineHeight="1.2"
            px={1}
          >
            {artist.name}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  );
};
