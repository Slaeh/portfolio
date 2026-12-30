import { Box, Grid, GridItem, Heading } from "@chakra-ui/react";
import { ExperienceList } from "./components/ui/ExperienceList/ExperienceList";
import { ProfileCard } from "./components/ui/ProfileCard/ProfileCard";
import { COLORS } from "../constants";
import { TopArtistsCard } from "./TopArtistsCard";
import { SpotifySongCard } from "./SpotifySongCard";
import { FavoriteGames } from "./FavoriteGames";

export const Portfolio = () => {
  return (
    <Box
      p={{ base: 4, md: 8, lg: 10, xl: 8 }}
      minH="100vh"
      bg={COLORS.pageBackground}
      color={COLORS.textPrimary}
    >
      <Grid
        maxW="1600px"
        mx="auto"
        templateAreas={{
          base: `"pic" "work" "extras"`,
          lg: `"pic work" "extras work"`,
        }}
        gridTemplateColumns={{
          base: "1fr",
          lg: "420px 1fr",
          xl: "480px 1fr",
        }}
        gap={{ base: 5, lg: 8, xl: 10 }}
      >
        <GridItem area="pic">
          <Box
            bg={COLORS.surface}
            p={{ base: 5, md: 7, lg: 8 }}
            border="1px solid"
            borderColor={COLORS.surfaceHover}
            borderRadius="lg"
            boxShadow={`0 14px 34px ${COLORS.pageBackground}99, 0 0 0 1px ${COLORS.accent}12`}
          >
            <ProfileCard />
          </Box>
        </GridItem>

        <GridItem area="work">
          <Box
            bg={COLORS.surface}
            border="1px solid"
            borderColor={COLORS.surfaceHover}
            borderRadius="lg"
            boxShadow={`0 14px 34px ${COLORS.pageBackground}99, 0 0 0 1px ${COLORS.accent}12`}
            overflow="hidden"
          >
            <ExperienceList />
          </Box>
          <Box
            mt={{ base: 5, lg: 8 }}
            bg={COLORS.surface}
            p={{ base: 5, md: 6, lg: 8 }}
            border="1px solid"
            borderColor={COLORS.surfaceHover}
            borderRadius="lg"
          >
            <Heading size="lg" mb={4} color={COLORS.textPrimary}>
              My Top Artists
            </Heading>
            <TopArtistsCard />
          </Box>
        </GridItem>

        <GridItem area="extras">
          <SpotifySongCard />
          <Box
            mt={{ base: 5, lg: 8 }}
            bg={COLORS.surface}
            p={{ base: 5, lg: 6 }}
            border="1px solid"
            borderColor={COLORS.surfaceHover}
            borderRadius="lg"
            boxShadow={`0 14px 34px ${COLORS.pageBackground}99, 0 0 0 1px ${COLORS.accent}12`}
          >
            <FavoriteGames />
          </Box>
        </GridItem>
      </Grid>
    </Box>
  );
};
