import { useState, useRef, useEffect } from "react";

const AI_NAME = "Nova";
const AI_TAGLINE = "Deine persönliche KI";

// Demo accounts (clientseitig – kein echtes Auth)
const ACCOUNTS = [
  { username: "max", password: "1234", displayName: "Max" },
  { username: "admin", password: "admin", displayName: "Admin" },
  { username: "demo", password: "demo", displayName: "Demo User" },
];

function buildSystemPrompt(displayName) {
  return `Du bist ${AI_NAME}, eine hilfreiche, präzise und freundliche KI-Assistentin. Du sprichst den Benutzer mit seinem Vornamen "${displayName}" an wenn es natürlich wirkt. Antworte auf Deutsch, ausser der Benutzer schreibt in einer anderen Sprache. Nutze Markdown-Formatierung wo sinnvoll (**fett**, \`code\`).`;
}

// ── Background ────────────────────────────────────────────────
function Background() {
  return (
    <>
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        background: "#06040f",
        backgroundImage: `
          radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.35) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.25) 0%, transparent 55%),
          radial-gradient(ellipse at 60% 80%, rgba(168,85,247,0.2) 0%, transparent 50%)
        `,
        backgroundSize: "200% 200%, 180% 180%, 160% 160%",
        animation: "meshMove 18s ease-in-out infinite",
      }} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat", backgroundSize: "128px",
      }} />
    </>
  );
}

// ── Nova Logo ─────────────────────────────────────────────────
function NovaLogo({ size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.42, fontWeight: 700, color: "#fff",
      letterSpacing: -1, fontFamily: "'Inter', sans-serif",
      boxShadow: `0 0 ${size * 0.5}px rgba(124,58,237,0.45), 0 0 ${size * 1.2}px rgba(6,182,212,0.15)`,
      animation: "pulseGlow 3s ease-in-out infinite",
      userSelect: "none",
    }}>N</div>
  );
}

// ── Login Screen ──────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  function handleLogin() {
    if (!username || !password) { setError("Bitte alle Felder ausfüllen."); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      const account = ACCOUNTS.find(
        a => a.username === username.toLowerCase() && a.password === password
      );
      if (account) {
        onLogin(account);
      } else {
        setError("Benutzername oder Passwort falsch.");
        setLoading(false);
      }
    }, 700);
  }

  function handleKey(e) { if (e.key === "Enter") handleLogin(); }

  return (
    <div style={{
      position: "relative", zIndex: 2,
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', sans-serif", padding: 16,
    }}>
      <div style={{
        width: "100%", maxWidth: 380,
        background: "rgba(12,8,30,0.75)", backdropFilter: "blur(24px)",
        border: "1px solid rgba(167,139,250,0.2)", borderRadius: 24,
        padding: "40px 36px 36px",
        boxShadow: "0 8px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        animation: "fadeSlideIn 0.35s ease-out both",
      }}>
        {/* Logo + Title */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <NovaLogo size={56} />
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#e8e2ff", fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>{AI_NAME}</div>
            <div style={{ color: "rgba(167,139,250,0.6)", fontSize: 13, marginTop: 3 }}>{AI_TAGLINE}</div>
          </div>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ color: "rgba(200,190,255,0.6)", fontSize: 12, fontWeight: 500, display: "block", marginBottom: 6 }}>
              BENUTZERNAME
            </label>
            <input
              type="text" value={username} autoComplete="username"
              onChange={e => { setUsername(e.target.value); setError(""); }}
              onKeyDown={handleKey}
              placeholder="z.B. max"
              style={{
                width: "100%", background: "rgba(255,255,255,0.05)",
                border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "rgba(167,139,250,0.2)"}`,
                borderRadius: 10, padding: "11px 14px",
                color: "#e8e2ff", fontSize: 15, fontFamily: "'Inter', sans-serif",
                outline: "none", transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
              onBlur={e => e.target.style.borderColor = error ? "rgba(239,68,68,0.5)" : "rgba(167,139,250,0.2)"}
            />
          </div>

          <div>
            <label style={{ color: "rgba(200,190,255,0.6)", fontSize: 12, fontWeight: 500, display: "block", marginBottom: 6 }}>
              PASSWORT
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPw ? "text" : "password"} value={password} autoComplete="current-password"
                onChange={e => { setPassword(e.target.value); setError(""); }}
                onKeyDown={handleKey}
                placeholder="••••••••"
                style={{
                  width: "100%", background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "rgba(167,139,250,0.2)"}`,
                  borderRadius: 10, padding: "11px 42px 11px 14px",
                  color: "#e8e2ff", fontSize: 15, fontFamily: "'Inter', sans-serif",
                  outline: "none", transition: "border-color 0.2s", boxSizing: "border-box",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
                onBlur={e => e.target.style.borderColor = error ? "rgba(239,68,68,0.5)" : "rgba(167,139,250,0.2)"}
              />
              <button onClick={() => setShowPw(p => !p)} style={{
                position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(167,139,250,0.5)", fontSize: 16, padding: 2,
              }}>{showPw ? "🙈" : "👁"}</button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: "9px 12px", borderRadius: 8,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5", fontSize: 13,
            }}>⚠ {error}</div>
          )}

          <button
            onClick={handleLogin} disabled={loading}
            style={{
              marginTop: 4, width: "100%", padding: "13px",
              background: loading ? "rgba(124,58,237,0.3)" : "linear-gradient(135deg, #7c3aed, #06b6d4)",
              border: "none", borderRadius: 12,
              color: "#fff", fontSize: 15, fontWeight: 600, fontFamily: "'Inter', sans-serif",
              cursor: loading ? "default" : "pointer",
              boxShadow: loading ? "none" : "0 4px 20px rgba(124,58,237,0.4)",
              transition: "all 0.2s",
            }}
          >
            {loading ? "Anmelden…" : "Anmelden →"}
          </button>
        </div>

        {/* Hint */}
        <div style={{ marginTop: 20, textAlign: "center", color: "rgba(167,139,250,0.35)", fontSize: 12 }}>
          Demo: max / 1234 · admin / admin · demo / demo
        </div>
      </div>
    </div>
  );
}

