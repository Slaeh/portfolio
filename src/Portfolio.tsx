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
        alignItems="flex-start"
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
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
            >
              <ProfileCard />
            </Box>
            <Box mt={{ base: 5, lg: 8 }}>
              <SpotifySongCard />
            </Box>
            <Box
              mt={{ base: 5, lg: 8 }}
              bg={PROJECT_COLORS.black}
              p={{ base: 5, lg: 6 }}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
            >
              <Text
                fontSize="xs"
                color={PROJECT_COLORS.green}
                fontWeight="bold"
                letterSpacing="0.12em"
                textTransform="uppercase"
              >
                Selected work
              </Text>
              <Heading size="md" mt={2}>
                Featured Project
              </Heading>
              <Text fontSize="sm" color={PROJECT_COLORS.lightGray} mt={2}>
                A short summary of a project with links and highlights.
              </Text>
            </Box>
          </GridItem>

          <GridItem area="work">
            <Box
              bg={PROJECT_COLORS.black}
              border="1px solid"
              borderColor={PROJECT_COLORS.grayLight}
              borderRadius="lg"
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
        </Grid>
      </Box>
    </>
  );
};
