import { Box, type BoxProps, Image } from "@chakra-ui/react";

type ButtonIconProps = BoxProps & {
  src: string;
  alt: string;
  size?: string;
  iconSize?: string;
  iconFilter?: string;
  iconHoverFilter?: string;
  href?: string;
};

export const ButtonIcon = ({
  src,
  alt,
  size = "36px",
  iconSize = "36px",
  iconFilter,
  iconHoverFilter,
  href,
  ...props
}: ButtonIconProps) => {
  const isLink = Boolean(href);
  const elementTag: "a" | "button" = isLink ? "a" : "button";

  return (
    <Box
      as={elementTag}
      {...(isLink
        ? { href, target: "_blank", rel: "noreferrer" }
        : { type: "button" })}
      width={size}
      height={size}
      minWidth={size}
      minHeight={size}
      padding={0}
      cursor="pointer"
      border="none"
      bg="transparent"
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      lineHeight={0}
      transition="opacity 0.15s ease, transform 0.1s ease"
      _hover={{ opacity: 0.9 }}
      _active={{ transform: "scale(0.98)" }}
      _focus={{ boxShadow: "none", outline: "none" }}
      _focusVisible={{ boxShadow: "none", outline: "none" }}
      {...props}
    >
      <Image
        src={src}
        alt={alt}
        draggable={false}
        width={iconSize}
        height={iconSize}
        display="block"
        border="none"
        objectFit="contain"
        flexShrink={0}
        cursor="pointer"
        pointerEvents="auto"
        filter={iconFilter}
        transition="filter 0.2s ease"
        _hover={{ filter: iconHoverFilter }}
      />
    </Box>
  );
};