// ── Chat Components ───────────────────────────────────────────
function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "4px 0" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: "50%",
          background: "rgba(160,130,255,0.8)",
          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

function parseInlineMarkdown(text) {
  const parts = [];
  const regex = /(\*\*(.+?)\*\*|`([^`]+)`)/g;
  let last = 0, m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[2]) parts.push(<strong key={m.index} style={{ fontWeight: 700, color: "#e2d9ff" }}>{m[2]}</strong>);
    else if (m[3]) parts.push(<code key={m.index} style={{ fontFamily: "monospace", background: "rgba(255,255,255,0.08)", padding: "1px 5px", borderRadius: 4, fontSize: "0.88em", color: "#a5f3fc" }}>{m[3]}</code>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function MessageBubble({ msg, userInitial }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex", justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: 16, animation: "fadeSlideIn 0.25s ease-out both",
    }}>
      {!isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
          background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginRight: 10, marginTop: 2, fontSize: 13, fontWeight: 700,
          color: "#fff", boxShadow: "0 0 12px rgba(124,58,237,0.5)",
        }}>N</div>
      )}
      <div style={{
        maxWidth: "72%", padding: "12px 16px",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        background: isUser
          ? "linear-gradient(135deg, rgba(124,58,237,0.55), rgba(6,182,212,0.35))"
          : "rgba(15,10,35,0.6)",
        backdropFilter: "blur(12px)",
        border: isUser ? "1px solid rgba(167,139,250,0.3)" : "1px solid rgba(255,255,255,0.07)",
        boxShadow: isUser ? "0 4px 24px rgba(124,58,237,0.2)" : "0 2px 16px rgba(0,0,0,0.3)",
        color: "#e8e2ff", fontSize: 15, lineHeight: 1.65,
      }}>
        {msg.content === "__typing__" ? <TypingDots /> : (
          msg.content.split("\n").map((line, i) => (
            <div key={i} style={{ minHeight: line === "" ? "0.8em" : undefined }}>
              {parseInlineMarkdown(line)}
            </div>
          ))
        )}
      </div>
      {isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
          background: "linear-gradient(135deg, rgba(167,139,250,0.3), rgba(6,182,212,0.2))",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginLeft: 10, marginTop: 2, fontSize: 14, fontWeight: 700, color: "#e8e2ff",
          border: "1px solid rgba(167,139,250,0.25)",
        }}>{userInitial}</div>
      )}
    </div>
  );
}

// ── Chat Screen ───────────────────────────────────────────────
function ChatScreen({ user, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const systemPrompt = buildSystemPrompt(user.displayName);
  const userInitial = user.displayName.charAt(0).toUpperCase();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setError(null);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages([...newMessages, { role: "assistant", content: "__typing__" }]);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMessages,
          stream: true,
        }),
      });

      if (!response.ok) throw new Error(`API-Fehler: ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";
      setMessages([...newMessages, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === "content_block_delta" && parsed.delta?.text) {
              assistantText += parsed.delta.text;
              setMessages([...newMessages, { role: "assistant", content: assistantText }]);
            }
          } catch {}
        }
      }
    } catch (e) {
      setMessages(newMessages);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  return (
    <div style={{
      position: "relative", zIndex: 2,
      height: "100vh", display: "flex", flexDirection: "column",
      fontFamily: "'Inter', sans-serif",
      maxWidth: 780, margin: "0 auto", padding: "0 16px",
    }}>
      {/* Header */}
      <div style={{
        padding: "16px 0 14px",
        display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <NovaLogo size={40} />
        <div>
          <div style={{ color: "#e8e2ff", fontWeight: 600, fontSize: 17, letterSpacing: -0.3 }}>{AI_NAME}</div>
          <div style={{ color: "rgba(167,139,250,0.6)", fontSize: 12, marginTop: 1 }}>
            {loading ? "schreibt…" : "bereit"}
          </div>
        </div>

        {/* Right side: user chip + actions */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 7,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(167,139,250,0.15)",
            borderRadius: 20, padding: "5px 12px 5px 6px",
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: "50%",
              background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "#fff",
            }}>{userInitial}</div>
            <span style={{ color: "rgba(200,190,255,0.8)", fontSize: 13 }}>{user.displayName}</span>
          </div>
          {messages.length > 0 && (
            <button onClick={() => { setMessages([]); setError(null); }} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, color: "rgba(200,190,255,0.6)", fontSize: 12,
              padding: "5px 10px", cursor: "pointer", fontFamily: "inherit",
            }}>Neu</button>
          )}
          <button onClick={onLogout} title="Abmelden" style={{
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 8, color: "rgba(252,165,165,0.7)", fontSize: 12,
            padding: "5px 10px", cursor: "pointer", fontFamily: "inherit",
          }}>↩ Logout</button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 0 12px" }}>
        {messages.length === 0 && (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", height: "100%", gap: 12,
            color: "rgba(167,139,250,0.5)",
          }}>
            <NovaLogo size={56} />
            <div style={{ fontSize: 18, fontWeight: 600, color: "rgba(200,190,255,0.7)", marginTop: 4 }}>
              Hallo, {user.displayName} 👋
            </div>
            <div style={{ fontSize: 14, opacity: 0.7 }}>Ich bin {AI_NAME} – wie kann ich dir helfen?</div>
            <div style={{ fontSize: 12, opacity: 0.45, marginTop: 4 }}>Shift+Enter für neue Zeile</div>
          </div>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} userInitial={userInitial} />
        ))}
        {error && (
          <div style={{
            margin: "8px 0", padding: "10px 14px", borderRadius: 10,
            background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)",
            color: "#fca5a5", fontSize: 13,
          }}>⚠ {error}</div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "12px 0 20px" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 10,
          background: "rgba(15,10,35,0.7)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(167,139,250,0.2)", borderRadius: 16,
          padding: "10px 10px 10px 16px",
          boxShadow: "0 4px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
          transition: "border-color 0.2s",
        }}
          onFocusCapture={e => e.currentTarget.style.borderColor = "rgba(167,139,250,0.45)"}
          onBlurCapture={e => e.currentTarget.style.borderColor = "rgba(167,139,250,0.2)"}
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
            }}
            onKeyDown={handleKeyDown}
            placeholder={`Schreib ${AI_NAME} etwas…`}
            rows={1}
            style={{
              flex: 1, background: "transparent", border: "none",
              color: "#e8e2ff", fontSize: 15, lineHeight: 1.6,
              fontFamily: "'JetBrains Mono', monospace",
              caretColor: "#a78bfa", paddingTop: 4,
              maxHeight: 160, overflowY: "auto", resize: "none", outline: "none",
            }}
          />
          <button
            onClick={sendMessage} disabled={!input.trim() || loading}
            style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: (!input.trim() || loading) ? "rgba(124,58,237,0.2)" : "linear-gradient(135deg, #7c3aed, #06b6d4)",
              border: "none", cursor: (!input.trim() || loading) ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, transition: "all 0.2s",
              boxShadow: (!input.trim() || loading) ? "none" : "0 2px 12px rgba(124,58,237,0.4)",
              color: "#fff",
            }}
          >{loading ? "…" : "↑"}</button>
        </div>
      </div>
    </div>
  );
}

// ── Global Styles ─────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { overflow: hidden; }
  input, textarea { font-family: inherit; }
  @keyframes meshMove {
    0%   { background-position: 0% 50%, 100% 50%, 50% 0%; }
    33%  { background-position: 100% 0%, 0% 100%, 100% 50%; }
    66%  { background-position: 50% 100%, 50% 0%, 0% 50%; }
    100% { background-position: 0% 50%, 100% 50%, 50% 0%; }
  }
  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }
  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 20px rgba(124,58,237,0.35), 0 0 60px rgba(6,182,212,0.1); }
    50%       { box-shadow: 0 0 35px rgba(124,58,237,0.55), 0 0 90px rgba(6,182,212,0.2); }
  }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(167,139,250,0.3); border-radius: 10px; }
  input::placeholder { color: rgba(167,139,250,0.35); }
  textarea::placeholder { color: rgba(167,139,250,0.35); }
`;

// ── Root ──────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Background />
      {user
        ? <ChatScreen user={user} onLogout={() => setUser(null)} />
        : <LoginScreen onLogin={setUser} />
      }
    </>
  );
}
