"use client";

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import type { PropsWithChildren } from "react";

const system = {
  ...defaultSystem,
  fonts: {
    body: "'Montserrat', sans-serif",
    heading: "'Montserrat', sans-serif",
  },
  fontWeights: {
    light: 200,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  letterSpacings: {
    tighter: "-0.04em",
    tight: "-0.02em",
    normal: "0",
    wide: "0.04em",
  },
};

export function Provider({ children }: PropsWithChildren) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
