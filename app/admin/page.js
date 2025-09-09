"use client";

import { DashboardIcon, CalendarIcon, ChatBubbleIcon } from "@radix-ui/react-icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EventsAddAndList from "./EventsAddAndList";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminPage() {
  // const router = useRouter();

  // useEffect(() => {
  //   const token = localStorage.getItem("access"); // or check via API
  //   if (!token) {
  //     router.push("/login");
  //   }
  // }, [router]);

  return (
    // This div is inside the `.light` wrapper from admin/layout, so vars = light
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-admin-accent/20 bg-gradient-admin">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <DashboardIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <img src="/img/logo.png" alt="Logo" className="h-8 w-auto" />
                Admin Panel
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your events and community
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="flex">
        <Tabs defaultValue="events" className="flex w-full">
          {/* Left Nav */}
          <TabsList className="flex flex-col h-auto w-48 bg-admin-sidebar border-r border-admin-accent/20 rounded-none p-2 space-y-1">
            <TabsTrigger
              value="events"
              className="w-full justify-start px-4 py-3 rounded-md text-foreground
                         data-[state=active]:bg-admin-accent data-[state=active]:text-white"
            >
              <CalendarIcon className="h-4 w-4 mr-3" />
              Events
            </TabsTrigger>
            <TabsTrigger
              value="comments"
              className="w-full justify-start px-4 py-3 rounded-md text-foreground
                         data-[state=active]:bg-admin-accent data-[state=active]:text-white"
            >
              <ChatBubbleIcon className="h-4 w-4 mr-3" />
              Comments
            </TabsTrigger>
          </TabsList>

          {/* Right Content */}
          <div className="flex-1">
            <TabsContent value="events" className="mt-0 p-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Events Management</h2>
                  <p className="text-muted-foreground mt-2">
                    Create, manage, and organize your events. Add new events and keep track of all your upcoming activities.
                  </p>
                </div>
                <EventsAddAndList />
              </div>
            </TabsContent>

            <TabsContent value="comments" className="mt-0 p-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Comments Management</h2>
                  <p className="text-muted-foreground mt-2">
                    Monitor and manage user comments across all your events. Keep your community engaged and moderated.
                  </p>
                </div>
                {/* <CommentsList /> */}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
