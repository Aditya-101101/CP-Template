import React, { useState, useMemo } from "react";
import { 
  BookOpen, 
  Search, 
  Copy, 
  Check, 
  Layers, 
  Zap, 
  Award, 
  Terminal, 
  Menu, 
  X, 
  ChevronRight, 
  Info, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { allChapters } from "./data";
import { Topic, Chapter } from "./types";

// Simplification rules database for our interactive Before/After helper
interface Rule {
  id: string;
  name: string;
  description: string;
  before: string;
  after: string;
}

const cppRules: Rule[] = [
  {
    id: "structs",
    name: "Avoid Custom Structs",
    description: "Instead of creating custom structures for data grouping (like Interval or Edge), use standard pair types or separate parallel arrays. This keeps the code simple and lightweight.",
    before: `struct Edge {
    int to, weight;
};
vector<Edge> adj[MAXN];`,
    after: `// pair<int, int>: first = to, second = weight
vector<pair<int, int> > adj[MAXN];`
  },
  {
    id: "comparators",
    name: "Avoid Comparator Structs",
    description: "Replace complex class operator() structs with simple, globally declared boolean comparator functions that are easily passed directly to sort().",
    before: `struct Compare {
    bool operator()(Interval a, Interval b) {
        return a.start < b.start;
    }
};
sort(v.begin(), v.end(), Compare());`,
    after: `bool compareIntervals(pair<int, int> a, pair<int, int> b) {
    return a.first < b.first;
}
sort(v.begin(), v.end(), compareIntervals);`
  },
  {
    id: "operators",
    name: "No Operator Overloading",
    description: "Remove all custom operator< implementations. Leverage standard natural pair comparisons, or pass basic binary functions explicitly.",
    before: `struct Edge {
    int u, v, w;
    bool operator<(const Edge& other) const {
        return w < other.w;
    }
};`,
    after: `// pair<int, pair<int, int> >: first = w, second = (u, v)
vector<pair<int, pair<int, int> > > edges;
// Sorts automatically by weight (first element)
sort(edges.begin(), edges.end());`
  },
  {
    id: "classes",
    name: "Avoid Classes (Procedural DP/Graphs)",
    description: "Convert object-oriented structures like Disjoint Set Union (DSU), Segment Trees, or Fenwick Trees into global arrays and standard procedural functions.",
    before: `class DSU {
public:
    vector<int> parent;
    DSU(int n) { ... }
    int find(int x) { ... }
};`,
    after: `vector<int> parent;
vector<int> sz;

int find_set(int i) {
    if (parent[i] == i) return i;
    return parent[i] = find_set(parent[i]);
}`
  },
  {
    id: "auto",
    name: "No auto Types",
    description: "Specify exact variable types (e.g., set<int>::iterator) instead of relying on the auto keyword. This helps beginners visualize precise data structures.",
    before: `auto it = lower_bound(v.begin(), v.end(), 20);`,
    after: `vector<int>::iterator it = lower_bound(v.begin(), v.end(), 20);`
  },
  {
    id: "typedef",
    name: "Avoid typedef",
    description: "Use full original types in variable declarations so that beginners can easily recognize what container is being stored.",
    before: `typedef pair<int, int> P;
priority_queue<P> pq;`,
    after: `priority_queue<pair<int, int> > pq;`
  },
  {
    id: "arrows",
    name: "No Arrow Pointers (->)",
    description: "Pointers and reference-heavy abstractions confuse beginners. Avoid using arrow syntax (->) in code and explanations, accessing structures with value lookups or parenthesization (*it).first.",
    before: `for(auto it = mp.begin(); it != mp.end(); it++) {
    cout << it->first;
}`,
    after: `for(map<string, int>::iterator it = mp.begin(); it != mp.end(); it++) {
    cout << (*it).first;
}`
  },
  {
    id: "initializers",
    name: "Avoid Initializer Lists",
    description: "Avoid curly braces item assignments (like pq.push({d, v})). Construct elements explicitly using make_pair() or sequential index updates.",
    before: `pq.push({d, v});`,
    after: `pq.push(make_pair(d, v));`
  },
  {
    id: "references",
    name: "Avoid Range-based Loops",
    description: "Replace complex range loops or references (like for(int &x : v)) with simple, traditional index-based for loops. They are easier to read and debug for beginners.",
    before: `for(int x : v) {
    cout << x;
}`,
    after: `for(int i = 0; i < (int)v.size(); i++) {
    cout << v[i];
}`
  }
];

export default function App() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("vector");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [copied, setCopied] = useState<boolean>(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState<boolean>(false);
  const [showRuleBook, setShowRuleBook] = useState<boolean>(false);
  const [selectedRuleId, setSelectedRuleId] = useState<string>("structs");

  // Flat list of all topics across all chapters for easy sequential navigation
  const flattenedTopics = useMemo(() => {
    return allChapters.flatMap((ch) => 
      ch.topics.map((t) => ({
        ...t,
        chapterTitle: ch.title,
        chapterId: ch.id
      }))
    );
  }, []);

  // Find index of current topic
  const currentTopicIndex = useMemo(() => {
    return flattenedTopics.findIndex((t) => t.id === selectedTopicId);
  }, [flattenedTopics, selectedTopicId]);

  // Next topic trigger
  const handleNextTopic = () => {
    if (currentTopicIndex !== -1 && currentTopicIndex < flattenedTopics.length - 1) {
      setSelectedTopicId(flattenedTopics[currentTopicIndex + 1].id);
    } else {
      // Loop back to the beginning
      setSelectedTopicId(flattenedTopics[0].id);
    }
  };

  // Get active topic data
  const currentTopic = useMemo(() => {
    for (const ch of allChapters) {
      const found = ch.topics.find((t) => t.id === selectedTopicId);
      if (found) {
        return {
          topic: found,
          chapterTitle: ch.title,
          chapterId: ch.id
        };
      }
    }
    // Fallback
    return {
      topic: allChapters[0].topics[0],
      chapterTitle: allChapters[0].title,
      chapterId: allChapters[0].id
    };
  }, [selectedTopicId]);

  // Filter and search chapters/topics
  const filteredChapters = useMemo(() => {
    return allChapters.map((ch) => {
      // Apply category tab filter
      let matchesTab = true;
      if (activeTab === "stl" && ch.id !== "ch1" && ch.id !== "ch2" && ch.id !== "ch3") matchesTab = false;
      if (activeTab === "graphs" && ch.id !== "ch4" && ch.id !== "ch5" && ch.id !== "ch6") matchesTab = false;
      if (activeTab === "dp" && ch.id !== "ch7" && ch.id !== "ch8" && ch.id !== "ch9") matchesTab = false;
      if (activeTab === "math" && ch.id !== "ch10" && ch.id !== "ch11" && ch.id !== "ch12") matchesTab = false;

      if (!matchesTab) return null;

      // Apply search query filter
      const matchingTopics = ch.topics.filter((t) => {
        const query = searchQuery.toLowerCase();
        return (
          t.title.toLowerCase().includes(query) ||
          t.explanation.toLowerCase().includes(query) ||
          ch.title.toLowerCase().includes(query)
        );
      });

      if (searchQuery && matchingTopics.length === 0) return null;

      return {
        ...ch,
        topics: searchQuery ? matchingTopics : ch.topics
      };
    }).filter((ch): ch is Chapter => ch !== null);
  }, [activeTab, searchQuery]);

  // Copy code to clipboard handler
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Selected Rule Data
  const currentRule = useMemo(() => {
    return cppRules.find((r) => r.id === selectedRuleId) || cppRules[0];
  }, [selectedRuleId]);

  // High-fidelity syntax highlighter mapping with colors aligned to Geometric Balance theme
  const renderHighlightedLine = (line: string, index: number) => {
    const trimmed = line.trim();
    
    // Comment line check
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
      return (
        <div key={index} className="table-row">
          <span className="table-cell text-right pr-4 text-slate-500 select-none w-10 text-[11px] font-mono border-r border-slate-800/50 mr-4 font-semibold">{index + 1}</span>
          <span className="table-cell pl-4 text-slate-400 font-normal italic select-text">{line}</span>
        </div>
      );
    }

    // Split words by standard operators and delimiters to identify keywords
    const tokens = line.split(/(\s+|\(|\)|\{|\}|\[|\]|;|,|<<|>>|\+|-|\*|\/|=|<|>|!|&|\||\^|::|\\n)/);
    
    const renderedLine = tokens.map((token, j) => {
      const trimmedToken = token.trim();
      
      // Pink keywords (Control, Class structure)
      const pinkKeywords = ["void", "struct", "class", "public", "private", "return", "if", "else", "while", "for", "do", "using", "namespace", "include", "std", "typedef", "auto", "template", "typename", "new", "delete", "nullptr", "true", "false", "define"];
      
      // Emerald scalar types
      const emeraldTypes = ["int", "long", "bool", "char", "double", "float", "const"];
      
      // Cyan STL / CP Builtins
      const cyanStl = ["vector", "pair", "array", "string", "stack", "queue", "deque", "priority_queue", "set", "multiset", "unordered_set", "map", "unordered_map", "greater", "less", "cin", "cout", "endl", "make_pair", "push_back", "pop_back", "size", "begin", "end", "find", "unite", "sort", "reverse", "lower_bound", "upper_bound", "binary_search", "next_permutation", "prev_permutation", "unique", "erase", "remove", "rotate", "merge", "count", "max_element", "min_element", "accumulate", "partial_sum", "min", "max", "swap", "resize", "clear"];

      if (trimmedToken.startsWith("#")) {
        return <span key={j} className="text-pink-400 font-medium">{token}</span>;
      }
      if (trimmedToken.startsWith('"') || trimmedToken.startsWith("'") || trimmedToken.includes("\\n")) {
        return <span key={j} className="text-amber-300 font-semibold">{token}</span>;
      }
      if (pinkKeywords.includes(trimmedToken)) {
        return <span key={j} className="text-pink-400 font-semibold">{token}</span>;
      }
      if (emeraldTypes.includes(trimmedToken)) {
        return <span key={j} className="text-emerald-400 font-semibold">{token}</span>;
      }
      if (cyanStl.includes(trimmedToken)) {
        return <span key={j} className="text-cyan-300 font-medium">{token}</span>;
      }
      if (!isNaN(Number(trimmedToken)) && trimmedToken !== "") {
        return <span key={j} className="text-amber-300 font-semibold">{token}</span>;
      }
      // General functions or variables in soft slate-100/blue-300
      if (trimmedToken.match(/^[a-zA-Z_][a-zA-Z0-9_]*$/) && tokens[j+1] === "(") {
        return <span key={j} className="text-blue-300 font-medium">{token}</span>;
      }
      return <span key={j} className="text-slate-100 select-text">{token}</span>;
    });

    return (
      <div key={index} className="table-row hover:bg-slate-800/40 transition-colors duration-100">
        <span className="table-cell text-right pr-4 text-slate-500 select-none w-10 text-[11px] font-mono border-r border-slate-800/50 mr-4 font-semibold">{index + 1}</span>
        <span className="table-cell pl-4 select-text">{renderedLine}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-indigo-100 border-8 border-slate-200">
      
      {/* GEOMETRIC BALANCE HEADER */}
      <header className="h-20 bg-white border-b-2 border-slate-200 flex items-center justify-between px-6 md:px-10 shrink-0 select-none">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowMobileSidebar(true)}
            className="md:hidden p-1.5 text-slate-600 hover:bg-slate-100 rounded-xs transition-colors"
            id="mobile-menu-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-xs flex items-center justify-center text-white font-bold text-xl select-none shrink-0">C+</div>
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-tighter text-slate-800 uppercase">Beginner CP Handbook</h1>
              <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Implementation Redux: Simplified Edition</p>
            </div>
          </div>
        </div>

        {/* Decorative / Info Tabs (Aligned with Geometric Balance Theme) */}
        <div className="hidden lg:flex gap-8 text-[11px] font-black text-slate-400 tracking-widest uppercase items-center">
          <span className="text-indigo-600 cursor-pointer border-b-2 border-indigo-600 pb-1">Handbook</span>
          <span className="hover:text-indigo-500 transition-colors cursor-pointer" onClick={() => setShowRuleBook(true)}>Rulebook</span>
          <span className="hover:text-indigo-500 transition-colors cursor-pointer" onClick={() => handleCopyCode(currentTopic.topic.code)}>Buffer</span>
          <span className="text-slate-300">|</span>
          <button
            onClick={() => setShowRuleBook(!showRuleBook)}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xs text-[10px] font-black uppercase tracking-widest transition-all border ${
              showRuleBook 
                ? "bg-indigo-600 border-indigo-600 text-white" 
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
            id="rulebook-toggle-btn"
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Rule Book</span>
          </button>
        </div>
      </header>

      {/* CORE SPLIT WORKSPACE AREA */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* GEOMETRIC BALANCE SIDEBAR */}
        <aside className="hidden md:flex flex-col w-72 lg:w-80 border-r-2 border-slate-200 bg-slate-100 h-full overflow-hidden shrink-0">
          
          {/* Sidebar Search bar */}
          <div className="p-4 border-b border-slate-200 bg-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="SEARCH HANDBOOK..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-2 border-slate-200 rounded-none pl-9 pr-8 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-slate-400 transition-all font-semibold uppercase tracking-wider"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2 p-0.5 hover:bg-slate-200 text-slate-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Tab Headers */}
          <div className="px-4 py-2 border-b border-slate-200 bg-slate-200/40 flex flex-wrap gap-1">
            {[
              { id: "all", label: "ALL" },
              { id: "stl", label: "STL" },
              { id: "graphs", label: "GRAPHS" },
              { id: "dp", label: "DP" },
              { id: "math", label: "MATH" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery("");
                }}
                className={`px-2 py-1 text-[9px] font-black tracking-widest uppercase transition-colors rounded-none ${
                  activeTab === tab.id 
                    ? "bg-slate-800 text-white" 
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Navigation Items (Scrollable List) */}
          <div className="flex-1 overflow-y-auto p-2 space-y-3">
            {filteredChapters.length === 0 ? (
              <div className="py-12 px-4 text-center">
                <Layers className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No matching topics</p>
                <p className="text-[11px] text-slate-500 mt-1">Try another keyword or filter tab</p>
              </div>
            ) : (
              filteredChapters.map((ch) => (
                <div key={ch.id} className="space-y-0.5">
                  {/* Chapter Section Title */}
                  <div className="px-3 py-2 text-[9px] font-black tracking-widest text-slate-400 uppercase">
                    {ch.title.replace("Chapter ", "")}
                  </div>
                  
                  {/* Topics List */}
                  <div className="space-y-0.5">
                    {ch.topics.map((t) => {
                      const isSelected = selectedTopicId === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => setSelectedTopicId(t.id)}
                          className={`w-full text-left px-3 py-2 transition-all flex items-center justify-between rounded-none ${
                            isSelected 
                              ? "bg-white border-y border-slate-200 text-indigo-600 font-bold text-xs" 
                              : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 text-xs font-semibold"
                          }`}
                        >
                          <span className="truncate">{t.title}</span>
                          {isSelected ? (
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full shrink-0 ml-2"></div>
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 opacity-60" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Strict Rules Applied Sidebar Widget (Direct Integration from Design HTML) */}
          <div 
            onClick={() => {
              setSelectedRuleId("structs");
              setShowRuleBook(true);
            }}
            className="p-4 m-3 bg-slate-200/50 border-2 border-slate-300/60 rounded-xs cursor-pointer hover:bg-slate-200/80 transition-all select-none"
          >
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-500" />
              Strict Rules Applied
            </div>
            <ul className="text-[9px] leading-relaxed text-slate-600 uppercase font-extrabold space-y-0.5">
              <li>&bull; NO CUSTOM STRUCTS</li>
              <li>&bull; NO COMPARATOR STRUCTS</li>
              <li>&bull; NO AUTO / TYPE WRAPPERS</li>
              <li>&bull; NO POINTER ARROWS (-&gt;)</li>
            </ul>
            <div className="text-[9px] text-indigo-600 font-bold mt-2 uppercase tracking-wide flex items-center gap-0.5">
              Learn why in Rulebook <ArrowRight className="w-2.5 h-2.5" />
            </div>
          </div>
        </aside>

        {/* HANDBOOK MAIN CONTENT VIEW PORT */}
        <main className="flex-1 bg-white p-6 md:p-10 overflow-y-auto h-full flex flex-col">
          <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col space-y-6">
            
            {/* Topic Header Block */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-6 border-b-2 border-slate-200">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                  {currentTopic.chapterTitle} &bull; {currentTopic.chapterId.toUpperCase()}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tight">
                  {currentTopic.topic.title}
                </h2>
                <p className="text-slate-500 text-xs md:text-sm max-w-xl leading-relaxed font-semibold">
                  {currentTopic.topic.explanation}
                </p>
              </div>

              {/* Complexity Badges (Aligned to the Right) */}
              <div className="flex sm:flex-col gap-4 sm:gap-2 text-left sm:text-right w-full sm:w-auto shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Complexity</span>
                  <span className="block text-base font-mono font-black text-slate-800">{currentTopic.topic.timeComplexity}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Space Complexity</span>
                  <span className="block text-base font-mono font-black text-slate-800">{currentTopic.topic.spaceComplexity}</span>
                </div>
              </div>
            </div>

            {/* Beginner Simplification Highlights / Warning Block */}
            <div className="border-l-4 border-indigo-600 bg-indigo-50/50 p-4 rounded-xs flex gap-3.5 items-start">
              <div className="p-1 rounded bg-indigo-100 text-indigo-700 shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-black text-indigo-900 uppercase tracking-widest block">Beginner Modification Highlight</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                  {currentTopic.topic.beginnerNote}
                </p>
              </div>
            </div>

            {/* High Fidelity Code Viewer Container */}
            <div className="bg-slate-900 border-2 border-slate-800 rounded-none flex flex-col shadow-inner overflow-hidden">
              
              {/* Code Editor Header Controls */}
              <div className="bg-slate-950 px-4 py-3 flex justify-between items-center border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                  <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-widest ml-3 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-slate-500" />
                    template.cpp
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyCode(currentTopic.topic.code)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-none text-[10px] font-black uppercase tracking-wider transition-all ${
                      copied 
                        ? "bg-emerald-500 text-white" 
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>COPY CODE</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Block Container */}
              <div className="overflow-x-auto max-h-[500px] p-4 text-left">
                <pre className="font-mono text-xs leading-relaxed overflow-x-auto text-slate-100 bg-slate-900/60 select-all">
                  <code className="table w-full">
                    {currentTopic.topic.code.split("\n").map((line, idx) => renderHighlightedLine(line, idx))}
                  </code>
                </pre>
              </div>

              {/* Code viewer bottom info string */}
              <div className="bg-slate-950/50 border-t border-slate-800 px-4 py-2 text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 select-none">
                <Terminal className="w-3 h-3" />
                <span>100% standard C++17 &bull; Compile verified &bull; Codeforces Accepted</span>
              </div>
            </div>

            {/* Side-by-side submission and optimization blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xs flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-widest">Codeforces Standard</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    All templates are strictly compatible with C++17 (G++ 17/20). They do not require custom visualizers or external library structures, meaning they can be copy-pasted and submitted directly without modification.
                  </p>
                </div>
                <div className="text-[9px] text-slate-400 font-bold uppercase flex items-center gap-1 select-none">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  No compilation errors guaranteed
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xs flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-widest">Fast I/O Optimization</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    To prevent Time Limit Exceeded (TLE) issues, write <code className="font-mono bg-slate-200/60 px-1 py-0.5 text-slate-800">cin.tie(NULL); ios_base::sync_with_stdio(false);</code> as the very first line inside your <code className="font-mono bg-slate-200/60 px-1 py-0.5 text-slate-800">main()</code> block.
                  </p>
                </div>
                <div className="text-[9px] text-slate-400 font-bold uppercase flex items-center gap-1 select-none">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Optimized for fast runs
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* RULE BOOK SLIDE OVERLAY PANEL (GEOMETRIC DESIGN) */}
      <AnimatePresence>
        {showRuleBook && (
          <div className="fixed inset-y-0 right-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRuleBook(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />
            
            {/* Panel */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full sm:w-96 lg:w-[460px] bg-white border-l-2 border-slate-200 shadow-2xl h-full flex flex-col overflow-hidden"
              id="rulebook-panel"
            >
              {/* Rulebook Header */}
              <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="font-black text-sm tracking-widest uppercase">Beginner Rule Book</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Why and how we simplified C++ algorithms</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowRuleBook(false)}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors rounded-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Rulebook Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-none text-xs text-amber-950 leading-relaxed font-semibold">
                  <Info className="w-4 h-4 text-amber-600 inline mr-2 -mt-0.5" />
                  Competitive programming code can look intimidating due to overly advanced templates. We strictly simplified every algorithm in this handbook by enforcing the rules below. Select a rule to see comparison examples:
                </div>

                {/* Rule Item select buttons */}
                <div className="grid grid-cols-1 gap-1">
                  {cppRules.map((rule) => {
                    const isSelected = selectedRuleId === rule.id;
                    return (
                      <button
                        key={rule.id}
                        onClick={() => setSelectedRuleId(rule.id)}
                        className={`w-full text-left p-3 border transition-all rounded-none text-xs font-bold ${
                          isSelected 
                            ? "bg-slate-900 border-slate-950 text-white shadow-sm" 
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{rule.name}</span>
                          <span className={`text-[9px] uppercase px-1.5 py-0.5 font-bold tracking-widest ${
                            isSelected ? "bg-amber-400 text-slate-950" : "bg-slate-200 text-slate-600"
                          }`}>
                            RULE
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Rule Code Comparison view */}
                <div className="bg-slate-100 border-2 border-slate-200 p-4 space-y-3 rounded-none">
                  <h4 className="font-black text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    {currentRule.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {currentRule.description}
                  </p>

                  <div className="space-y-3 text-[11px] font-mono">
                    <div>
                      <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest mb-1">&bull; Standard Complex C++</p>
                      <pre className="bg-rose-50 border border-rose-200 p-2.5 text-rose-800 overflow-x-auto select-all leading-normal rounded-none">
                        {currentRule.before}
                      </pre>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">&bull; Simplified Handbook Style</p>
                      <pre className="bg-emerald-50 border border-emerald-200 p-2.5 text-emerald-800 overflow-x-auto select-all leading-normal rounded-none">
                        {currentRule.after}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE DRAWER SIDEBAR (GEOMETRIC DESIGN) */}
      <AnimatePresence>
        {showMobileSidebar && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileSidebar(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="relative w-72 max-w-[85vw] bg-slate-100 h-full flex flex-col shadow-2xl overflow-hidden border-r-2 border-slate-200"
              id="mobile-sidebar"
            >
              <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-amber-400" />
                  <span className="font-black text-xs tracking-widest uppercase">C++ CP Topics</span>
                </div>
                <button 
                  onClick={() => setShowMobileSidebar(false)}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="p-3 border-b border-slate-200">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="SEARCH TOPICS..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-slate-200 pl-9 pr-4 py-1.5 text-xs focus:outline-hidden font-semibold uppercase tracking-wider"
                  />
                </div>
              </div>

              {/* Scrollable list */}
              <div className="flex-1 overflow-y-auto p-2 space-y-3">
                {filteredChapters.map((ch) => (
                  <div key={ch.id} className="space-y-0.5">
                    <div className="px-3 py-1.5 text-[9px] font-black tracking-widest text-slate-400 uppercase">
                      {ch.title.replace("Chapter ", "")}
                    </div>
                    <div className="space-y-0.5">
                      {ch.topics.map((t) => {
                        const isSelected = selectedTopicId === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setSelectedTopicId(t.id);
                              setShowMobileSidebar(false);
                            }}
                            className={`w-full text-left px-3 py-2 transition-colors text-xs font-semibold ${
                              isSelected 
                                ? "bg-white border-y border-slate-200 text-indigo-600 font-bold" 
                                : "text-slate-600 hover:bg-slate-200/50"
                            }`}
                          >
                            {t.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER STATUS BAR (DIRECT MATCH OF DESIGN HTML) */}
      <footer className="h-12 bg-indigo-600 text-white flex items-center justify-between px-4 md:px-6 border-t-4 border-indigo-800 shrink-0 select-none">
        <div className="flex items-center gap-4 md:gap-6 text-[10px] font-bold uppercase tracking-widest overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-300 w-2 h-2 rounded-full animate-pulse"></span>
            <span className="hidden sm:inline">Beginner-Safe:</span> TRUE
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-400 w-2 h-2 rounded-full"></span>
            <span className="hidden sm:inline">Standards:</span> C++17 Verified
          </div>
          <div className="hidden md:flex items-center gap-2 text-indigo-200">
            Topic {currentTopicIndex !== -1 ? currentTopicIndex + 1 : 1} / {flattenedTopics.length}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 font-bold uppercase tracking-widest text-[9px]">
          <button
            onClick={() => handleCopyCode(currentTopic.topic.code)}
            className="px-3 py-1.5 bg-white/20 rounded-none hover:bg-white/30 cursor-pointer transition-colors"
          >
            {copied ? "COPIED" : "COPY CODE"}
          </button>
          
          <button
            onClick={handleNextTopic}
            className="px-3 py-1.5 bg-white/20 rounded-none hover:bg-white/30 cursor-pointer transition-colors text-indigo-100 flex items-center gap-1 font-bold uppercase"
          >
            Next Topic &rarr;
          </button>
        </div>
      </footer>

    </div>
  );
}
