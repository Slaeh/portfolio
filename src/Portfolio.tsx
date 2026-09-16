import { Box, Grid, GridItem, Heading, Text } from "@chakra-ui/react";
import { ExperienceList } from "./components/ui/ExperienceList/ExperienceList";
import { ProfileCard } from "./components/ui/ProfileCard/ProfileCard";
import { PROJECT_COLORS } from "../constants";

export const Portfolio = () => {
  return (
    <>
      <Box
        p={{ base: 4, md: 8 }}
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg={PROJECT_COLORS.background}
      >
        <Grid
          maxW="1200px"
          mx="auto"
          templateAreas={{
            base: `"header" "pic" "work" "projects"`,
            md: `"pic work" "pic projects"`,
          }}
          gridTemplateColumns={{ base: "1fr", md: "360px 1fr" }}
          gap={6}
        >
          <GridItem area="pic">
            <Box
              bg={PROJECT_COLORS.black}
              p={6}
              borderRadius="md"
              boxShadow="sm"
            >
              <ProfileCard />
            </Box>
          </GridItem>

          <GridItem area="work">
            <Box bg={PROJECT_COLORS.black} borderRadius="sm" boxShadow="sm">
              <ExperienceList />
            </Box>
          </GridItem>

          <GridItem area="projects">
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={4}
            >
              <Box
                bg={PROJECT_COLORS.gray}
                p={4}
                borderRadius="md"
                boxShadow="sm"
              >
                <Heading size="xs">Featured Project</Heading>
                <Text fontSize="sm" mt={2}>
                  A short summary of a project with links and highlights.
                </Text>
              </Box>
              <Box
                bg={PROJECT_COLORS.gray}
                p={4}
                borderRadius="md"
                boxShadow="sm"
              >
                <Heading size="xs">Side Project</Heading>
                <Text fontSize="sm" mt={2}>
                  Another brief project description — demos, screenshots, notes.
                </Text>
              </Box>
            </Grid>
          </GridItem>
        </Grid>
      </Box>
    </>
  );
};
