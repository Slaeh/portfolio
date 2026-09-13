import { WORK_EXPERIENCE_DATA, PROJECT_COLORS } from "../../../../constants";
import {
  Box,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react";

export const ExperienceList = () => {
  return (
    <Box>
      <Box bg={PROJECT_COLORS.lightGray} borderRadius="md" px={5} py={4}>
        <Heading as="h2" size="lg" color={PROJECT_COLORS.white}>
          Experience
        </Heading>
      </Box>
      <Box p={6}>
      <VStack align="stretch" gap={4}>
        {WORK_EXPERIENCE_DATA.map((experience, index) => (
          <Box key={index}>
            <Text fontSize="sm" color={PROJECT_COLORS.green} fontWeight="bold" mb={1}>
              {experience.company}
            </Text>
            <Heading size="md" color={PROJECT_COLORS.white}>
              {experience.position}
            </Heading>
            <Text fontSize="sm" color="rgba(255,255,255,0.7)" mt={1}>
              {experience.period}
            </Text>
          </Box>
        ))}
      </VStack>
      </Box>
    </Box>
  );
};