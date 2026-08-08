import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  type?: 'text' | 'tool' | 'alert' | 'options';
  options?: { label: string; action: string }[];
}

// Bot state for avatar animation
type BotMood = 'idle' | 'thinking' | 'speaking' | 'alert';

export const CyberBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [botMood, setBotMood] = useState<BotMood>('idle');
  const [hasUnread, setHasUnread] = useState(true);
  const [apiKey, setApiKey] = useState<string>(() => {
    return (import.meta as any).env?.VITE_GEMINI_API_KEY || (import.meta as any).env?.GEMINI_API_KEY || '';
  });
  const [showConfig, setShowConfig] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize initial message
  useEffect(() => {
    const initialGreeting: Message = {
      id: 'init-1',
      sender: 'bot',
      text: '🤖 **SISTEMA CYBER-BOT SOC ONLINE**\n\n¡Hola! Soy **CYBER-BOT v2.4**, el asistente virtual de inteligencia defensiva de **Denny Sánchez** (Analista SOC).\n\n¿En qué te puedo colaborar hoy?',
      timestamp: getCurrentTime(),
      options: [
        { label: '👤 ¿Quién es Denny?', action: 'Quien es Denny' },
        { label: '🎓 Certificaciones & Habilidades', action: 'Certificaciones y Habilidades' },
        { label: '💼 Experiencia SOC', action: 'Experiencia laboral' },
        { label: '🔍 Analizar IP / IOC', action: 'Analizar IP 192.168.1.105' },
        { label: '🛡️ Guía de Incidentes', action: 'Ver Playbook de respuesta' },
        { label: '📞 Información de Contacto', action: 'Como contactar a Denny' }
      ]
    };
    setMessages([initialGreeting]);
  }, []);

  // Auto-scroll on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  function getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Local knowledge response fallback
  const getLocalKnowledgeResponse = (prompt: string): string => {
    const lower = prompt.toLowerCase();

    if (lower.includes('quien es') || lower.includes('quién es') || lower.includes('denny') || lower.includes('perfil') || lower.includes('sobre')) {
      return `🛡️ **Perfil de Denny Sánchez**:\n\n**Denny Sánchez** es un **Especialista y Analista de Seguridad SOC** en República Dominicana con más de 3 años de experiencia en la defensa de infraestructuras críticas, monitoreo de redes y respuesta ante incidentes.\n\n- **Especialidad:** Detección de amenazas en tiempo real, análisis de logs SIEM (Splunk/Sentinel) y seguridad defensiva.\n- **Contacto:** dennyanalisis@gmail.com | 829-978-2579\n- **Estado:** Activo y listo para nuevos retos en Ciberseguridad.`;
    }

    if (lower.includes('certifica') || lower.includes('curso') || lower.includes('comptia') || lower.includes('credencial')) {
      return `🎓 **Certificaciones y Credenciales de Denny**:\n\n- 🛡️ **Analista de Seguridad SOC** (LetsDefend)\n- 🔬 **Analista de Malware** (LetsDefend)\n- 🔒 **CompTIA Security+**\n- 🎯 **CompTIA CySA+** (Cybersecurity Analyst)\n- ⚡ **Hacking Ético (Introducción)**\n- 🌐 **Fundamentos de Ciberseguridad** (Cisco Networking Academy)\n- 🔌 **Básico en Redes** (Cisco Academy)`;
    }

    if (lower.includes('habilidad') || lower.includes('skill') || lower.includes('herramienta') || lower.includes('stack')) {
      return `⚡ **Stack Técnico & Habilidades SOC**:\n\n- 📊 **SIEM & Logs:** Splunk, Microsoft Sentinel, Análisis de Eventos (95% dominado)\n- 🔍 **Forense & Redes:** Wireshark, Nmap, TCP/IP, Segmentación de Red (90%)\n- 🛡️ **Defensa & EDR:** CrowdStrike, Antivirus Centralizado, Hardening (88%)\n- 🐍 **Automatización:** Python, Bash Scripts\n- 🐧 **Sistemas:** Kali Linux, Windows Server Hardening, Linux System Administration`;
    }

    if (lower.includes('experiencia') || lower.includes('trabajo') || lower.includes('trayectoria') || lower.includes('proyectos')) {
      return `💼 **Experiencia Profesional de Denny**:\n\n1. **Asistente de Soporte Técnico / Redes** (Centro de Formación Tecnológica 2024-2025)\n   - Configuración de firewalls y segmentación de redes críticas.\n   - Monitoreo proactivo de tráfico anómalo.\n\n2. **Auditoría de Redes Simulada** (Proyecto Académico 2024)\n   - Escaneo integral con Nmap y documentación CVSS.\n   - Hardening de servidores Windows y Linux.\n\n3. **Prácticas de Seguridad Informática** (Simulación Corporativa 2023)\n   - Análisis diario de logs SIEM para detección de intrusos y despliegue de EDR.`;
    }

    if (lower.includes('contacto') || lower.includes('email') || lower.includes('telefono') || lower.includes('teléfono') || lower.includes('linkedin') || lower.includes('contrat')) {
      return `📞 **Información de Contacto Directo**:\n\n- ✉️ **Correo:** dennyanalisis@gmail.com\n- 📱 **Teléfono:** 829-978-2579\n- 📍 **Ubicación:** República Dominicana\n- 💼 **LinkedIn:** [Perfil de LinkedIn](https://www.linkedin.com/in/denny-sanchez-6910b537b/)\n\n¡Puedes agendar una entrevista o escribirle directamente por WhatsApp desde el botón flotante verde!`;
    }

    if (lower.includes('analizar ip') || lower.includes('scan') || lower.includes('ip') || lower.includes('192.168.') || lower.includes('10.0.')) {
      setBotMood('alert');
      setTimeout(() => setBotMood('idle'), 4000);
      return `🔍 **INSPECCIÓN SOC - SIMULACIÓN DE IOC**\n\n\`\`\`text\n[+] Objetivo: Target IP Inspection\n[+] Verificando en Threat Intelligence Feeds...\n[!] Resultado: IP Interna de Red / Rango Seguro (RFC 1918)\n[!] Puertos Detectados: 80 (HTTP), 443 (HTTPS), 22 (SSH)\n[✓] Estado: SIN AMENAZAS ACTIVAS (Threat Index: 0.0/10)\n\`\`\`\n\nPara análisis defensivo real o auditoría de red en tu empresa, contacta a Denny Sánchez.`;
    }

    if (lower.includes('playbook') || lower.includes('incidente') || lower.includes('phishing') || lower.includes('ransomware') || lower.includes('respuesta')) {
      return `🛡️ **SOC PLAYBOOK - Respuesta Estándar ante Incidentes**:\n\n1. **Fase 1 - Identificación:** Análisis de logs SIEM, alertas EDR y triaje de gravedad (CVSS).\n2. **Fase 2 - Contención:** Aislamiento del host de la red VLAN, revocación de tokens de sesión.\n3. **Fase 3 - Erradicación:** Eliminación de artefactos/malware, parcheo de vulnerabilidades exploited.\n4. **Fase 4 - Recuperación:** Restauración limpia desde backups seguros y monitoreo reforzado.`;
    }

    // Generic friendly SOC fallback response
    return `🤖 **CYBER-BOT SOC:**\n\nHe procesado tu consulta. Como asistente SOC de Denny Sánchez, puedo informarte sobre sus **certificaciones**, **habilidades en SIEM y redes**, **experiencia laboral**, o **métodos de contacto**.\n\nTambién puedes usar comandos interactivos como *analizar IP* o *ver playbook*. ¿Deseas saber más sobre su experiencia como Analista SOC?`;
  };

  // Process sending message
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: getCurrentTime()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputValue('');
    setIsLoading(true);
    setBotMood('thinking');

    try {
      let botResponseText = '';

      // If user configured a valid Gemini API key or environment key is present and not placeholder
      if (apiKey && apiKey !== 'PLACEHOLDER_API_KEY' && apiKey.trim().length > 10) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Eres CYBER-BOT, un robot asistente de ciberseguridad futurista para el portafolio de Denny Sánchez (Analista de Seguridad SOC en República Dominicana con experiencia en SIEM, Splunk, Wireshark, Sentinel, CompTIA Security+, CySA+, LetsDefend SOC/Malware Analyst). Responde con estilo conciso, profesional y con toque técnico de ciberseguridad SOC. Usa formato Markdown con viñetas y emojis. Usuario pregunta: "${textToSend}"`
          });
          botResponseText = response.text || getLocalKnowledgeResponse(textToSend);
        } catch (apiErr) {
          console.warn('Gemini API Error, fallback to local engine:', apiErr);
          botResponseText = getLocalKnowledgeResponse(textToSend);
        }
      } else {
        // Wait realistic typing time for local fallback
        await new Promise(r => setTimeout(r, 600));
        botResponseText = getLocalKnowledgeResponse(textToSend);
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponseText,
        timestamp: getCurrentTime(),
        options: [
          { label: '🎓 Ver Certificaciones', action: 'Ver certificaciones' },
          { label: '💼 Ver Experiencia', action: 'Ver experiencia' },
          { label: '📞 Contactar Denny', action: 'Información de contacto' }
        ]
      };

      setMessages(prev => [...prev, botMsg]);
      setBotMood('speaking');
      setTimeout(() => setBotMood('idle'), 3000);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: getLocalKnowledgeResponse(textToSend),
          timestamp: getCurrentTime()
        }
      ]);
      setBotMood('idle');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) setHasUnread(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Action Button - Bottom Left Position */}
      <div className="fixed bottom-6 left-6 z-[60]">
        <button
          onClick={toggleOpen}
          className="relative group bg-[#111111] hover:bg-[#1a1a1a] text-white p-3.5 sm:p-4 rounded-full border border-accent/40 hover:border-accent shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all duration-300 flex items-center justify-center"
          title="Abrir Asistente CyberBot SOC"
          aria-label="Abrir Asistente CyberBot SOC"
        >
          {/* Pulsing radar effect */}
          <span className="absolute -inset-1 rounded-full bg-accent/20 animate-ping pointer-events-none opacity-75"></span>

          {/* Animated SVG Robot Icon */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 36 36" className="w-8 h-8 text-accent fill-current">
              {/* Robot Antenna */}
              <circle cx="18" cy="4" r="2" className="animate-pulse fill-accent" />
              <line x1="18" y1="4" x2="18" y2="8" stroke="currentColor" strokeWidth="2" />
              {/* Robot Head Outer */}
              <rect x="6" y="8" width="24" height="20" rx="4" fill="#1A1A1A" stroke="#22D3EE" strokeWidth="2" />
              {/* Visor Screen */}
              <rect x="9" y="12" width="18" height="9" rx="2" fill="#000000" />
              {/* Glowing Eyes */}
              <circle cx="14" cy="16.5" r="2" className={botMood === 'alert' ? 'fill-red-500' : 'fill-accent animate-pulse'} />
              <circle cx="22" cy="16.5" r="2" className={botMood === 'alert' ? 'fill-red-500' : 'fill-accent animate-pulse'} />
              {/* Mouth grid */}
              <line x1="12" y1="23" x2="24" y2="23" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="2,2" />
              {/* Ear bolts */}
              <rect x="3" y="15" width="3" height="6" rx="1" fill="#22D3EE" />
              <rect x="30" y="15" width="3" height="6" rx="1" fill="#22D3EE" />
            </svg>
          </div>

          {/* Unread indicator / Label */}
          {hasUnread && !isOpen && (
            <span className="absolute -top-1 -right-1 bg-accent text-black font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-bounce shadow">
              AI SOC
            </span>
          )}

          {/* Tooltip on desktop hover */}
          <span className="hidden md:block absolute left-full ml-3 px-3 py-1.5 bg-black/90 border border-accent/30 text-accent font-mono text-[10px] font-bold uppercase tracking-wider rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
            // CYBER-BOT SOC ONLINE
          </span>
        </button>
      </div>

      {/* Chat Window Modal */}
      {isOpen && (
        <div className="fixed bottom-24 left-4 right-4 sm:left-6 sm:right-auto sm:w-[420px] h-[540px] max-h-[80vh] bg-surface/95 backdrop-blur-xl border border-accent/30 rounded-lg shadow-[0_0_35px_rgba(0,0,0,0.9)] z-[70] flex flex-col overflow-hidden animate-in zoom-in duration-200">
          
          {/* Header Bar */}
          <div className="bg-black/90 border-b border-border p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Avatar Icon */}
              <div className="relative w-9 h-9 rounded bg-black border border-accent/40 flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 36 36" className="w-7 h-7">
                  <circle cx="18" cy="4" r="2" fill="#22D3EE" className="animate-ping" />
                  <line x1="18" y1="4" x2="18" y2="8" stroke="#22D3EE" strokeWidth="2" />
                  <rect x="6" y="8" width="24" height="20" rx="4" fill="#111111" stroke="#22D3EE" strokeWidth="2" />
                  <rect x="9" y="12" width="18" height="9" rx="2" fill="#000000" />
                  <circle cx="14" cy="16.5" r="2.2" fill={botMood === 'alert' ? '#EF4444' : '#22D3EE'} />
                  <circle cx="22" cy="16.5" r="2.2" fill={botMood === 'alert' ? '#EF4444' : '#22D3EE'} />
                  <line x1="12" y1="23" x2="24" y2="23" stroke="#22D3EE" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs font-bold font-display uppercase tracking-wider">CYBER-BOT SOC</span>
                  <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-accent/10 text-accent border border-accent/20">
                    v2.4 AI
                  </span>
                </div>
                <span className="text-muted text-[9px] font-mono tracking-widest uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  {botMood === 'thinking' ? 'ANALIZANDO QUERY...' : botMood === 'alert' ? 'ALERTA DE AMENAZA' : 'SISTEMA ACTIVO'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="p-1.5 text-muted hover:text-white transition-colors rounded hover:bg-white/5"
                title="Configuración API"
              >
                <span className="material-symbols-outlined text-sm">settings</span>
              </button>
              <button
                onClick={() => setMessages([messages[0]])}
                className="p-1.5 text-muted hover:text-white transition-colors rounded hover:bg-white/5"
                title="Reiniciar conversación"
              >
                <span className="material-symbols-outlined text-sm">restart_alt</span>
              </button>
              <button
                onClick={toggleOpen}
                className="p-1.5 text-muted hover:text-white transition-colors rounded hover:bg-white/5"
                title="Cerrar chat"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          </div>

          {/* Config overlay panel if user wants custom key */}
          {showConfig && (
            <div className="bg-black/95 border-b border-border p-3 space-y-2 text-xs font-mono">
              <p className="text-accent text-[10px] uppercase font-bold">// CONFIGURACIÓN DE GEMINI API KEY</p>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Pega tu GEMINI_API_KEY aquí..."
                className="w-full bg-surface border border-border px-3 py-1.5 text-white text-[11px] rounded focus:outline-none focus:border-accent font-mono"
              />
              <div className="flex justify-between items-center text-[9px] text-muted">
                <span>* Si está vacío, opera con el motor SOC inteligente local.</span>
                <button
                  onClick={() => setShowConfig(false)}
                  className="bg-accent text-black font-bold px-2 py-1 rounded text-[9px] uppercase"
                >
                  Guardar
                </button>
              </div>
            </div>
          )}

          {/* Scanline Background overlay */}
          <div className="scanline opacity-5"></div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 font-body text-xs relative">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-in fade-in duration-200`}
              >
                <div
                  className={`max-w-[88%] rounded p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-accent/15 border border-accent/40 text-white rounded-br-none font-mono'
                      : 'bg-black/80 border border-border text-gray-200 rounded-bl-none shadow-md'
                  }`}
                >
                  {/* Sender Header */}
                  <div className="flex items-center justify-between gap-2 mb-1 border-b border-white/5 pb-1">
                    <span className="text-[9px] font-mono font-bold text-accent uppercase">
                      {msg.sender === 'user' ? 'USER@TERMINAL' : '🤖 CYBER-BOT SOC'}
                    </span>
                    <span className="text-[8px] font-mono text-muted">{msg.timestamp}</span>
                  </div>

                  {/* Message Content with basic Markdown parsing */}
                  <div className="space-y-1.5 whitespace-pre-wrap font-sans text-[11px]">
                    {msg.text.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="leading-normal">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Action Chips inside message */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                      {msg.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(opt.action)}
                          className="text-[9px] font-mono bg-white/5 hover:bg-accent/20 border border-accent/30 text-accent hover:text-white px-2 py-1 rounded transition-all"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-accent font-mono text-[10px] bg-black/60 border border-border p-2 rounded w-fit animate-pulse">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
                CYBER-BOT está procesando la solicitud...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Command Chips */}
          <div className="p-2 bg-black/60 border-t border-border flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[9px] font-mono text-muted uppercase tracking-widest pl-1 shrink-0">Comandos:</span>
            <button
              onClick={() => handleSendMessage('¿Quién es Denny Sánchez?')}
              className="text-[9px] font-mono whitespace-nowrap bg-surface hover:bg-accent/10 border border-border hover:border-accent text-gray-300 hover:text-accent px-2 py-1 rounded transition-colors"
            >
              👤 Perfil Denny
            </button>
            <button
              onClick={() => handleSendMessage('Certificaciones y Habilidades')}
              className="text-[9px] font-mono whitespace-nowrap bg-surface hover:bg-accent/10 border border-border hover:border-accent text-gray-300 hover:text-accent px-2 py-1 rounded transition-colors"
            >
              🎓 Certificaciones
            </button>
            <button
              onClick={() => handleSendMessage('Analizar IP 192.168.1.1')}
              className="text-[9px] font-mono whitespace-nowrap bg-surface hover:bg-accent/10 border border-border hover:border-accent text-gray-300 hover:text-accent px-2 py-1 rounded transition-colors"
            >
              🔍 Analizar IP
            </button>
            <button
              onClick={() => handleSendMessage('Ver Playbook de respuesta')}
              className="text-[9px] font-mono whitespace-nowrap bg-surface hover:bg-accent/10 border border-border hover:border-accent text-gray-300 hover:text-accent px-2 py-1 rounded transition-colors"
            >
              🛡️ Playbook
            </button>
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-black border-t border-border flex items-center gap-2">
            <span className="text-accent font-mono font-bold text-xs pl-1">&gt;</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Escribe una consulta o comando SOC..."
              className="flex-1 bg-transparent text-white text-xs font-mono focus:outline-none placeholder-gray-600"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              className="bg-accent text-black p-2 rounded hover:bg-white transition-colors disabled:opacity-40 disabled:hover:bg-accent flex items-center justify-center"
              title="Enviar mensaje"
            >
              <span className="material-symbols-outlined text-sm font-bold">send</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CyberBot;
