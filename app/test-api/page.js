"use client";

import { useState } from "react";

export default function TestApiPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testEventApi = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/events/13/");
      const data = await response.json();
      setResult({ success: true, data });
    } catch (error) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const testBackendApi = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/test-backend");
      const data = await response.json();
      setResult({ success: true, data });
    } catch (error) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">API Test Page</h1>

      <div className="space-y-4">
        <button
          onClick={testEventApi}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Event API (ID: 13)"}
        </button>

        <button
          onClick={testBackendApi}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50 ml-4"
        >
          {loading ? "Testing..." : "Test Backend Connection"}
        </button>
      </div>

      {result && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Result:</h2>
          <pre className="bg-gray-100 p-4 rounded overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

