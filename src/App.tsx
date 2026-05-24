import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin, Users, CheckCircle, XCircle, AlertTriangle, Search, Coffee, 
  HelpCircle, Send, Train, Sun, Info, MessageSquare, Plus, ThumbsUp, 
  Map, DollarSign, Loader2, Sparkles, AlertCircle, ShoppingBag, Eye 
} from "lucide-react";
import { StadiumData, SecurityChecklistItem, StadiumReport } from "./types";

export default function App() {
  const [stadiums, setStadiums] = useState<StadiumData[]>([]);
  const [selectedStadiumId, setSelectedStadiumId] = useState<string>("narendra-modi");
  const [securityRules, setSecurityRules] = useState<SecurityChecklistItem[]>([]);
  const [reports, setReports] = useState<StadiumReport[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"overview" | "food" | "seating" | "transit" | "security" | "crowd" | "ai">("overview");

  // Interactive Bag Scanner items state
  const [userBag, setUserBag] = useState<string[]>(["Mobile Phone", "Physical Ticket", "Cash & Cards"]);

  // Auto Surge Calculator states
  const [cabDistance, setCabDistance] = useState<number>(3); // km
  const [isMatchOver, setIsMatchOver] = useState<boolean>(true); // is it peak time?

  // Post new report state
  const [newReportStand, setNewReportStand] = useState<string>("");
  const [newReportCategory, setNewReportCategory] = useState<"Food & Water" | "Seating & Dirty Facilities" | "Police & Entry Gates" | "Parking & Traffic" | "Weather & Heat" | "General">("Food & Water");
  const [newReportTitle, setNewReportTitle] = useState<string>("");
  const [newReportDesc, setNewReportDesc] = useState<string>("");
  const [newReportSeverity, setNewReportSeverity] = useState<"Critical" | "High" | "Warning" | "Info">("Warning");
  const [reportSuccess, setReportSuccess] = useState<string>("");

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "ai"; text: string }[]>([
    { 
      sender: "ai", 
      text: "👋 Ahemdabad, Wankhede, or Chinnaswamy? I am your Insider Stadium coach. Ask me anything like: *'How bad is the sun in Sachin Tendulkar East Stand?'* or *'Where to keep helmet at Chepauk?'*" 
    }
  ]);
  const [customQuery, setCustomQuery] = useState<string>("");
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  // Load backend content
  useEffect(() => {
    fetchStadiums();
    fetchSecurityRules();
    fetchReports();
  }, []);

  const fetchStadiums = async () => {
    try {
      const res = await fetch("/api/stadiums");
      if (res.ok) {
        const data = await res.json();
        setStadiums(data);
      }
    } catch (e) {
      console.error("Error fetching stadiums:", e);
    }
  };

  const fetchSecurityRules = async () => {
    try {
      const res = await fetch("/api/security-rules");
      if (res.ok) {
        const data = await res.json();
        setSecurityRules(data);
      }
    } catch (e) {
      console.error("Error fetching rules:", e);
    }
  };

  const fetchReports = async () => {
    try {
      const res = await fetch("/api/reports");
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (e) {
      console.error("Error fetching reports:", e);
    }
  };

  const filteredStadiums = stadiums.filter(stadium => 
    stadium.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stadium.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeStadium = stadiums.find(s => s.id === selectedStadiumId) || stadiums[0];

  const handleToggleBagItem = (itemName: string) => {
    if (userBag.includes(itemName)) {
      setUserBag(userBag.filter(item => item !== itemName));
    } else {
      setUserBag([...userBag, itemName]);
    }
  };

  // Run a bag test scanning algorithm
  const getBagScanResult = () => {
    const forbiddenInBag = securityRules.filter(
      rule => userBag.includes(rule.name) && rule.category === "Strictly Forbidden"
    );
    const restrictedInBag = securityRules.filter(
      rule => userBag.includes(rule.name) && rule.category === "Highly Restricted"
    );

    if (forbiddenInBag.length > 0) {
      return {
        status: "FAIL",
        color: "bg-rose-50 border-rose-200 text-rose-800",
        badge: "bg-rose-500",
        title: "Confiscation Alert: Heavy Red Light!",
        desc: `Your bag contains ${forbiddenInBag.length} forbidden items (${forbiddenInBag.map(f => f.name).join(", ")}). Police will strictly throw them in high bins at the first pat-down. Local vendors rarely provide lockers. Leave them at home/hotel/car.`,
        advice: "Ditch the items list underneath immediately."
      };
    } else if (restrictedInBag.length > 0) {
      return {
        status: "WARNING",
        color: "bg-amber-50 border-amber-200 text-amber-800",
        badge: "bg-amber-500",
        title: "Restricted Check-in: Yellow Light",
        desc: `We scanned elements: ${restrictedInBag.map(r => r.name).join(", ")}. These depend strictly on the city police's exact mood. Keep them inside deep pockets instead of holding them open.`,
        advice: "Avoid displaying them to gate cameras."
      };
    } else if (userBag.length === 0) {
      return {
        status: "EMPTY",
        color: "bg-slate-50 border-slate-200 text-slate-700",
        badge: "bg-slate-400",
        title: "No elements detected",
        desc: "Add elements from the scanner list to verify your physical security compliance report.",
        advice: "Tick elements listed."
      };
    } else {
      return {
        status: "PASS",
        color: "bg-emerald-50 border-emerald-200 text-emerald-800",
        badge: "bg-emerald-600",
        title: "Pristine Pass: Green Light Approved!",
        desc: "Excellent choice! You only carry essential items: physical ticket, cash, phone, and standard flat keys. You will bypass long security checkpoints in less than 2 minutes.",
        advice: "Perfect configuration. Ensure tickets are printed!"
      };
    }
  };

  const handlePostReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReportTitle || !newReportDesc || !newReportStand) return;

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stadiumId: selectedStadiumId,
          category: newReportCategory,
          stand: newReportStand,
          title: newReportTitle,
          description: newReportDesc,
          severity: newReportSeverity
        })
      });

      if (res.ok) {
        const newlyCreated = await res.json();
        setReports([newlyCreated, ...reports]);
        setNewReportTitle("");
        setNewReportDesc("");
        setNewReportStand("");
        setReportSuccess("✓ Incident warning posted to live radar board!");
        setTimeout(() => setReportSuccess(""), 4000);
      }
    } catch (err) {
      console.error("Error creating report:", err);
    }
  };

  const handleUpvote = async (id: string) => {
    try {
      const res = await fetch(`/api/reports/${id}/upvote`, { method: "POST" });
      if (res.ok) {
        const updated = await res.json();
        setReports(reports.map(r => r.id === id ? updated : r));
      }
    } catch (e) {
      console.error("Error upvoting:", e);
    }
  };

  const handleAskAI = async (customPrompt?: string) => {
    const query = customPrompt || customQuery;
    if (!query.trim()) return;

    setChatMessages((prev) => [...prev, { sender: "user", text: query }]);
    if (!customPrompt) setCustomQuery("");
    setAiLoading(true);

    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: query,
          stadiumId: selectedStadiumId,
          stand: "General Seating"
        })
      });

      if (res.ok) {
        const data = await res.json();
        setChatMessages((prev) => [...prev, { sender: "ai", text: data.text }]);
      } else {
        setChatMessages((prev) => [...prev, { sender: "ai", text: "⚠️ Server connectivity warning. Cops have jammed signals or server is overloaded!" }]);
      }
    } catch (err) {
      console.error("AI Assistant issue:", err);
      setChatMessages((prev) => [...prev, { sender: "ai", text: "⚠️ Network booster error inside stadium. Try again!" }]);
    } finally {
      setAiLoading(false);
    }
  };

  // Surge Price formulas
  const calcTaxiSurge = () => {
    const baseRate = 80;
    const ratePerKm = 18;
    const distanceCost = cabDistance * ratePerKm;
    const peakMultiplier = isMatchOver ? 4.5 : 1.2;
    const total = (baseRate + distanceCost) * peakMultiplier;
    return Math.round(total);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      
      {/* Dynamic Header */}
      <header className="bg-slate-950 border-b border-emerald-900/40 py-4 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                FAN RADAR • LIVE STADIUM EMERGENCY PORTAL
              </p>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              🎫 Stadium Survival Companion
              <span className="text-sm font-light text-slate-400 border border-slate-700 px-2 py-0.5 rounded">V1.2</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Stadium or City..."
                className="w-full bg-slate-900 hover:bg-slate-800 focus:bg-slate-850 pl-10 pr-4 py-2 rounded-lg border border-slate-700 outline-none focus:border-emerald-500 text-sm transition-colors text-slate-100"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Hand: Stadium Selection Side Navigation */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
              <Map className="w-3.5 h-3.5 text-emerald-400" /> Selected Stadium
            </h3>
            
            <div className="flex flex-col gap-2 max-h-[300px] lg:max-h-none overflow-y-auto pr-1">
              {filteredStadiums.map((stadium) => {
                const isActive = stadium.id === selectedStadiumId;
                return (
                  <button
                    key={stadium.id}
                    onClick={() => {
                      setSelectedStadiumId(stadium.id);
                      setActiveTab("overview");
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-all flex flex-col gap-1 border ${
                      isActive 
                        ? "bg-slate-900 border-emerald-500/80 text-white shadow-md shadow-emerald-900/10" 
                        : "bg-slate-950/60 hover:bg-slate-900/40 border-slate-800/80 text-slate-400"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="font-medium text-sm text-slate-100">{stadium.name}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">{stadium.city}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-slate-500" /> {stadium.capacity} seats
                      </span>
                    </div>
                  </button>
                );
              })}
              {filteredStadiums.length === 0 && (
                <div className="text-center py-6 text-xs text-slate-500">
                  No stadiums matched your filters.
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-950/40 hidden lg:block">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
              💡 Survival Pro tip
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Police rules vary wildly inside India. A warning posted by a fan in Eden Gardens might apply next week in Chepauk. Use the **Allowed Scan Tab** to prepare before arriving at security barriers.
            </p>
          </div>
        </div>

        {/* Right Hand: Actionable Content Tab Workspace */}
        <div className="lg:col-span-9 flex flex-col gap-4">
          
          {/* Header Dashboard Card of Selected Stadium */}
          {activeStadium ? (
            <motion.div 
              key={activeStadium.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-950 p-6 rounded-2xl border border-slate-800 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 bg-emerald-500/10 text-emerald-400 text-xs font-mono rounded-bl-xl border-l border-b border-emerald-900/40 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {activeStadium.location}
              </div>

              <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-end">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-1.5">
                    {activeStadium.name}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      City: <strong>{activeStadium.city}</strong>
                    </span>
                    <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      Metro: <strong>{activeStadium.metroStation.split(" is ")[0]}</strong>
                    </span>
                    <span className="px-2 py-1 rounded bg-slate-900 border border-emerald-900/30 text-emerald-400">
                      Capacity: <strong>{activeStadium.capacity}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Climate Alert Strip */}
              <div className="mt-4 p-3 rounded-lg bg-amber-950/20 border border-amber-900/40 text-xs text-amber-300 flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-400 shrink-0 animate-spin-slow" />
                <span className="font-medium text-amber-200">Local Thermal Status Warning:</span>
                <span>{activeStadium.climateProfile}</span>
              </div>
            </motion.div>
          ) : (
            <div className="p-8 text-center bg-slate-950/50 rounded-xl border border-slate-800">
              Select an Indian stadium from the sidebar to view detailed hazard parameters.
            </div>
          )}

          {/* Issue Category Navigation Tabs */}
          <div className="flex flex-wrap gap-1 border-b border-slate-800 p-1 bg-slate-950 rounded-xl">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors ${
                activeTab === "overview" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              🛡️ Survival Hacks
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors relative ${
                activeTab === "security" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              🎒 Allowed Scan
              {userBag.length > 3 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("food")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors ${
                activeTab === "food" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              🍔 Food & Water
            </button>
            <button
              onClick={() => setActiveTab("seating")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors ${
                activeTab === "seating" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              💺 Sun & Seats
            </button>
            <button
              onClick={() => setActiveTab("transit")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors ${
                activeTab === "transit" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              🚗 Metro/Surge
            </button>
            <button
              onClick={() => setActiveTab("crowd")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors flex items-center justify-center gap-1 ${
                activeTab === "crowd" ? "bg-slate-900 text-emerald-400" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/20"
              }`}
            >
              📡 Live Crowds
              <span className="px-1 bg-emerald-900/60 text-emerald-300 rounded text-[9px]">
                {reports.filter(r => r.stadiumId === selectedStadiumId).length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-lg font-medium text-xs transition-colors flex items-center justify-center gap-1 bg-emerald-950/40 border border-emerald-900/30 text-emerald-300 ${
                activeTab === "ai" ? "bg-emerald-900/80 !text-white" : "hover:bg-emerald-900/20"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" /> AI Coach
            </button>
          </div>

          {/* Active Tab View */}
          <div className="flex-1 bg-slate-950 p-6 rounded-2xl border border-slate-800">
            <AnimatePresence mode="wait">
              {activeStadium && (
                <motion.div
                  key={activeTab + "_" + activeStadium.id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 5 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  
                  {/* TAB 1: OVERVIEW & GENERAL survival HACKS */}
                  {activeTab === "overview" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <h4 className="text-base font-semibold text-white flex items-center gap-2">
                            🎟️ Essential Entrance Tactics
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Before heading to the arena, memorize these vital facts. Security lines can wrap around the complex for up to 1.5 hours. Passing them requires zero friction.
                          </p>
                          <ul className="space-y-2.5">
                            <li className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900/40 p-2.5 rounded-lg">
                              <span className="text-emerald-400 font-bold font-mono">1.</span>
                              <div>
                                <strong className="text-white block">Physical Ticket Mandatory:</strong> No gate accepts scanning from a phone screen in India. Take photocopies if bought online.
                              </div>
                            </li>
                            <li className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900/40 p-2.5 rounded-lg">
                              <span className="text-emerald-400 font-bold font-mono">2.</span>
                              <div>
                                <strong className="text-white block">No Re-entry:</strong> Once your stub is torn, you are permanently in. Exit is not permitted for dinners or parking changes.
                              </div>
                            </li>
                          </ul>
                        </div>

                        {/* Top Highlights Summary Card */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2 text-emerald-400">
                              <Info className="w-4 h-4" />
                              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">Insider Quick Facts</span>
                            </div>
                            <p className="text-xs text-slate-300 mb-4 font-medium">
                              "{activeStadium.name}" sits inside {activeStadium.city}. Here is the instant guide sheet for stadium problems:
                            </p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between py-1 border-b border-slate-800">
                                <span className="text-slate-400">Metro Proximity:</span>
                                <span className="text-slate-200 font-medium">{activeStadium.metroStation.includes("right next") || activeStadium.metroStation.includes("1-minute") ? "🔥 Immediate Walk" : "🚶 10-15min Walk"}</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-800">
                                <span className="text-slate-400">Shade Coverage:</span>
                                <span className="text-slate-200 font-medium">⚠️ Very poor in lower bowls</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-800">
                                <span className="text-slate-400">Queue Severity:</span>
                                <span className="text-rose-400 font-medium">Critical (Innings Break)</span>
                              </div>
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => setActiveTab("ai")}
                            className="w-full mt-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-semibold text-slate-950 flex items-center justify-center gap-1 transition-colors"
                          >
                            <Sparkles className="w-3.5 h-3.5" /> Ask AI Stadium Coach
                          </button>
                        </div>
                      </div>

                      {/* Problems Summary block */}
                      <div className="bg-slate-900/20 border border-slate-800/80 p-4 rounded-xl">
                        <h4 className="text-xs uppercase font-mono tracking-widest text-emerald-400 mb-3 flex items-center gap-1.5">
                          🚨 Absolute Core Stadium SOSS Rules
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-3 bg-slate-900 rounded-lg text-xs space-y-1">
                            <span className="font-semibold text-amber-400 block">⚡ Charge to 100% Inside Car:</span>
                            <span className="text-slate-400">Power banks are absolutely forbidden. If you have 10% charge at 7 PM, your ticket barcode of return rides cannot be loaded.</span>
                          </div>
                          <div className="p-3 bg-slate-900 rounded-lg text-xs space-y-1">
                            <span className="font-semibold text-emerald-400 block">💸 Stockpile ₹100 Local Cash notes:</span>
                            <span className="text-slate-400">Due to massive network load from 40k congregating devices, UPI payments drop. Settle food/beverage through standard changes.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: ALLOWED VS FORBIDDEN - BAG SCANNER */}
                  {activeTab === "security" && (
                    <div className="space-y-6">
                      <div className="border bg-slate-900/30 p-4 rounded-xl">
                        <h4 className="text-sm font-semibold text-white mb-1.5 flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-emerald-400" /> Virtual Gater Security Scan Simulator
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-4">
                          State police in India conduct multiple invasive body pat-downs. Test your planned belongings inside our scanner model before arriving to check if they'll force you to dump them in the trash.
                        </p>

                        {/* Scanner Display Box */}
                        {(() => {
                          const scan = getBagScanResult();
                          return (
                            <div className={`p-4 rounded-xl border ${scan.color} mb-6 transition-all duration-300`}>
                              <div className="flex items-center justify-between mb-2">
                                <span className={`text-2xs uppercase tracking-widest font-mono text-white px-2 py-0.5 rounded ${scan.badge}`}>
                                  SCAN STATUS: {scan.status}
                                </span>
                                <span className="text-2xs font-mono text-slate-400">Compliance Checker v1.0</span>
                              </div>
                              <h5 className="font-bold text-sm mb-1">{scan.title}</h5>
                              <p className="text-xs leading-relaxed mb-3 text-slate-700 font-medium">{scan.desc}</p>
                              <div className="text-2xs font-mono text-slate-500 uppercase">
                                Action Plan: <strong>{scan.advice}</strong>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Drag, click select elements panel */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-xs uppercase font-mono text-slate-400 mb-2 tracking-wider">
                              Touch belongings to pack inside your bag:
                            </h5>
                            <div className="grid grid-cols-2 gap-2">
                              {securityRules.map((rule) => {
                                const packed = userBag.includes(rule.name);
                                return (
                                  <button
                                    key={rule.name}
                                    onClick={() => handleToggleBagItem(rule.name)}
                                    className={`p-2.5 rounded-lg border text-left text-xs transition-all flex flex-col justify-between gap-1 ${
                                      packed 
                                        ? "bg-slate-900 border-emerald-500 text-white" 
                                        : "bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700"
                                    }`}
                                  >
                                    <div className="flex justify-between items-center w-full">
                                      <span className="font-medium truncate">{rule.name}</span>
                                      {packed ? (
                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                      ) : (
                                        <div className="w-3.5 h-3.5 rounded-full border border-slate-750 flex-shrink-0"></div>
                                      )}
                                    </div>
                                    <span className={`text-[9px] font-mono select-none ${
                                      rule.category === "Strictly Forbidden" 
                                        ? "text-rose-400" 
                                        : rule.category === "Highly Restricted" 
                                        ? "text-amber-400" 
                                        : "text-emerald-400"
                                    }`}>
                                      {rule.category}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Bag Contents Inspect sidebar */}
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                            <div>
                              <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 pb-2 border-b border-slate-800 flex items-center gap-1">
                                👜 Current Bag Contents ({userBag.length})
                              </h5>
                              {userBag.length === 0 ? (
                                <p className="text-xs text-slate-650 italic text-center py-10">Your pockets are empty.</p>
                              ) : (
                                <ul className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                                  {userBag.map((itemName) => {
                                    const rule = securityRules.find(r => r.name === itemName);
                                    return (
                                      <li key={itemName} className="flex justify-between items-center bg-slate-900/60 p-2 rounded text-xs">
                                        <span className="text-slate-300 font-medium">{itemName}</span>
                                        <div className="flex items-center gap-2">
                                          <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                                            rule?.category === "Strictly Forbidden" 
                                              ? "bg-rose-950 text-rose-300"
                                              : rule?.category === "Highly Restricted"
                                              ? "bg-amber-950 text-amber-300"
                                              : "bg-emerald-950 text-emerald-300"
                                          }`}>
                                            {rule?.category.replace("Highly ", "")}
                                          </span>
                                          <button 
                                            onClick={() => handleToggleBagItem(itemName)}
                                            className="text-slate-500 hover:text-slate-300 transition-colors"
                                          >
                                            <XCircle className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                            </div>
                            
                            <div className="pt-4 border-t border-slate-850 text-2xs space-y-2 text-slate-400">
                              <p className="flex items-start gap-1">
                                <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                                <span><strong>Coin Warning:</strong> Delhi / Wankhede cops throw away coins. Keep exact cash notes in paper form to pay vendor boys!</span>
                              </p>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Display detail explanation rules table */}
                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest font-mono text-slate-400">belonging policies & Hacks</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {securityRules.map((rule) => (
                            <div key={"detail_" + rule.name} className="p-3.5 rounded-lg bg-slate-900/40 border border-slate-850/60 space-y-1">
                              <div className="flex justify-between items-center">
                                <strong className="text-xs text-white">{rule.name}</strong>
                                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                                  rule.category === "Allowed" 
                                    ? "bg-emerald-950/60 text-emerald-300 border border-emerald-900/30" 
                                    : "bg-rose-950/60 text-rose-300 border border-rose-900/30"
                                }`}>
                                  {rule.category}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 leading-relaxed">{rule.reason}</p>
                              {rule.hack && (
                                <p className="text-[11px] text-emerald-400"><strong className="font-mono">Survival Hack:</strong> {rule.hack}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* TAB 3: FOOD AND WATER MARKUPS */}
                  {activeTab === "food" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        <div className="md:col-span-3 space-y-4">
                          <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                            <Coffee className="w-4.5 h-4.5 text-emerald-400 animate-pulse" /> Inside Food Pricing Markup Scale
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Food stalls are licensed exclusively, leaving attendees captive to excessive markups. Expect to pay premium rates for average quality, dry items.
                          </p>

                          {/* Render stadium pricing table with scale */}
                          <div className="space-y-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
                            {activeStadium.pricing.map((p, i) => {
                              // We calculate a simulated markup percentage relative to local market prices.
                              // Glass water: ordinary market 10rs, Stadium 30rs = 300% markup
                              // Samosa pair: local rate 30rs, Stadium 120rs = 400% markup
                              // popcorn: local rate 40rs, Stadium 200rs = 500% markup
                              let baseEstimate = 10;
                              if (p.item.includes("Samosa")) baseEstimate = 35;
                              if (p.item.includes("Popcorn")) baseEstimate = 40;
                              if (p.item.includes("Cold Drink") || p.item.includes("Soft Drink")) baseEstimate = 30;
                              if (p.item.includes("Vada Pav")) baseEstimate = 25;
                              if (p.item.includes("Idli")) baseEstimate = 35;
                              if (p.item.includes("Sandwich")) baseEstimate = 50;
                              if (p.item.includes("Pizza")) baseEstimate = 90;
                              if (p.item.includes("Biryani")) baseEstimate = 100;
                              if (p.item.includes("Coffee")) baseEstimate = 20;

                              const markup = Math.round(((p.price - baseEstimate) / baseEstimate) * 100);

                              return (
                                <div key={p.item + i} className="space-y-1">
                                  <div className="flex justify-between items-baseline text-xs">
                                    <span className="text-white font-medium">{p.item}</span>
                                    <div className="flex gap-2">
                                      <span className="text-slate-400 line-through">₹{baseEstimate}</span>
                                      <span className="font-bold text-emerald-400">₹{p.price}</span>
                                    </div>
                                  </div>
                                  {/* Progress bar visual indicator of markup */}
                                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden flex">
                                    <div className="bg-slate-700 h-full" style={{ width: `${Math.min(100, (baseEstimate / p.price) * 100)}%` }}></div>
                                    <div className="bg-rose-500 h-full flex-grow"></div>
                                  </div>
                                  <div className="flex justify-between text-[10px]">
                                    <span className="text-rose-400 font-mono font-medium flex items-center gap-0.5">
                                      🚨 {markup}% Markup
                                    </span>
                                    <span className="text-slate-400 italic font-mono">{p.issue}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Food Queue Hacks panel */}
                        <div className="md:col-span-2 space-y-4">
                          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                            <h5 className="text-xs uppercase tracking-widest font-mono text-emerald-400 font-semibold">
                              ⏰ Queue Timing Algorithms
                            </h5>
                            <p className="text-2xs text-slate-400 leading-relaxed">
                              Avoiding 30-minute bottlenecks that cost you entire middle Overs is a geometric science:
                            </p>
                            
                            <div className="space-y-2">
                              <div className="p-2 border border-rose-950 rounded bg-rose-950/20 text-xs">
                                <span className="font-bold text-rose-300 block">🛑 AVOID: Innings Break</span>
                                <span className="text-[11px] text-slate-300">Queue peaks at 42 mins. People push heavily, card readers stop working. Delay leads to missing key wickets.</span>
                              </div>
                              <div className="p-2 border border-emerald-950 rounded bg-emerald-950/20 text-xs">
                                <span className="font-bold text-emerald-300 block">✓ BEST TIME: 5th Over / 16th Over</span>
                                <span className="text-[11px] text-slate-300">Run to food corners when boundary counts decrease. Queue is under 4 mins.</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-amber-950/20 border border-amber-900/40 rounded-xl">
                            <span className="text-xs uppercase font-mono tracking-wider text-amber-300 font-bold block mb-1">
                              🫗 Drinking Water Advisory
                            </span>
                            <p className="text-2xs text-slate-300 leading-relaxed">
                              By stadium laws, water glasses are provided and servers cannot force you to buy bottled water inside if tap water exits are established. However, tap channels might run warm or dirty. Buy clean, sealed cups when starting each innings.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Stadium-specific Food Guidelines */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase text-slate-400">Specific Food Tips for {activeStadium.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {activeStadium.tips.food.map((tip, idx) => (
                            <div key={"food_tip_" + idx} className="p-3 rounded-lg bg-slate-900/45 text-xs text-slate-300 flex items-start gap-2 border border-slate-850">
                              <span className="text-emerald-400 text-xs mt-0.5">•</span>
                              <p className="leading-relaxed">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: SEATING BLOCKAGES & DUST RADAR */}
                  {activeTab === "seating" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Sightline Block / Worst Seating Zone radar */}
                        <div className="space-y-4">
                          <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                            💺 View & Seat blockages warnings
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Ticket vendors do not warn you if your stand level block falls behind a massive structural concrete column, player dugout, or safety boundary nets. Check this list first:
                          </p>

                          <div className="space-y-3">
                            {activeStadium.worstSeatingAreas.map((area, i) => (
                              <div key={area.standName + i} className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <strong className="text-xs text-slate-100">{area.standName}</strong>
                                  <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                                    area.impact === "High" 
                                      ? "bg-rose-950 text-rose-300 border border-rose-900/40" 
                                      : "bg-amber-950 text-amber-300 border border-amber-900/45"
                                  }`}>
                                    {area.impact} Hazard Impact
                                  </span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">{area.problem}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Seat Cleaning & Hygiene Hacks */}
                        <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl border border-slate-800 space-y-4">
                          <span className="text-xs uppercase font-mono tracking-wider text-emerald-400 font-bold block pb-1 border-b border-slate-800">
                            🧼 Dust & Hygiene Protocols
                          </span>
                          <p className="text-2xs text-slate-400 leading-relaxed">
                            Open stadiums like Feroz Shah Kotla (Delhi) or Narendra Modi Stadium accumulate layers of dry cement/charcoal dust due to local air conditions.
                          </p>

                          <ul className="space-y-3.5">
                            <li className="flex items-start gap-2.5 text-xs text-slate-300">
                              <div className="w-5 h-5 rounded-full bg-emerald-900/40 text-emerald-400 text-2xs flex items-center justify-center font-mono font-bold">1</div>
                              <div>
                                <strong className="text-white">The Newspaper Trick:</strong> Buy a ₹5 Hindi/English newspaper before passing security. Slide it past standard scans. Lay it on the chair to sit comfortably without running dirt/stains through pants.
                              </div>
                            </li>
                            <li className="flex items-start gap-2.5 text-xs text-slate-300">
                              <div className="w-5 h-5 rounded-full bg-emerald-900/40 text-emerald-400 text-2xs flex items-center justify-center font-mono font-bold">2</div>
                              <div>
                                <strong className="text-white">Dry Wet Wipes pack:</strong> Pack a 10-pack of sanitizing wet tissues inside pocket sleeves. You will need them to wipe plastic bucket chair armrests or face sweat.
                              </div>
                            </li>
                          </ul>

                          <div className="bg-amber-950/20 border border-amber-900/40 p-3 rounded-lg text-2xs text-amber-300">
                            <strong>🚫 Washroom Notice:</strong> Indian stadium washrooms can have high queues and muddy floor overflows after the mid-innings point. Visited them near the 8th over of each innings for optimum safety.
                          </div>
                        </div>
                      </div>

                      {/* Stadium General Seating Tips */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase text-slate-400">Specific Seating Tips for {activeStadium.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {activeStadium.tips.seating.map((tip, idx) => (
                            <div key={"seating_tip_" + idx} className="p-3 rounded-lg bg-slate-900/45 text-xs text-slate-300 flex items-start gap-2 border border-slate-850">
                              <span className="text-emerald-400 text-xs mt-0.5">•</span>
                              <p className="leading-relaxed">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: PARKING & TRANSIT SURGE CALCULATOR */}
                  {activeTab === "transit" && (
                    <div className="space-y-6">
                      <div className="border bg-slate-900/30 p-4 rounded-xl">
                        <h4 className="text-sm font-semibold text-white mb-1.5 flex items-center gap-2">
                          <Train className="w-4 h-4 text-emerald-400 animate-bounce" /> Indian Stadium Transit Surge & Hassle Predictor
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-4">
                          Indian transport systems scale rates to ridiculous dimensions when 50,000 sports fans exit stadium gates simultaneously at 11:30 PM. Slide distance parameters to see estimated cab surge logic vs Metro efficiency.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Calculator Controls */}
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-xs text-slate-300 flex justify-between">
                                <span>Requested Travel Distance:</span>
                                <span className="font-bold text-white font-mono">{cabDistance} Km</span>
                              </label>
                              <input
                                type="range"
                                min={1}
                                max={15}
                                step={1}
                                value={cabDistance}
                                onChange={(e) => setCabDistance(Number(e.target.value))}
                                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                              />
                              <div className="flex justify-between text-[10px] text-slate-500">
                                <span>1 Km</span>
                                <span>15 Km</span>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <label className="text-xs text-slate-300 block">Traffic Phase Status:</label>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setIsMatchOver(true)}
                                  className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                                    isMatchOver 
                                      ? "bg-rose-950 border-rose-600 text-white shadow-sm shadow-rose-950/20" 
                                      : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900"
                                  }`}
                                >
                                  🚨 Peak Exit (11:30 PM)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setIsMatchOver(false)}
                                  className={`flex-1 py-1 text-xs font-semibold rounded-lg border transition-all ${
                                    !isMatchOver 
                                      ? "bg-emerald-950 border-emerald-600 text-white" 
                                      : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900"
                                  }`}
                                >
                                  ⏳ Pre-Match Arrival
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Rate Comparison Outputs */}
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                            <div>
                              <h5 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">Estimated Cab / Auto Price:</h5>
                              <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-extrabold text-rose-400 font-mono">₹{calcTaxiSurge()}</span>
                                <span className="text-xs text-slate-400">({isMatchOver ? "4.5x Peak Surge Inside barricade" : "Standard fare"})</span>
                              </div>
                            </div>

                            <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-lg">
                              <h5 className="text-xs font-semibold text-emerald-400 mb-1 flex items-center gap-1">
                                🚇 Metro alternative:
                              </h5>
                              <div className="flex justify-between items-baseline text-xs text-slate-300">
                                <span>Ticket Price:</span>
                                <span className="text-emerald-300 font-bold font-mono">₹25 - ₹40 (Flat rate)</span>
                              </div>
                              <p className="text-[10px] text-slate-400 leading-relaxed mt-1.5">
                                **Recommendation:** Metro trains run until 11:30 PM/midnight on matchdays. You save an average hour of stagnant traffic congestion and ₹300-₹500.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* General parking instructions */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase text-slate-400">Specific Parking & transit tips for {activeStadium.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {activeStadium.tips.parking.map((tip, idx) => (
                            <div key={"parking_tip_" + idx} className="p-3 rounded-lg bg-slate-900/45 text-xs text-slate-300 flex items-start gap-2 border border-slate-850">
                              <span className="text-emerald-400 text-xs mt-0.5">•</span>
                              <p className="leading-relaxed">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 6: LIVE CROWD SOURCED EMERGENCY BOARD */}
                  {activeTab === "crowd" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        {/* Feed column */}
                        <div className="md:col-span-7 space-y-4">
                          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                            <div>
                              <h4 className="text-base font-bold text-white uppercase">Live Incident Radar Feed</h4>
                              <p className="text-[11px] text-slate-400">Real-time status warnings reported by fans inside the stands.</p>
                            </div>
                            <span className="text-xs py-1 px-2.5 bg-rose-600/10 border border-rose-900/30 text-rose-400 rounded-lg flex items-center gap-1 font-mono">
                              <span className="animate-pulse w-1.5 h-1.5 bg-rose-400 rounded-full"></span> LIVE STREAMING
                            </span>
                          </div>

                          <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-2">
                            {reports.filter(r => r.stadiumId === selectedStadiumId).length === 0 ? (
                              <div className="text-center py-12 text-slate-600 text-xs border border-dashed border-slate-800 rounded-lg">
                                No active reports right now. Be the first to report an issue in your stand!
                              </div>
                            ) : (
                              reports
                                .filter(r => r.stadiumId === selectedStadiumId)
                                .map((report) => (
                                  <div 
                                    key={report.id} 
                                    className={`p-4 rounded-xl border transition-all ${
                                      report.severity === "Critical" 
                                        ? "bg-rose-950/20 border-rose-900/50" 
                                        : report.severity === "High"
                                        ? "bg-amber-950/20 border-amber-900/50"
                                        : "bg-slate-900/50 border-slate-800"
                                    }`}
                                  >
                                    <div className="flex justify-between items-start gap-2 mb-1.5">
                                      <div>
                                        <div className="flex items-center gap-1.5">
                                          <span className="text-2xs uppercase tracking-widest font-mono font-bold text-slate-400">
                                            {report.stand}
                                          </span>
                                          <span className="text-slate-600 text-xs">•</span>
                                          <span className="text-slate-500 text-3xs font-mono">{report.timestamp}</span>
                                        </div>
                                        <h5 className="text-sm font-semibold text-white mt-1">{report.title}</h5>
                                      </div>
                                      <span className={`text-3xs px-2 py-0.5 rounded font-mono uppercase font-bold ${
                                        report.severity === "Critical" 
                                          ? "bg-rose-500 text-white" 
                                          : report.severity === "High"
                                          ? "bg-amber-500 text-slate-950"
                                          : "bg-slate-800 text-slate-300"
                                      }`}>
                                        {report.severity}
                                      </span>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed mb-3">{report.description}</p>
                                    
                                    <div className="flex justify-between items-center text-xs border-t border-slate-850/60 pt-2.5">
                                      <span className="text-slate-500 text-2xs uppercase font-mono">
                                        Category: <strong>{report.category}</strong>
                                      </span>
                                      
                                      <button 
                                        onClick={() => handleUpvote(report.id)}
                                        className="text-xs flex items-center gap-1 py-1 px-2.5 bg-slate-900 hover:bg-slate-850 rounded border border-slate-800 hover:border-slate-700 font-semibold text-slate-300 transition-colors"
                                      >
                                        <ThumbsUp className="w-3 h-3 text-emerald-400" />
                                        <span>Confirm / Upvote ({report.upvotes})</span>
                                      </button>
                                    </div>
                                  </div>
                                ))
                            )}
                          </div>
                        </div>

                        {/* Submit emergency report form */}
                        <div className="md:col-span-5 bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-4">
                          <div>
                            <h4 className="text-xs uppercase tracking-widest font-mono text-emerald-400 font-semibold mb-1">
                              ⚠️ Broadcast Stand Warning
                            </h4>
                            <p className="text-2xs text-slate-400 leading-relaxed">
                              Experienced a stadium problem just now? Post your observations below. Keep it strictly accurate.
                            </p>
                          </div>

                          {reportSuccess && (
                            <div className="p-2.5 rounded bg-emerald-950 border border-emerald-800 text-xs text-emerald-300">
                              {reportSuccess}
                            </div>
                          )}

                          <form onSubmit={handlePostReport} className="space-y-3">
                            <div className="space-y-1">
                              <label className="text-[11px] text-slate-300">Stand Name / Bay Block:</label>
                              <input
                                type="text"
                                required
                                value={newReportStand}
                                onChange={(e) => setNewReportStand(e.target.value)}
                                placeholder="e.g. Block L Row 12, West Stand"
                                className="w-full text-xs bg-slate-950 p-2 border border-slate-800 rounded outline-none focus:border-emerald-500 text-slate-100"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[11px] text-slate-300">Category:</label>
                                <select
                                  value={newReportCategory}
                                  onChange={(e: any) => setNewReportCategory(e.target.value)}
                                  className="w-full text-xs bg-slate-950 p-2 border border-slate-800 rounded outline-none focus:border-emerald-500 text-slate-100"
                                >
                                  <option value="Food & Water">Food & Water</option>
                                  <option value="Seating & Dirty Facilities">Sun & Cleanliness</option>
                                  <option value="Police & Entry Gates">Police Restrictions</option>
                                  <option value="Parking & Traffic">Parking & Traffic</option>
                                  <option value="Weather & Heat">Weather & Heat</option>
                                  <option value="General">General Problem</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[11px] text-slate-300">Severity:</label>
                                <select
                                  value={newReportSeverity}
                                  onChange={(e: any) => setNewReportSeverity(e.target.value)}
                                  className="w-full text-xs bg-slate-950 p-2 border border-slate-800 rounded outline-none focus:border-emerald-500 text-slate-100"
                                >
                                  <option value="Info">Low (Info)</option>
                                  <option value="Warning">Medium (Warning)</option>
                                  <option value="High">Severe (High)</option>
                                  <option value="Critical">Critical (SOSS)</option>
                                </select>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[11px] text-slate-300">Actionable Short Title:</label>
                              <input
                                type="text"
                                required
                                value={newReportTitle}
                                onChange={(e) => setNewReportTitle(e.target.value)}
                                placeholder="e.g. Broken tap at washroom 2"
                                className="w-full text-xs bg-slate-950 p-2 border border-slate-800 rounded outline-none focus:border-emerald-500 text-slate-100"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[11px] text-slate-300">Detail description:</label>
                              <textarea
                                required
                                rows={3}
                                value={newReportDesc}
                                onChange={(e) => setNewReportDesc(e.target.value)}
                                placeholder="Provide description on what fans entering this block right now should do."
                                className="w-full text-xs bg-slate-950 p-2 border border-slate-800 rounded outline-none focus:border-emerald-500 text-slate-100 resize-none animate-none"
                              />
                            </div>

                            <button
                              type="submit"
                              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs flex justify-center items-center gap-1 transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" /> Broadcast Live Warning
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 7: AI ADVISOR COACH */}
                  {activeTab === "ai" && (
                    <div className="space-y-5">
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-850">
                        <Sparkles className="w-5 h-5 text-emerald-400" />
                        <div>
                          <h4 className="text-base font-bold text-white uppercase">Insiders Stadium Survival Coach</h4>
                          <p className="text-[11px] text-slate-400">Ask any contextual questions about seats, weather boundaries, or police rules.</p>
                        </div>
                      </div>

                      {/* Chat Messages Log */}
                      <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-850 min-h-[300px] max-h-[400px] overflow-y-auto flex flex-col gap-2">
                        {chatMessages.map((msg, i) => (
                          <div 
                            key={i} 
                            className={`p-3 rounded-xl max-w-[85%] text-xs leading-relaxed ${
                              msg.sender === "user" 
                                ? "bg-emerald-600 text-slate-950 font-medium self-end"
                                : "bg-slate-950 text-slate-300 border border-slate-800 self-start"
                            }`}
                          >
                            {msg.sender === "ai" ? (
                              <div className="whitespace-pre-wrap prose prose-invert max-w-none text-slate-300">
                                {msg.text}
                              </div>
                            ) : (
                              msg.text
                            )}
                          </div>
                        ))}
                        {aiLoading && (
                          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-950 text-slate-450 border border-slate-850 text-xs self-start">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                            <span>Coach is analyzing local cop rules and stadium blueprints...</span>
                          </div>
                        )}
                      </div>

                      {/* Quick Predefined Questions */}
                      <div>
                        <p className="text-[11px] font-mono uppercase text-slate-550 mb-2">Or select a quick tactical query:</p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleAskAI("What hacks are there to protect my phone from battery drainage since power banks are banned?")}
                            className="text-xs py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-white transition-all text-left"
                          >
                            🔋 Power bank ban survival tips
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAskAI(`Where are the best metro transfer points for ${activeStadium.name}?`)}
                            className="text-xs py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-white transition-all text-left"
                          >
                            🚇 Metro transfer coordinates
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAskAI(`How messy are the seats and toilets in ${activeStadium.city}?`)}
                            className="text-xs py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-white transition-all text-left"
                          >
                            🚽 Seat & toilet cleaning hacks
                          </button>
                        </div>
                      </div>

                      {/* Custom Input */}
                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          value={customQuery}
                          onChange={(e) => setCustomQuery(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
                          placeholder="Ask anything (e.g. 'Is helmet locker available outside Chinnaswamy?')"
                          className="flex-1 bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button
                          onClick={() => handleAskAI()}
                          disabled={aiLoading}
                          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 font-bold py-2.5 px-4 rounded-lg text-xs transition-all flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" /> Speak
                        </button>
                      </div>

                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Core Warning Disclaimer Footer inside content layout */}
          <div className="mt-2 text-2xs text-slate-500 flex items-start gap-1.5 leading-relaxed bg-slate-950/25 p-3 rounded-xl border border-slate-850/50">
            <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 select-none mt-0.5" />
            <span>
              Disclaimer: The information compiled here represents authentic crowd experiences, typical state police regulations, and historical sports stadium challenges across India. Match security levels are fluid and can fluctuate immediately under dynamic local commissioner order notes. Always follow commands of live on-duty police staff on match days.
            </span>
          </div>

        </div>

      </div>

      {/* Main Footer branding */}
      <footer className="bg-slate-950 border-t border-slate-850 py-4 text-center mt-auto z-10">
        <p className="text-slate-500 text-xs font-mono select-none">
          Stadium Survival Hub • Made for cricket lovers facing tough queues, scorching heat and police locks in India.
        </p>
      </footer>

    </div>
  );
}
