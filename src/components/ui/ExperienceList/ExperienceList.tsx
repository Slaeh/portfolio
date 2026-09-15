import { WORK_EXPERIENCE_DATA, PROJECT_COLORS } from "../../../../constants";
import {
  Box,
  Heading,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import { CardButtons } from "../CardButtons/CardButtons";

export const ExperienceList = () => {
  return (
    <Box>
      <Box bg={PROJECT_COLORS.lightGray} borderRadius="md" px={5} py={4}>
        <Heading as="h2" size="xl" color={PROJECT_COLORS.white}>
          Work Experience
        </Heading>
      </Box>
      <Box>
        <CardButtons />
        <Separator color={PROJECT_COLORS.ash}/>
        <VStack align="stretch" gap={5} px={6} py={6}>
          {WORK_EXPERIENCE_DATA.map((experience, index) => (
            <Box key={index}>
              <Text fontSize="sm" color={PROJECT_COLORS.green} fontWeight="bold" mb={1}>
                {experience.company}
              </Text>
              <Heading size="md" color={PROJECT_COLORS.white}>
                {experience.position}
              </Heading>
              <Text fontSize="sm" color={PROJECT_COLORS.white} mt={1}>
                {experience.period}
              </Text>
            </Box>
          ))}
        </VStack>
      </Box>
    </Box>
  );
};