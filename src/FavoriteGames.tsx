import { Box, Heading, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { PROJECT_COLORS, TOP_GAMES_DATA } from "../constants";

export const FavoriteGames = () => {
  return (
    <Box>
      <Heading size="md" mb={4}>
        My Recommended Games
      </Heading>
      <SimpleGrid columns={{ base: 1, xl: 2 }} gap={4}>
        {TOP_GAMES_DATA.map((game) => (
          <Link
            key={game.appId}
            href={game.src}
            target="_blank"
            rel="noreferrer"
            display="block"
            overflow="hidden"
            borderRadius="md"
            bg={PROJECT_COLORS.grayLight}
            color="white"
            textDecoration="none"
            boxShadow="0 8px 18px rgba(0, 0, 0, 0.18)"
            transition="background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease"
            css={{
              "&:hover [data-game-title]": {
                color: PROJECT_COLORS.green,
              },
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: `0 12px 24px ${PROJECT_COLORS.green}33`,
              },
            }}
          >
            <Image
              src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appId}/header.jpg`}
              alt={`${game.name} cover art`}
              width="100%"
              aspectRatio="460 / 215"
              objectFit="cover"
            />
            <Text
              px={4}
              py={3}
              fontWeight="semibold"
              transition="color 0.2s ease"
              data-game-title
            >
              {game.name}
            </Text>
          </Link>
        ))}
      </SimpleGrid>
    </Box>
  );
};
