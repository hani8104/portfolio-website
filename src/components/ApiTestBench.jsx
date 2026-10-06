import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Play,
  CheckCircle2,
  Cpu,
  Send,
  Sparkles,
  Activity,
  ShieldCheck,
  Layers,
  Copy,
  Check,
  RefreshCw
} from 'lucide-react';
import { SiFlutter, SiMongodb, SiNodedotjs } from 'react-icons/si';
import TiltCard from './3d/TiltCard';
import { sounds } from '../utils/SoundManager';

const ENDPOINTS = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/v1/system/health',
    title: 'Cluster Health Check',
    stack: 'Node.js & Express',
    icon: SiNodedotjs,
    color: 'text-rose-500',
    description: 'Polls production multi-stack health, DB replication lag, and worker queue heartbeat.',
    mockResponse: {
      status: 'HEALTHY',
      code: 200,
      timestamp: new Date().toISOString(),
      cluster: {
        api_gateway: 'Node.js + Express',
        realtime_engine: 'Node.js 20 LTS + Socket.io',
        database: 'MongoDB Atlas Replica Set (PRIMARY)',
        cache: 'Redis 7.2 In-Memory Cluster',
      },
      metrics: {
        latency: '11.4ms',
        uptime: '99.98%',
        cpu_load: '14.2%',
        memory_usage: '38.6 MB / 512 MB',
      },
    },
  },
  {
    id: 'auth',
    method: 'POST',
    path: '/api/v1/auth/jwt-token',
    title: 'JWT Auth & RBAC Security',
    stack: 'Node.js & JWT',
    icon: SiNodedotjs,
    color: 'text-emerald-400',
    description: 'Generates secure signed cryptographic token with role-based access control.',
    mockResponse: {
      token_type: 'Bearer',
      expires_in: 86400,
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.hani.pathak.secured.token',
      user: {
        id: 'usr_8104_hani',
        name: 'Hani Pathak',
        role: 'SUPER_ADMIN_ARCHITECT',
        permissions: ['read:all', 'write:production', 'deploy:cluster', 'manage:billing'],
      },
      security: {
        encryption: 'HMAC-SHA256',
        ip_whitelisted: true,
      },
    },
  },
  {
    id: 'flutter',
    method: 'GET',
    path: '/api/v1/flutter/benchmark',
    title: '120 FPS Mobile Engine',
    stack: 'Flutter & Dart',
    icon: SiFlutter,
    color: 'text-cyan-400',
    description: 'Real-time performance metrics for cross-platform iOS & Android rasterization.',
    mockResponse: {
      framework: 'Flutter 3.24 (Dart 3.5)',
      rendering_engine: 'Impeller GPU Pipeline',
      target_devices: ['Apple iPhone 15 Pro (120Hz ProMotion)', 'Samsung Galaxy S24 Ultra (120Hz)'],
      frame_budget: {
        target: '8.33ms (120 FPS)',
        current_average: '6.12ms',
        jank_rate: '0.01%',
      },
      state_management: 'BLoC / Provider Event-Driven Architecture',
      memory_heap: '42.1 MB Native footprint',
    },
  },
  {
    id: 'mongo',
    method: 'GET',
    path: '/api/v1/analytics/aggregations',
    title: 'MongoDB Analytics Pipeline',
    stack: 'MongoDB Atlas',
    icon: SiMongodb,
    color: 'text-green-400',
    description: 'High-throughput aggregation pipeline executing real-time group-by and facet operations.',
    mockResponse: {
      pipeline_stage_count: 5,
      documents_scanned: 142500,
      execution_time_ms: 18.2,
      result: [
        { category: 'Quick Commerce (Grocify)', total_orders: 8420, gross_revenue: '$142,500.00' },
        { category: 'Medical ERP (RK Care)', active_patients: 1250, appointments_booked: 4920 },
      ],
      index_utilized: 'category_1_created_at_-1 (COVERED_QUERY)',
    },
  },
];

