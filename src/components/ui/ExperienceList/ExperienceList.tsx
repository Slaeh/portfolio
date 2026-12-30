import { COLORS, WORK_EXPERIENCE } from "../../../../constants";
import { Box, Flex, Heading, Separator, Text, VStack } from "@chakra-ui/react";
import { CardButtons } from "../CardButtons/CardButtons";
import { useState } from "react";

export const ExperienceList = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying((currentlyPlaying) => !currentlyPlaying);
  };

  const handleExperienceClick = (index: number) => {
    setSelectedIndex(index);
    setIsPlaying(true);
  };

  return (
    <Box>
      <Box bg={COLORS.sectionHeader} px={5} py={5}>
        <Heading
          as="h2"
          size="xl"
          color={COLORS.textPrimary}
          fontWeight={"bold"}
        >
          Work Experience
        </Heading>
      </Box>
      <Box>
        <CardButtons isPlaying={isPlaying} onPlay={handlePlay} />
        <Separator borderColor={COLORS.divider} />
        <Box px={2} py={1}>
          <Flex align="flex-start" gap={4} px={4} pb={2} pt={2}>
            <Text
              minW="2.25rem"
              fontSize="xs"
              color={COLORS.textSecondary}
              fontWeight="bold"
              letterSpacing="0.08em"
              display="flex"
              justifyContent="center"
            >
              #
            </Text>
            <Text
              flex="1"
              fontSize="xs"
              color={COLORS.textSecondary}
              fontWeight="bold"
              letterSpacing="0.08em"
            >
              Role
            </Text>
          </Flex>
          <VStack align="stretch">
            {WORK_EXPERIENCE.map((experience, index) => (
              <Flex
                key={index}
                align="flex-start"
                gap={4}
                borderRadius="sm"
                transition="background-color 0.15s ease, transform 0.08s ease"
                _hover={{ bg: COLORS.surfaceHover }}
                p={4}
                cursor="pointer"
                onClick={() => handleExperienceClick(index)}
              >
                <Text
                  minW="2.25rem"
                  fontSize="sm"
                  color={COLORS.textMuted}
                  fontWeight="light"
                  mt={0.5}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  {selectedIndex === index && isPlaying ? (
                    <Box
                      as="span"
                      className="spotify-equalizer"
                      aria-label="Currently playing"
                      role="status"
                    >
                      <Box as="span" />
                      <Box as="span" />
                      <Box as="span" />
                    </Box>
                  ) : (
                    String(index + 1)
                  )}
                </Text>
                <Box flex="1">
                  <Text
                    fontSize="md"
                    color={
                      selectedIndex === index && isPlaying
                        ? COLORS.accent
                        : COLORS.textPrimary
                    }
                    fontWeight="semibold"
                    mb={1}
                  >
                    {experience.company}
                  </Text>
                  <Text fontSize="sm" color={COLORS.textPrimary}>
                    {experience.position}
                  </Text>
                  <Text fontSize="xs" color={COLORS.textPrimary} mt={1}>
                    {experience.period}
                  </Text>
                </Box>
              </Flex>
            ))}
          </VStack>
        </Box>
      </Box>
    </Box>
  );
};
