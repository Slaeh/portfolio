import { Box, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { TOP_ARTIST_DATA } from "../constants";

export const TopArtistsCard = () => {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} gap={{ base: 5, md: 6 }}>
      {TOP_ARTIST_DATA.map((artist) => (
        <Box key={artist.name} textAlign="center">
          <Link
            href={artist.link}
            target="_blank"
            rel="noreferrer"
            display="block"
            width="fit-content"
            mx="auto"
            borderRadius="full"
            _focusVisible={{ outline: "2px solid white", outlineOffset: "4px" }}
          >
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
            />
          </Link>
          <Text
            mt={3}
            fontSize="lg"
            color="white"
            fontWeight="normal"
            lineHeight="1.2"
          >
            {artist.name}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  );
};
