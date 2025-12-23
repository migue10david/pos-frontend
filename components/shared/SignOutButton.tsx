"use client";
import { deleteSession } from "@/lib/session";
import { Button } from "../ui/button";

const SignOutButton = () => {
  return (
    <Button
      variant="secondary"
      className="text-xs hover:bg-gray-300 hover:text-gray-900"
      onClick={() => deleteSession()}
    >
      <svg xmlns="http://www.w3.org/2000/svg" id="door" viewBox="0 0 64 64" className="size-8">
        <path
          d="M13.13,8.63,32,16V56L13.25,47.87A2,2,0,0,1,12,46V10a2,2,0,0,1,2-2H41a2,2,0,0,1,2,2V46a2,2,0,0,1-2,2H32"
          style={{
            fill: "none",
            stroke: "#078cd6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2px"
          }}
        />
        <line
          x1="27.91"
          x2="24.13"
          y1="35.06"
          y2="33.5"
          style={{
            fill: "none",
            stroke: "#078cd6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2px"
          }}
        />
        <polyline
          points="50 32.24 54.24 28 50 23.76"
          style={{
            fill: "none",
            stroke: "#078cd6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2px"
          }}
        />
        <line
          x1="54"
          x2="43"
          y1="28"
          y2="28"
          style={{
            fill: "none",
            stroke: "#078cd6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2px"
          }}
        />
      </svg>
    </Button>
  );
};

export default SignOutButton;