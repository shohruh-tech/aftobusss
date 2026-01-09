import React, { useState } from "react";
import {
  ChakraProvider,
  Box,
  VStack,
  Heading,
  extendTheme,
  ColorModeScript,
  Center,
} from "@chakra-ui/react";
import { busData } from "./BusData";
import BusGrid from "./BusGrid";
import BusMap from "./BusMap";
import type {Bus} from "./BusGrid";
import SearchBar from "./SearchBar";
import BusFilter from "./BusFilter";

const theme = extendTheme({
  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
  },
  colors: {
    brand: {
      50: "#e6f0ff",
      100: "#b3d1ff",
      200: "#80b1ff",
      300: "#4d92ff",
      400: "#1a73ff",
      500: "#0055e6",
      600: "#0044b3",
      700: "#003380",
      800: "#00224d",
      900: "#00111a",
    },
  },
});

const App: React.FC = () => {
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [selectedStop, setSelectedStop] = useState("");

  const filteredBuses = busData.filter((bus) => {
    if (!selectedStop) return true;
    return bus.stops.some((stop) =>
      stop.toLowerCase().includes(selectedStop.toLowerCase())
    );
  });

  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode="light" />
      <Box bg="gray.50" minH="100vh">
        {/* HEADER */}
        <Box bg="brand.500" py={5} color="white">
          <Center>
            <Heading size="lg">Termiz Avtobuslari</Heading>
          </Center>
        </Box>

        {/* CONTENT */}
        <Box maxW="1200px" mx="auto" p={5}>
          <VStack spacing={6} align="stretch">
            {!selectedBus && (
              <>
                <Center>
                  <Box w={["100%", "80%", "60%"]}>
                    <SearchBar value={selectedStop} onChange={setSelectedStop} />
                    <BusFilter
                      buses={busData}
                      selectedStop={selectedStop}
                      onSelect={setSelectedStop}
                    />
                  </Box>
                </Center>

                <BusGrid buses={filteredBuses} onSelect={setSelectedBus} />
              </>
            )}

            {selectedBus && (
              <BusMap bus={selectedBus} onClose={() => setSelectedBus(null)} />
            )}
          </VStack>
        </Box>

        {/* FOOTER */}
        <Box bg="brand.50" py={5} mt={10}>
          <Center>© 2026 Termiz Avtobuslari</Center>
        </Box>
      </Box>
    </ChakraProvider>
  );
};

export default App;
