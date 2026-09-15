import {
  Box,
  Grid,
  GridItem,
  Heading,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import meImg from "./assets/me.png";
import { ExperienceList } from "./components/ui/ExperienceList/ExperienceList";
import { PROJECT_COLORS } from "../constants";

export const Portfolio = () => {
  return (
    <>
      <Box p={{ base: 4, md: 8 }} minH="100vh" display="flex" alignItems="center" justifyContent="center" bg={PROJECT_COLORS.black}>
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
            <Box bg={PROJECT_COLORS.gray} p={6} borderRadius="md" boxShadow="sm">
              <VStack align="flex-start" gap="4">
                <img alt="Harjit Liyal" width="100%" src={meImg} />
                <Heading size="md">Hi, I'm Harjit Liyal</Heading>
                <Text>I'm a software engineer based in NYC. Let's connect!</Text>
                <Wrap gap="2">
                  <WrapItem>
                    Github
                  </WrapItem>
                  <WrapItem>
                    LinkedIn
                  </WrapItem>
                </Wrap>
              </VStack>
            </Box>
          </GridItem>

          <GridItem area="work">
            <Box bg={PROJECT_COLORS.gray} borderRadius="sm" boxShadow="sm">
              <ExperienceList />
            </Box>
          </GridItem>

          <GridItem area="projects">
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
              <Box bg={PROJECT_COLORS.gray} p={4} borderRadius="md" boxShadow="sm">
                <Heading size="xs">Featured Project</Heading>
                <Text fontSize="sm" mt={2}>
                  A short summary of a project with links and highlights.
                </Text>
              </Box>
              <Box bg={PROJECT_COLORS.gray} p={4} borderRadius="md" boxShadow="sm">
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
