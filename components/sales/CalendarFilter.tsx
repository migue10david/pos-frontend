"use client";

import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useQueryState } from "nuqs";

const CalendarFilter = () => {
  const [createdAt, setCreatedAt] = useQueryState("createdAt", {
    shallow: false,
  });

  const selectedDate = createdAt
    ? parseLocalDate(createdAt)
    : undefined;

  return (
    <div className="flex items-center gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn("w-60 justify-start text-left font-normal")}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {createdAt ? createdAt : "Seleccionar fecha"}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              if (!date) {
                setCreatedAt(null);
                return;
              }

              // Convertimos a YYYY-MM-DD local
              const value = date.toLocaleDateString("en-CA");
              setCreatedAt(value);
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      <Button variant="outline" onClick={() => setCreatedAt(null)}>
        Ver Todo
      </Button>
    </div>
  );
};

export default CalendarFilter;

function parseLocalDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}
