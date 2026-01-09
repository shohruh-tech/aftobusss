import React from "react";
import { SimpleGrid, Box, Image, Text, VStack } from "@chakra-ui/react";
;
export interface Bus {
  id: number;
  number: string;
  route: string;
  image: string;
  path: [number, number][];
  stops: string[];
}
interface Props {
  buses: Bus[];
  onSelect: (bus: Bus) => void;
}

const BusGrid: React.FC<Props> = ({ buses, onSelect }) => (
  <SimpleGrid columns={[1, 2, 3]} spacing={6}>
    {buses.map((bus) => (
      <Box
        key={bus.id}
        borderWidth="1px"
        borderRadius="12px"
        overflow="hidden"
        cursor="pointer"
        bg="white"
        _hover={{ shadow: "xl", transform: "scale(1.03)" }}
        transition="all 0.2s"
        onClick={() => onSelect(bus)}
      >
        <Image src={bus.image} alt={bus.route} />
        <VStack align="start" p={3}>
          <Text fontWeight="bold" fontSize="xl" color="brand.500">
            №{bus.number}
          </Text>
          <Text color={"black"} fontSize="md">{bus.route}</Text>
        </VStack>
      </Box>
    ))}
  </SimpleGrid>
);

export default BusGrid;
