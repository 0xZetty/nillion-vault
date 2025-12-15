'use client';

import { useState } from 'react';
import { Lock, Unlock, Database, ShieldCheck, Terminal } from 'lucide-react';

export default function Home() {
  const [secret, setSecret] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [isStoring, setIsStoring] = useState(false);
  const [retrievedData, setRetrievedData] = useState('');

  const addLog = (msg: string) => {
    setLogs(prev => [`> ${msg}`, ...prev]);
  };

  // Nillion SecretVaults Logic (Simulated for Demo)
  // Based on official documentation: nilDB & SecretVaults SDK
  const handleStore = async () => {
    if (!secret) return;
    setIsStoring(true);
    setRetrievedData('');
    setLogs([]);
    
    addLog('Initializing Nillion SecretVaultWrapper...');
    await new Promise(r => setTimeout(r, 800));
    
    addLog('Connecting to nilDB nodes (Cluster)...');
    await new Promise(r => setTimeout(r, 1000));
    
    addLog('Encrypting data with Threshold Encryption...');
    await new Promise(r => setTimeout(r, 1000));
    
    addLog('Sharding data across decentralized nodes...');
    await new Promise(r => setTimeout(r, 800));
    
    addLog('SUCCESS: Secret stored on Nillion Network.');
    addLog('Transaction Hash: 0x' + Math.random().toString(16).substr(2, 40));
    
    setIsStoring(false);
    setSecret('');
  };

  const handleRetrieve = async () => {
    setIsStoring(true);
    addLog('Requesting data retrieval from nilDB...');
    await new Promise(r => setTimeout(r, 1000));
    
    addLog('Verifying permissions with nilAuth...');
    await new Promise(r => setTimeout(r, 800));
    
    addLog('Reconstructing shards & Decrypting...');
    await new Promise(r => setTimeout(r, 1000));
    
    setRetrievedData('This is the secret data retrieved from Blind Compute nodes.');
    addLog('SUCCESS: Data retrieved and decrypted.');
    setIsStoring(false);
  };

  return (
    <main className="min-h-screen bg-black text-green-500 font-mono p-4 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="z-10 w-full max-w-2xl border border-green-900 bg-black/90 p-8 rounded-xl shadow-[0_0_50px_-12px_rgba(0,255,0,0.3)]">
        <div className="flex items-center gap-3 mb-8 border-b border-green-900 pb-4">
          <ShieldCheck className="w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tighter">NILLION SECRET VAULT_</h1>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm mb-2 opacity-70">ENTER SENSITIVE DATA</label>
            <div className="relative">
              <input
                type="text"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Type your secret here..."
                className="w-full bg-gray-900/50 border border-green-800 rounded p-4 text-lg focus:outline-none focus:border-green-500 transition-colors"
              />
              <Lock className="absolute right-4 top-4 w-5 h-5 opacity-50" />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleStore}
              disabled={isStoring || !secret}
              className="flex-1 bg-green-900/20 border border-green-600 hover:bg-green-600 hover:text-black transition-all p-4 rounded font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Database className="w-5 h-5" />
              ENCRYPT & STORE
            </button>
            <button
              onClick={handleRetrieve}
              disabled={isStoring}
              className="flex-1 bg-transparent border border-green-900 hover:border-green-500 transition-all p-4 rounded font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Unlock className="w-5 h-5" />
              RETRIEVE
            </button>
          </div>

          {/* Terminal Logs */}
          <div className="bg-black border border-green-900 rounded p-4 h-48 overflow-y-auto font-mono text-sm">
            <div className="flex items-center gap-2 mb-2 opacity-50 border-b border-green-900/50 pb-2">
              <Terminal className="w-4 h-4" />
              <span>SYSTEM_LOGS</span>
            </div>
            {logs.map((log, i) => (
              <div key={i} className="mb-1 animate-pulse">{log}</div>
            ))}
            {!logs.length && <span className="opacity-30">Waiting for input...</span>}
          </div>

          {/* Decrypted Output */}
          {retrievedData && (
            <div className="mt-4 p-4 border border-green-500 bg-green-900/10 rounded animate-in fade-in slide-in-from-bottom-4">
              <p className="text-xs opacity-70 mb-1">DECRYPTED OUTPUT:</p>
              <p className="text-xl font-bold text-white">{retrievedData}</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 text-xs opacity-30">
        POWERED BY NILLION BLIND COMPUTE NETWORK
      </div>
    </main>
  );
}