const ApiTestBench = () => {
  const [activeEndpoint, setActiveEndpoint] = useState(ENDPOINTS[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const [responseLog, setResponseLog] = useState(ENDPOINTS[0].mockResponse);
  const [statusCode, setStatusCode] = useState(200);
  const [latency, setLatency] = useState('11.4ms');
  const [copied, setCopied] = useState(false);

  const selected = ENDPOINTS.find((e) => e.id === activeEndpoint) || ENDPOINTS[0];

  const handleSendRequest = () => {
    sounds.play('activate');
    setIsLoading(true);
    const mockLatency = (Math.random() * 8 + 8).toFixed(1) + 'ms';

    setTimeout(() => {
      setIsLoading(false);
      setLatency(mockLatency);
      setStatusCode(200);
      setResponseLog(selected.mockResponse);
    }, 450);
  };

  const handleCopyJson = () => {
    sounds.play('click');
    navigator.clipboard.writeText(JSON.stringify(responseLog, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="testbench" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
            <Sparkles size={12} className="text-cyan-400" />
            <span>INTERACTIVE DEMO</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
            Explore an <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-rose-400">API response</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl font-light">
            Choose an example to see how a JSON response is structured. This demo uses sample data; timings and results are simulated.
          </p>
        </div>

        {/* Sandbox Console Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Endpoint Navigation (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-2 px-2">
              AVAILABLE ENDPOINTS
            </h4>

            {ENDPOINTS.map((item) => {
              const isActive = activeEndpoint === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveEndpoint(item.id);
                    setResponseLog(item.mockResponse);
                    sounds.play('click');
                  }}
                  onMouseEnter={() => sounds.play('hover')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-950 border-cyan-400/60 shadow-[0_0_25px_rgba(6,182,212,0.25)]'
                      : 'bg-black/60 border-white/10 hover:border-white/20 hover:bg-neutral-950/60'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0 ${item.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        item.method === 'GET' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {item.method}
                      </span>
                      <span className="text-xs font-mono font-bold text-white truncate">{item.title}</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 truncate mt-1">{item.path}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Execution Deck & Live JSON Terminal (8 cols) */}
          <div className="lg:col-span-8">
            <TiltCard maxTilt={5} glare={true} neonBorder={true} className="w-full h-full">
              <div className="p-6 sm:p-8 flex flex-col justify-between h-full space-y-6">

                {/* Request Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-3 bg-neutral-950 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-3 overflow-x-auto">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      selected.method === 'GET' ? 'bg-cyan-500 text-black' : 'bg-emerald-400 text-black'
                    }`}>
                      {selected.method}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-cyan-300 font-bold truncate">
                      {selected.path}
                    </span>
                  </div>

                  {/* Send Request Action */}
                  <button
                    onClick={handleSendRequest}
                    disabled={isLoading}
                    onMouseEnter={() => sounds.play('hover')}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        <span>Loading example...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Run example</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Telemetry Status Strip */}
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <CheckCircle2 size={14} />
                      STATUS: {statusCode} OK
                    </span>
                    <span>SIMULATED: <strong className="text-cyan-300">{latency}</strong></span>
                    <span className="hidden sm:inline">STACK: <strong className="text-indigo-300">{selected.stack}</strong></span>
                  </div>

                  <button
                    onClick={handleCopyJson}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied JSON' : 'Copy Response'}</span>
                  </button>
                </div>

                {/* Formatted JSON Output Display */}
                <div className="relative rounded-2xl bg-black border border-white/10 p-5 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto max-h-80 select-text">
                  <pre className="leading-relaxed">
                    {JSON.stringify(responseLog, null, 2)}
                  </pre>
                </div>

                {/* Description Footer */}
                <p className="text-xs font-mono text-slate-400 leading-relaxed">
                  <span className="text-cyan-300 font-bold">About this example:</span> {selected.description}
                </p>

              </div>
            </TiltCard>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ApiTestBench;
