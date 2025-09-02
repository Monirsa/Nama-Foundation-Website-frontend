"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  EyeOpenIcon,
  Pencil2Icon,
  TrashIcon,
  DotsHorizontalIcon,
  PlusIcon,
  CalendarIcon,
  ClockIcon,
  GlobeIcon,
  CheckIcon,
  ArchiveIcon,
} from "@radix-ui/react-icons";

import { Editor } from 'primereact/editor';
        
// Mock data
const demoEvents = [
  {
    id: "evt_123",
    eventTitle: "Community Workshop",
    eventName: "Intro to Volunteering",
    eventType: "Workshop",
    eventDate: "2025-09-10",
    timeframe: "10:00–13:00",
    location: "MMU Hall A",
    eventImage: "https://example.com/image.jpg",
    miniDescription: "Hands-on intro for new volunteers",
    eventDescription: "Short summary about the workshop...",
    eventDetails: "Full detailed description of the workshop including agenda, requirements, and what participants will learn.",
    topics: ["Community", "Education"],
    upcoming: true,
    published: true,
  },
  {
    id: "evt_124",
    eventTitle: "Tech Conference 2025",
    eventName: "Future of Web Development",
    eventType: "Conference",
    eventDate: "2025-10-15",
    timeframe: "09:00–17:00",
    location: "Convention Center",
    eventImage: "https://example.com/tech-conf.jpg",
    miniDescription: "Exploring cutting-edge web technologies",
    eventDescription: "Annual tech conference featuring industry leaders...",
    eventDetails: "A comprehensive conference covering React, AI, and modern web development practices.",
    topics: ["Technology", "Web Development", "AI"],
    upcoming: true,
    published: false,
  },
];

