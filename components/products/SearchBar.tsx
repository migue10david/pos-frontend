"use client"

import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { useQueryState } from "nuqs";

const SearchBar = () => {
   const [name, setName] = useQueryState("name", {
    shallow: false,
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value === "") {
      setName(null);
    } else {
      setName(value);
    }
  };
  return (
    <div className="relative flex-1 bg-[#FFFFFF]">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input placeholder="Buscar productos..." className="pl-8" value={name || ""}
        onChange={handleChange} />
    </div>
  );
};

export default SearchBar;
