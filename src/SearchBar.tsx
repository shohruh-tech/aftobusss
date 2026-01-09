import { Input, Box } from "@chakra-ui/react";
import React from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <Box mb={3}>
    <Input
      placeholder="Bekat nomini yozing..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      size="lg"
      bg="white"
      color="black" // yozuv rangini qora qildik
      _placeholder={{ color: "gray.500" }} // placeholder rangini kulrang qildik
      borderColor="brand.500"
      _focus={{ borderColor: "brand.500", boxShadow: "0 0 0 1px #007bff" }}
    />
  </Box>
);

export default SearchBar;
