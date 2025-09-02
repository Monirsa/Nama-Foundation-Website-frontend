"use client";
import "./globals.css";
import Link from "next/link";
import { CalendarIcon, ChatBubbleIcon } from "@radix-ui/react-icons";
import { Heading, Text } from "@radix-ui/themes";
import "./App.css";
export default function AdminLayout({ children }) {
  return (
     <div className="light min-h-screen">{children}</div>

  );
}

// return <div className="light" >{children}</div>;
