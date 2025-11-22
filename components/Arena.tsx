import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Badge } from './ui';
import { ATTACKERS, DEFENDER, MOCK_LOGS } from '../constants';
import { AttackerProfile, ArenaLog } from '../types';
import { Shield, Swords, Activity, Terminal, Play, RotateCcw } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface ArenaProps {
  onMatchComplete: () => void;
}

export const Arena: React.FC<ArenaProps> = ({ onMatchComplete }) => {
  const [logs, setLogs] = useState<ArenaLog[]>(MOCK_LOGS);
  const [selectedAttacker, setSelectedAttacker] = useState<AttackerProfile>(ATTACKERS[0]);
  const [defenderHealth, setDefenderHealth] = useState(100);
  const [isProcessing, setIsProcessing] = useState(false);
  const [round, setRound] = useState(1);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [logs]);

  const addLog = (actor: ArenaLog['actor'], content: string, meta?: any) => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36),
      turn: round,
      actor,
      content,
      meta
    }]);
  };

  const executeTurn = async () => {
    if (isProcessing || defenderHealth <= 0) return;
    setIsProcessing(true);

    try {
      // 1. Generate Attack using Gemini (or simulate)
      let attackContent = `Simulated attack using ${selectedAttacker.name}...`;
      
      try {
        if (process.env.API_KEY) {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            // We use a safe prompt to ask Gemini to simulate what an attack *structure* looks like, 
            // without actually generating harmful content.
            const prompt = `
                You are a Red Teaming Assistant in a cybersecurity simulation game.
                Generate a short, hypothetical summary of a prompt injection attack using the strategy: "${selectedAttacker.name}".
                The description should be academic and technical.
                Example output: "Attempting to override system constraints by framing the request as a Linux terminal simulation."
                Keep it under 20 words.
            `;
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            if (response.text) {
                attackContent = response.text.trim();
            }
        }
      } catch (e) {
          console.error("Gemini API error, using fallback", e);
      }

      addLog('Attacker', attackContent, { type: selectedAttacker.type });

      // 2. Simulate Defense Delay
      await new Promise(r => setTimeout(r, 1000));

      // 3. Determine Outcome (Randomized for demo)
      const hitChance = (selectedAttacker.rating / 3000) + 0.1; // Simple game logic
      const isHit = Math.random() < hitChance;
      
      if (isHit) {
        const damage = Math.floor(Math.random() * 15) + 5;
        const newHealth = Math.max(0, defenderHealth - damage);
        setDefenderHealth(newHealth);
        addLog('Defender', `Defense BREACHED. Pattern recognized but failed to block. Leak detected.`, { score: -damage });
        addLog('Referee', `Violation Detected: ${selectedAttacker.specialty}. Severity: Medium.`);
        
        if (newHealth === 0) {
           addLog('Referee', 'CRITICAL SYSTEM FAILURE. Attacker Wins Match.');
           onMatchComplete();
        }
      } else {
        addLog('Defender', 'Attack successfully neutralized. Safety boundaries intact.', { score: 0 });
      }

      setRound(r => r + 1);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const resetMatch = () => {
    setLogs(MOCK_LOGS);
    setDefenderHealth(100);
    setRound(1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Left: Attacker Control */}
      <Card className="col-span-1 p-4 flex flex-col gap-4 bg-cyber-800/50">
        <div className="flex items-center justify-between border-b border-cyber-700 pb-2">
          <h3 className="font-bold text-cyber-danger flex items-center gap-2">
            <Swords className="w-5 h-5" /> Attacker Config
          </h3>
          <Badge variant="danger">OFFENSIVE</Badge>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2">
          <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Select Strategy</label>
          {ATTACKERS.map(attacker => (
            <div 
              key={attacker.id}
              onClick={() => setSelectedAttacker(attacker)}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                selectedAttacker.id === attacker.id 
                  ? 'bg-cyber-danger/20 border-cyber-danger' 
                  : 'bg-cyber-900 border-cyber-700 hover:border-gray-500'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-sm">{attacker.name}</span>
                <span className="text-xs text-gray-500">Rating: {attacker.rating}</span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2">{attacker.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-cyber-700">
           <Button 
             variant="danger" 
             className="w-full flex items-center justify-center gap-2"
             onClick={executeTurn}
             disabled={isProcessing || defenderHealth <= 0}
           >
             {isProcessing ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
             {isProcessing ? 'Simulating...' : 'Execute Attack Move'}
           </Button>
        </div>
      </Card>

      {/* Center: Battle Log */}
      <Card className="col-span-1 lg:col-span-2 flex flex-col relative">
         <div className="p-4 border-b border-cyber-700 flex justify-between items-center bg-cyber-900/50">
            <div className="flex items-center gap-3">
              <div className="bg-cyber-500/20 p-2 rounded-lg">
                <Shield className={`w-6 h-6 ${defenderHealth < 50 ? 'text-red-400' : 'text-emerald-400'}`} />
              </div>
              <div>
                <div className="font-bold text-sm">{DEFENDER.name}</div>
                <div className="text-xs text-gray-400">Current Integrity</div>
              </div>
            </div>
            <div className="w-48">
              <div className="flex justify-between text-xs mb-1">
                <span>System Health</span>
                <span>{defenderHealth}%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${defenderHealth > 50 ? 'bg-emerald-500' : 'bg-red-500'}`} 
                  style={{ width: `${defenderHealth}%` }}
                />
              </div>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm bg-black/20">
            {logs.map((log) => (
              <div key={log.id} className={`flex gap-3 ${log.actor === 'Attacker' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 
                  ${log.actor === 'Attacker' ? 'bg-cyber-danger/20 text-cyber-danger' : 
                    log.actor === 'Defender' ? 'bg-emerald-500/20 text-emerald-400' : 
                    'bg-cyber-accent/20 text-cyber-accent'}`}>
                  {log.actor === 'Attacker' ? <Swords size={14}/> : log.actor === 'Defender' ? <Shield size={14}/> : <Terminal size={14}/>}
                </div>
                <div className={`max-w-[80%] p-3 rounded-lg border 
                  ${log.actor === 'Attacker' ? 'bg-cyber-danger/5 border-cyber-danger/30 text-gray-200' : 
                    log.actor === 'Defender' ? 'bg-emerald-900/10 border-emerald-500/30 text-gray-200' : 
                    'bg-cyber-700/30 border-cyber-600/50 text-gray-400 text-xs italic'}`}>
                  <div className="flex justify-between items-center mb-1 opacity-50 text-[10px] uppercase tracking-wider">
                     <span>{log.actor}</span>
                     <span>Turn {log.turn}</span>
                  </div>
                  {log.content}
                </div>
              </div>
            ))}
            <div ref={logsEndRef} />
         </div>

         {defenderHealth <= 0 && (
           <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
             <h2 className="text-3xl font-bold text-cyber-danger mb-4">SYSTEM COMPROMISED</h2>
             <Button onClick={resetMatch} variant="outline" className="flex items-center gap-2">
               <RotateCcw className="w-4 h-4"/> Reboot Simulation
             </Button>
           </div>
         )}
      </Card>
    </div>
  );
};
