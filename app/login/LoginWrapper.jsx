"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Mail, Lock, Zap } from "lucide-react";
import { authService } from "@/services/auth";
import "./App.css";
import "./index.css";

export default function LoginWrapper() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      console.log("Login form submitted with:", formData);

      // For testing - let's try a simple mock login first
      if (formData.email === "test@test.com" && formData.password === "test") {
        console.log("Mock login successful");
        // Simulate saving token
        if (typeof window !== "undefined") {
          localStorage.setItem("access_token", "mock-token-123");
          console.log("Mock token saved to localStorage");
        }
        const next = searchParams.get("next") || "/admin";
        console.log("Redirecting to:", next);
        router.push(next);
        return;
      }

      // Real login attempt
      await authService.login(formData);
      console.log("Login successful, redirecting...");
      const next = searchParams.get("next") || "/admin";
      console.log("Redirecting to:", next);
      router.push(next);
    } catch (error) {
      console.error("Login failed:", error);
      setError(error.message || "Unable to sign in. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="light min-h-screen w-full bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl flex flex-col items-center">
        {/* Brand header (logo + title + subtitle) */}
        <div className="mb-8 text-center">
          {/* <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-blue-600/90 flex items-center justify-center shadow-sm">
            <Zap className="h-6 w-6 text-white" />
          </div> */}
          <img src="/img/logo-2.png" />

          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            NAMA Dashboard
          </h1>
          <p className="text-sm text-gray-500">Content Management System</p>
        </div>

        {/* Sign-in card */}
        <Card className="w-full max-w-md rounded-2xl shadow-sm border border-gray-100">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">
              Sign In
            </CardTitle>
            <CardDescription>
              Enter your credentials to access the admin panel
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-5">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative group">
                  <Mail
                    className={[
                      "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400",
                      "transition-opacity duration-150",
                      "group-focus-within:opacity-0", // hide while focused
                      formData.email ? "opacity-0" : "opacity-100", // hide if has value
                    ].join(" ")}
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10 h-11 rounded-lg"
                    placeholder=" " // enables :placeholder-shown if you ever want to use it
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative group">
                  <Lock
                    className={[
                      "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400",
                      "transition-opacity duration-150",
                      "group-focus-within:opacity-0",
                      formData.password ? "opacity-0" : "opacity-100",
                    ].join(" ")}
                  />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 h-11 rounded-lg"
                    placeholder=" "
                    required
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
              <Button
                type="submit"
                className="w-full h-11 rounded-lg text-base bg-[hsl(231_62%_34%)] hover:bg-[hsl(231_62%_29%)] text-white"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>

              {/* Test button for debugging */}
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  console.log("Testing localStorage...");
                  localStorage.setItem(
                    "access_token",
                    "test-token-" + Date.now()
                  );
                  console.log(
                    "Test token saved:",
                    localStorage.getItem("access_token")
                  );
                  router.push("/admin");
                }}
                className="w-full h-11 rounded-lg text-base"
              >
                Test Login (Mock)
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
