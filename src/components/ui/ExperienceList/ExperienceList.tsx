import { WORK_EXPERIENCE_DATA, PROJECT_COLORS } from "../../../../constants";
import { Box, Flex, Heading, Separator, Text, VStack } from "@chakra-ui/react";
import { CardButtons } from "../CardButtons/CardButtons";

export const ExperienceList = () => {
  return (
    <Box>
      <Box bg={PROJECT_COLORS.hoverGray} borderRadius="md" px={5} py={4}>
        <Heading
          as="h2"
          size="xl"
          color={PROJECT_COLORS.white}
          fontWeight={"bold"}
        >
          Work Experience
        </Heading>
      </Box>
      <Box>
        <CardButtons />
        <Separator color={PROJECT_COLORS.ash} />
        <Box px={2} py={1}>
          <Flex align="flex-start" gap={4} px={4} pb={2} pt={2}>
            <Text
              minW="2.25rem"
              fontSize="xs"
              color={PROJECT_COLORS.lightGray}
              fontWeight="bold"
              letterSpacing="0.08em"
            >
              #
            </Text>
            <Text
              flex="1"
              fontSize="xs"
              color={PROJECT_COLORS.lightGray}
              fontWeight="bold"
              letterSpacing="0.08em"
            >
              Role
            </Text>
          </Flex>
          <VStack align="stretch">
            {WORK_EXPERIENCE_DATA.map((experience, index) => (
              <Flex
                key={index}
                align="flex-start"
                gap={4}
                borderRadius="sm"
                transition="background-color 0.15s ease, transform 0.08s ease"
                _hover={{ bg: PROJECT_COLORS.hoverGray }}
                p={4}
              >
                <Text
                  minW="2.25rem"
                  fontSize="sm"
                  color={PROJECT_COLORS.hoverGray}
                  fontWeight="light"
                  mt={0.5}
                >
                  {String(index + 1)}
                </Text>
                <Box flex="1">
                  <Text
                    fontSize="md"
                    color={PROJECT_COLORS.white}
                    fontWeight="semibold"
                    mb={1}
                  >
                    {experience.company}
                  </Text>
                  <Text
                    fontSize="sm"
                    fontWeight="normal"
                    color={PROJECT_COLORS.white}
                  >
                    {experience.position}
                  </Text>
                  <Text fontSize="xs" color={PROJECT_COLORS.white} mt={1}>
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
