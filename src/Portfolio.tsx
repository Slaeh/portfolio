import { Box, Grid, GridItem, Heading, Text } from "@chakra-ui/react";
import { ExperienceList } from "./components/ui/ExperienceList/ExperienceList";
import { ProfileCard } from "./components/ui/ProfileCard/ProfileCard";
import { PROJECT_COLORS } from "../constants";
import { TopArtistsCard } from "./TopArtistsCard";
import { SpotifySongCard } from "./SpotifySongCard";

export const Portfolio = () => {
  return (
    <>
      <Box
        p={{ base: 4, md: 8, lg: 10, xl: 8 }}
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg={PROJECT_COLORS.background}
      >
        <Grid
          maxW="1600px"
          mx="auto"
          templateAreas={{
            base: `"pic" "work"`,
            lg: `"pic work"`,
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
              borderRadius="md"
              boxShadow="sm"
            >
              <ProfileCard />
            </Box>
            <Box mt={{ base: 5, lg: 8 }}>
              <SpotifySongCard />
            </Box>
            <Box
              mt={{ base: 5, lg: 8 }}
              bg={PROJECT_COLORS.gray}
              p={{ base: 5, lg: 6 }}
              borderRadius="md"
              boxShadow="sm"
            >
              <Heading size="xs">Featured Project</Heading>
              <Text fontSize="sm" mt={2}>
                A short summary of a project with links and highlights.
              </Text>
            </Box>
          </GridItem>

          <GridItem area="work">
            <Box bg={PROJECT_COLORS.black} borderRadius="sm" boxShadow="sm">
              <ExperienceList />
            </Box>
            <Box
              mt={{ base: 5, lg: 8 }}
              bg={PROJECT_COLORS.black}
              p={{ base: 5, md: 6, lg: 8 }}
              borderRadius="md"
              boxShadow="sm"
            >
              <Heading size="xl">My Top Artists</Heading>
              <Box mt={4}>
                <TopArtistsCard />
              </Box>
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </>
  );
};
