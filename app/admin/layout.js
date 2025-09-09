// "use client";
import "./globals.css";
import Link from "next/link";
import { CalendarIcon, ChatBubbleIcon } from "@radix-ui/react-icons";
import { Heading, Text } from "@radix-ui/themes";
import "./App.css";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// export default function AdminLayout({ children }) {
//   return (
//      <div className="light min-h-screen">{children}</div>

//   );
// }
export default function AdminLayout({ children }) {
  const token = cookies().get("access")?.value;
  if (!token) redirect("/login");
  return <div className="light" >{children}</div>;
}

// return <div className="light" >{children}</div>;