export default function EventsAddAndList() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    eventTitle: "",
    eventName: "",
    eventType: "Workshop",
    eventDate: "",
    timeframe: "",
    location: "",
    eventImage: "",
    miniDescription: "",
    eventDescription: "",
    eventDetails: "",
    topics: [],
    upcoming: true,
    published: false,
  });
  const [topicsInput, setTopicsInput] = useState("");
  const [errors, setErrors] = useState({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [viewEventOpen, setViewEventOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [text, setText] = useState('');
  
  const { toast } = useToast();

  // TODO: Replace with real API call - GET /api/events
  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      // Simulated fetch - replace with: const response = await fetch('/api/events');
      await new Promise(resolve => setTimeout(resolve, 500));
      setEvents(demoEvents);
    } catch (error) {
      console.error("Failed to fetch events:", error);
      setEvents(demoEvents); // Fallback to demo data
      toast({
        title: "Warning",
        description: "Using demo data. Real API not connected yet.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.eventTitle?.trim()) {
      newErrors.eventTitle = "Event title is required";
    }
    
    if (!formData.eventDate?.trim()) {
      newErrors.eventDate = "Event date is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const newEvent = {
        ...formData,
        id: `evt_${Date.now()}`,
        topics: topicsInput.split(',').map(topic => topic.trim()).filter(Boolean),
        published: false, // Always save as draft initially
      };

      // TODO: Replace with real API call - POST /api/events
      // const response = await fetch('/api/events', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newEvent)
      // });
      
      await new Promise(resolve => setTimeout(resolve, 500));
      setEvents(prev => [newEvent, ...prev]);
      
      // Reset form
      setFormData({
        eventTitle: "",
        eventName: "",
        eventType: "Workshop",
        eventDate: "",
        timeframe: "",
        location: "",
        eventImage: "",
        miniDescription: "",
        eventDescription: "",
        eventDetails: "",
        topics: [],
        upcoming: true,
        published: false,
      });
      setTopicsInput("");
      setErrors({});
      
      toast({
        title: "Event saved as draft",
        description: "Your event has been saved. Use the publish action to make it live.",
      });
    } catch (error) {
      console.error("Failed to create event:", error);
      toast({
        title: "Error",
        description: "Failed to create event. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePublish = async (eventId) => {
    try {
      // TODO: Replace with real API call - PATCH /api/events/:id/publish
      // const response = await fetch(`/api/events/${eventId}/publish`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ published: true })
      // });
      
      setEvents(prev => 
        prev.map(event => 
          event.id === eventId ? { ...event, published: true } : event
        )
      );
      
      toast({
        title: "Event published",
        description: "The event is now live and visible to users.",
      });
    } catch (error) {
      console.error("Failed to publish event:", error);
      toast({
        title: "Error",
        description: "Failed to publish event. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleUnpublish = async (eventId) => {
    try {
      // TODO: Replace with real API call - PATCH /api/events/:id/unpublish
      // const response = await fetch(`/api/events/${eventId}/unpublish`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ published: false })
      // });
      
      setEvents(prev => 
        prev.map(event => 
          event.id === eventId ? { ...event, published: false } : event
        )
      );
      
      toast({
        title: "Event unpublished",
        description: "The event is now a draft and hidden from users.",
      });
    } catch (error) {
      console.error("Failed to unpublish event:", error);
      toast({
        title: "Error",
        description: "Failed to unpublish event. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (eventId) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    
    try {
      // TODO: Replace with real API call - DELETE /api/events/:id
      // await fetch(`/api/events/${eventId}`, { method: 'DELETE' });
      
      setEvents(prev => prev.filter(event => event.id !== eventId));
      toast({
        title: "Success",
        description: "Event deleted successfully!",
      });
    } catch (error) {
      console.error("Failed to delete event:", error);
      toast({
        title: "Error",
        description: "Failed to delete event. Please try again.",
        variant: "destructive",
      });
    }
  };

  const openPreview = () => {
    const previewEvent = {
      ...formData,
      id: "preview",
      topics: topicsInput.split(',').map(topic => topic.trim()).filter(Boolean),
    };
    setSelectedEvent(previewEvent);
    setPreviewOpen(true);
  };

  const openViewEvent = (event) => {
    setSelectedEvent(event);
    setViewEventOpen(true);
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case "Conference": return "bg-admin-accent text-white";
      case "Workshop": return "bg-admin-success text-white";
      case "Webinar": return "bg-admin-warning text-white";
      case "Meetup": return "bg-secondary text-secondary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-8 light">
      {/* Add Event Form */}
      

      {/* Events List */}
      <Card>
        <CardHeader>
          <CardTitle>Events List</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-center py-8 text-muted-foreground">Loading events...</p>
          ) : events.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No events found.</p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Topics</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[70px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{event.eventTitle}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <CalendarIcon className="h-3 w-3" />
                          {format(new Date(event.eventDate), "MMM dd, yyyy")}
                        </div>
                        {event.timeframe && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <ClockIcon className="h-3 w-3" />
                            {event.timeframe}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={getEventTypeColor(event.eventType)}>
                          {event.eventType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {event.location && (
                          <div className="flex items-center gap-1 text-sm">
                            <GlobeIcon className="h-3 w-3" />
                            {event.location}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {event.topics.slice(0, 2).map((topic, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                          {event.topics.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{event.topics.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <Badge variant={event.upcoming ? "default" : "secondary"} className="text-xs">
                            {event.upcoming ? "Upcoming" : "Past"}
                          </Badge>
                          <Badge variant={event.published ? "default" : "outline"} className="text-xs">
                            {event.published ? "Published" : "Draft"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <DotsHorizontalIcon className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-popover border">
                            <DropdownMenuItem onClick={() => openViewEvent(event)}>
                              <EyeOpenIcon className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Pencil2Icon className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {!event.published ? (
                              <DropdownMenuItem onClick={() => handlePublish(event.id)} className="text-green-600 focus:text-green-600">
                                <CheckIcon className="mr-2 h-4 w-4" />
                                Publish
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onClick={() => handleUnpublish(event.id)} className="text-orange-600 focus:text-orange-600">
                                <ArchiveIcon className="mr-2 h-4 w-4" />
                                Unpublish
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem 
                              onClick={() => handleDelete(event.id)}
                              className="text-destructive focus:text-destructive"
                            >
                              <TrashIcon className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
          <Card className="bg-gradient-admin border-admin-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <PlusIcon className="h-5 w-5" />
            Add New Event
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="eventTitle">Event Title *</Label>
                <Input
                  id="eventTitle"
                  value={formData.eventTitle || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, eventTitle: e.target.value }))}
                  className={errors.eventTitle ? "border-destructive" : ""}
                />
                {errors.eventTitle && (
                  <p className="text-sm text-destructive">{errors.eventTitle}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventName">Event Name</Label>
                <Input
                  id="eventName"
                  value={formData.eventName || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, eventName: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventType">Event Type</Label>
                <Select
                  value={formData.eventType || "Workshop"}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, eventType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Conference">Conference</SelectItem>
                    <SelectItem value="Workshop">Workshop</SelectItem>
                    <SelectItem value="Webinar">Webinar</SelectItem>
                    <SelectItem value="Meetup">Meetup</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventDate">Event Date *</Label>
                <Input
                  id="eventDate"
                  type="date"
                  value={formData.eventDate || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, eventDate: e.target.value }))}
                  className={errors.eventDate ? "border-destructive" : ""}
                />
                {errors.eventDate && (
                  <p className="text-sm text-destructive">{errors.eventDate}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeframe">Timeframe</Label>
                <Input
                  id="timeframe"
                  placeholder="e.g., 10:00–13:00"
                  value={formData.timeframe || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, timeframe: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventImage">Event Image URL</Label>
              <Input
                id="eventImage"
                placeholder="https://example.com/image.jpg"
                value={formData.eventImage || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, eventImage: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="miniDescription">Mini Description</Label>
              <Input
                id="miniDescription"
                placeholder="Short teaser..."
                value={formData.miniDescription || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, miniDescription: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDescription">Event Description</Label>
              <Editor value={text} onTextChange={(e) => setText(e.htmlValue)} style={{ height: '320px' }} />

              {/* <Textarea
                id="eventDescription"
                placeholder="Short summary..."
                value={formData.eventDescription || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, eventDescription: e.target.value }))}
                rows={3}
              /> */}
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDetails">Event Details</Label>
              <Textarea
                id="eventDetails"
                placeholder="Full detailed description..."
                value={formData.eventDetails || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, eventDetails: e.target.value }))}
                rows={5}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="topics">Topics (comma-separated)</Label>
              <Input
                id="topics"
                placeholder="e.g., Technology, Education, Community"
                value={topicsInput}
                onChange={(e) => setTopicsInput(e.target.value)}
              />
            </div>

            <div className="flex gap-6">
              <div className="flex items-center space-x-2">
                <Switch
                  id="upcoming"
                  checked={formData.upcoming || false}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, upcoming: checked }))}
                />
                <Label htmlFor="upcoming">Upcoming</Label>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={openPreview}>
                <EyeOpenIcon className="mr-2 h-4 w-4" />
                Preview
              </Button>
              <Button type="submit" disabled={isLoading} className="bg-gradient-primary">
                {isLoading ? "Saving..." : "Save as Draft"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Event Preview</DialogTitle>
            <DialogDescription>
              Preview how your event will appear
            </DialogDescription>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">{selectedEvent.eventTitle}</h3>
                {selectedEvent.eventName && (
                  <p className="text-muted-foreground">{selectedEvent.eventName}</p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Type:</strong> {selectedEvent.eventType}
                </div>
                <div>
                  <strong>Date:</strong> {selectedEvent.eventDate}
                </div>
                {selectedEvent.timeframe && (
                  <div>
                    <strong>Time:</strong> {selectedEvent.timeframe}
                  </div>
                )}
                {selectedEvent.location && (
                  <div>
                    <strong>Location:</strong> {selectedEvent.location}
                  </div>
                )}
              </div>

              {selectedEvent.miniDescription && (
                <div>
                  <strong>Summary:</strong>
                  <p className="mt-1">{selectedEvent.miniDescription}</p>
                </div>
              )}

              {selectedEvent.eventDescription && (
                <div>
                  <strong>Description:</strong>
                  <p className="mt-1">{selectedEvent.eventDescription}</p>
                </div>
              )}

              {selectedEvent.eventDetails && (
                <div>
                  <strong>Details:</strong>
                  <p className="mt-1 whitespace-pre-wrap">{selectedEvent.eventDetails}</p>
                </div>
              )}

              {selectedEvent.topics.length > 0 && (
                <div>
                  <strong>Topics:</strong>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedEvent.topics.map((topic, index) => (
                      <Badge key={index} variant="outline">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Badge variant={selectedEvent.upcoming ? "default" : "secondary"}>
                  {selectedEvent.upcoming ? "Upcoming" : "Past"}
                </Badge>
                <Badge variant={selectedEvent.published ? "default" : "outline"}>
                  {selectedEvent.published ? "Published" : "Draft"}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Event Dialog */}
      <Dialog open={viewEventOpen} onOpenChange={setViewEventOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Event Details</DialogTitle>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">{selectedEvent.eventTitle}</h3>
                {selectedEvent.eventName && (
                  <p className="text-muted-foreground">{selectedEvent.eventName}</p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Type:</strong> {selectedEvent.eventType}
                </div>
                <div>
                  <strong>Date:</strong> {format(new Date(selectedEvent.eventDate), "PPP")}
                </div>
                {selectedEvent.timeframe && (
                  <div>
                    <strong>Time:</strong> {selectedEvent.timeframe}
                  </div>
                )}
                {selectedEvent.location && (
                  <div>
                    <strong>Location:</strong> {selectedEvent.location}
                  </div>
                )}
              </div>

              {selectedEvent.eventImage && (
                <div>
                  <strong>Image URL:</strong>
                  <p className="text-sm text-muted-foreground break-all">{selectedEvent.eventImage}</p>
                </div>
              )}

              {selectedEvent.miniDescription && (
                <div>
                  <strong>Mini Description:</strong>
                  <p className="mt-1">{selectedEvent.miniDescription}</p>
                </div>
              )}

              {selectedEvent.eventDescription && (
                <div>
                  <strong>Event Description:</strong>
                  <p className="mt-1">{selectedEvent.eventDescription}</p>
                </div>
              )}

              {selectedEvent.eventDetails && (
                <div>
                  <strong>Event Details:</strong>
                  <p className="mt-1 whitespace-pre-wrap">{selectedEvent.eventDetails}</p>
                </div>
              )}

              {selectedEvent.topics.length > 0 && (
                <div>
                  <strong>Topics:</strong>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedEvent.topics.map((topic, index) => (
                      <Badge key={index} variant="outline">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Badge variant={selectedEvent.upcoming ? "default" : "secondary"}>
                  {selectedEvent.upcoming ? "Upcoming" : "Past"}
                </Badge>
                <Badge variant={selectedEvent.published ? "default" : "outline"}>
                  {selectedEvent.published ? "Published" : "Draft"}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}