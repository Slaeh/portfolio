import { Box, Grid, GridItem, Heading } from "@chakra-ui/react";
import { ExperienceList } from "./components/ui/ExperienceList/ExperienceList";
import { ProfileCard } from "./components/ui/ProfileCard/ProfileCard";
import { PROJECT_COLORS } from "../constants";
import { TopArtistsCard } from "./TopArtistsCard";
import { SpotifySongCard } from "./SpotifySongCard";
import { FavoriteGames } from "./FavoriteGames";

export const Portfolio = () => {
  return (
    <>
      <Box
        p={{ base: 4, md: 8, lg: 10, xl: 8 }}
        minH="100vh"
        bg={PROJECT_COLORS.background}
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
              bg={PROJECT_COLORS.black}
              p={{ base: 5, md: 7, lg: 8 }}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
              boxShadow={`0 14px 34px ${PROJECT_COLORS.background}99, 0 0 0 1px ${PROJECT_COLORS.green}12`}
            >
              <ProfileCard />
            </Box>
          </GridItem>

          <GridItem area="work">
            <Box
              bg={PROJECT_COLORS.black}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
              boxShadow={`0 14px 34px ${PROJECT_COLORS.background}99, 0 0 0 1px ${PROJECT_COLORS.green}12`}
              overflow="hidden"
            >
              <ExperienceList />
            </Box>
            <Box
              mt={{ base: 5, lg: 8 }}
              bg={PROJECT_COLORS.black}
              p={{ base: 5, md: 6, lg: 8 }}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
            >
              <Heading size="lg" mb={4}>
                My Top Artists
              </Heading>
              <Box>
                <TopArtistsCard />
              </Box>
            </Box>
          </GridItem>

          <GridItem area="extras">
            <Box mt={{ base: 0, lg: 0 }}>
              <SpotifySongCard />
            </Box>
            <Box
              mt={{ base: 5, lg: 8 }}
              bg={PROJECT_COLORS.black}
              p={{ base: 5, lg: 6 }}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
              boxShadow={`0 14px 34px ${PROJECT_COLORS.background}99, 0 0 0 1px ${PROJECT_COLORS.green}12`}
            >
              <FavoriteGames />
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </>
  );
};
