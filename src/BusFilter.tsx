import { Select, Box } from "@chakra-ui/react";
import React from "react";
import type { Bus } from "./BusGrid";

interface Props {
  buses: Bus[];
  selectedStop: string;
  onSelect: (stop: string) => void;
}

const BusFilter: React.FC<Props> = ({ buses, selectedStop, onSelect }) => {
  const stopsSet = new Set<string>();
  buses.forEach((bus) => bus.stops.forEach((s) => stopsSet.add(s)));
  const stopsArray = Array.from(stopsSet);

  return (
    <Box mb={5}>
      <Select
        placeholder="Barcha bekatlar"
        value={selectedStop}
        onChange={(e) => onSelect(e.target.value)}
        size="md"
        bg="white"
        color="black" // yozuv rangini qora qildik
        _placeholder={{ color: "gray.500" }}
        borderColor="brand.500"
        _focus={{ borderColor: "brand.500", boxShadow: "0 0 0 1px #007bff" }}
      >
        {stopsArray.map((stop, idx) => (
          <option key={idx} value={stop}>
            {stop}
          </option>
        ))}
      </Select>
    </Box>
  );
};

export default BusFilter;
