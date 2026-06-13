"use client";

import { HelpCircle } from "lucide-react";

export default function ApiDocs() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-accentPurple/10 text-accentPurple rounded-xl border border-accentPurple/25">
          <HelpCircle size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">API Documentation</h2>
          <p className="text-sm text-gray-400">Resell SMM Panel Pro services on your own panel automatically</p>
        </div>
      </div>

      {/* Docs Info */}
      <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel space-y-4">
        <h3 className="text-xl font-bold">General Information</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          Our API is fully compatible with Perfect Panel standard format. Use your custom API secret token which you can obtain from account settings. All queries must be POST requests to:
        </p>
        <div className="p-3 bg-darkBg/60 border border-[rgba(153,135,252,0.1)] rounded-lg font-mono text-sm text-accentPurple font-bold">
          http://localhost:8000/api/orders/
        </div>
      </div>

      {/* API Endpoint Details */}
      <div className="space-y-6">
        {/* Place Order */}
        <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel space-y-4">
          <h4 className="text-lg font-bold">1. Place Order (Add Action)</h4>
          <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/25 px-2 py-0.5 rounded font-bold uppercase">POST</span>
          
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Parameters JSON Payload</span>
            <pre className="p-3 bg-darkBg/60 border border-[rgba(153,135,252,0.1)] rounded-lg font-mono text-xs text-gray-300">
{`{
  "service_id": 1,
  "link": "https://www.facebook.com/post/...",
  "quantity": 100
}`}
            </pre>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Example Curl Request</span>
            <pre className="p-3 bg-darkBg/60 border border-[rgba(153,135,252,0.1)] rounded-lg font-mono text-xs text-accentBlue overflow-x-auto">
{`curl -X POST http://localhost:8000/api/orders/ \\
  -H "Authorization: Bearer YOUR_SECRET_JWT" \\
  -H "Content-Type: application/json" \\
  -d '{"service_id": 1, "link": "https://example.com", "quantity": 100}'`}
            </pre>
          </div>
        </div>

        {/* View Services */}
        <div className="p-6 bg-darkCard border border-[rgba(153,135,252,0.15)] rounded-2xl glass-panel space-y-4">
          <h4 className="text-lg font-bold">2. Retrieve Services List</h4>
          <span className="text-xs bg-accentBlue/10 text-accentBlue border border-accentBlue/25 px-2 py-0.5 rounded font-bold uppercase">GET</span>
          
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Example Request URL</span>
            <pre className="p-3 bg-darkBg/60 border border-[rgba(153,135,252,0.1)] rounded-lg font-mono text-xs text-gray-300">
http://localhost:8000/api/services
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
