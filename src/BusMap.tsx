import { Box, Button, Text } from "@chakra-ui/react";
import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet";
import type { Bus } from "./BusGrid"; // Bus interface BusCard ichida tursin
import "leaflet/dist/leaflet.css";

interface Props {
  bus: Bus;
  onClose: () => void;
}

const BusMap = ({ bus, onClose }: Props) => {
  if (!bus.path || bus.path.length === 0) return null;

  const start = bus.path[0];
  const end = bus.path[bus.path.length - 1];

  return (
    <Box mt={4} p={4} borderRadius="lg" bg="white" shadow="lg">
      <Button mb={3} colorScheme="brand" onClick={onClose}>
        ⬅ Ortga
      </Button>

      <Text fontWeight="extrabold" fontSize="lg" mb={4} color="brand.600">
        Avtobus №{bus.number} — {bus.route}
      </Text>

      <Box h="500px" borderRadius="lg" overflow="hidden" shadow="md">
        <MapContainer bounds={bus.path} style={{ width: "100%", height: "100%" }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            {...({ attribution: "© OpenStreetMap contributors" } as any)}
          />
          <Polyline positions={bus.path} pathOptions={{ color: "#007bff", weight: 5 }} />
          <Marker position={start} />
          <Marker position={end} />

          <Marker position={bus.path[0]} />
          <Marker position={bus.path[bus.path.length - 1]} />
        </MapContainer>
      </Box>
    </Box>
  );
};

export default BusMap;
