import { Chapter } from "./types";

export const chapters4to6: Chapter[] = [
  {
    id: "ch4",
    title: "Chapter 4 : Binary Search",
    topics: [
      {
        id: "std_binary_search",
        title: "Standard Binary Search",
        explanation: "Efficient algorithm to find a target value within a sorted array by repeatedly dividing the search interval in half.",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Written as a standard standalone helper function without auto or templates.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int binary_search_idx(const vector<int>& a, int target) {
    int low = 0, high = (int)a.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> a;
    a.push_back(1);
    a.push_back(3);
    a.push_back(5);
    a.push_back(7);
    a.push_back(9);
    
    cout << binary_search_idx(a, 7) << "\\n";
    return 0;
}`
      },
      {
        id: "first_occurrence",
        title: "First Occurrence",
        explanation: "Locates the index of the first occurrence of a target in a sorted array containing duplicates.",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses a temporary variable 'ans' to track the leftmost index match.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int find_first(const vector<int>& a, int target) {
    int low = 0, high = (int)a.size() - 1;
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) {
            ans = mid;
            high = mid - 1; // Keep looking left
        } else if (a[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    vector<int> a;
    a.push_back(1);
    a.push_back(2);
    a.push_back(2);
    a.push_back(2);
    a.push_back(3);
    a.push_back(4);
    
    cout << find_first(a, 2) << "\\n"; // Output: 1
    return 0;
}`
      },
      {
        id: "last_occurrence",
        title: "Last Occurrence",
        explanation: "Locates the index of the last occurrence of a target in a sorted array containing duplicates.",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses a temporary variable 'ans' to track the rightmost index match.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int find_last(const vector<int>& a, int target) {
    int low = 0, high = (int)a.size() - 1;
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) {
            ans = mid;
            low = mid + 1; // Keep looking right
        } else if (a[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    vector<int> a;
    a.push_back(1);
    a.push_back(2);
    a.push_back(2);
    a.push_back(2);
    a.push_back(3);
    a.push_back(4);
    
    cout << find_last(a, 2) << "\\n"; // Output: 3
    return 0;
}`
      },
      {
        id: "bs_on_answer",
        title: "Binary Search on Answer",
        explanation: "Finds the optimal parameter in a monotonic search space. Used when directly computing the answer is difficult, but verifying a potential solution is fast.",
        timeComplexity: "O(log(Range) * PredicateTime)",
        spaceComplexity: "O(1)",
        beginnerNote: "Fully standalone predicate check function with no structural abstractions.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// Monotonic predicate: e.g., can we achieve sum 'val' with 'k' elements?
bool check(long long mid, int n, int k, const vector<int>& a) {
    int count = 0;
    for(int i = 0; i < n; i++) {
        if (a[i] <= mid) {
            count++;
        }
    }
    return count >= k;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    long long low = 0, high = 2e9; // Define search range
    long long ans = high;
    
    while (low <= high) {
        long long mid = low + (high - low) / 2;
        if (check(mid, n, k, a)) {
            ans = mid;
            high = mid - 1; // Try to minimize
        } else {
            low = mid + 1;
        }
    }
    
    cout << ans << "\\n";
    return 0;
}`
      }
    ]
  },
  {
    id: "ch5",
    title: "Chapter 5 : Stack & Queue Problems",
    topics: [
      {
        id: "monotonic_stack",
        title: "Monotonic Stack",
        explanation: "Maintains elements of a stack in a strictly increasing or decreasing order to process nearest larger/smaller queries.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Simple, highly focused implementation tracking array heights.",
        code: `#include <iostream>
#include <vector>
#include <stack>

using namespace std;

int main() {
    // Example: Maintain a strictly increasing stack
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    stack<int> st;
    for(int i = 0; i < n; i++) {
        while(!st.empty() && st.top() >= a[i]) {
            st.pop();
        }
        st.push(a[i]);
    }
    
    return 0;
}`
      },
      {
        id: "monotonic_queue",
        title: "Monotonic Queue (Sliding Window Maximum)",
        explanation: "Maintains indices in a deque in a strictly decreasing value order. Front of the queue is always the window maximum.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(K)",
        beginnerNote: "Simple deque usage indexing elements with standard conditions.",
        code: `#include <iostream>
#include <vector>
#include <deque>

using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    deque<int> dq; // stores indices
    for(int i = 0; i < n; i++) {
        // 1. Remove indices out of current window [i-k+1, i]
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        
        // 2. Maintain monotonic decreasing property (for maximum)
        while(!dq.empty() && a[dq.back()] <= a[i]) {
            dq.pop_back();
        }
        
        dq.push_back(i);
        
        // 3. Front is the maximum index for current window
        if (i >= k - 1) {
            cout << a[dq.front()] << " ";
        }
    }
    cout << "\\n";
    
    return 0;
}`
      },
      {
        id: "next_greater_element",
        title: "Next Greater Element",
        explanation: "Finds the first element to the right that is strictly larger than the current element.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Swaps range loops for standard index loops when printing results.",
        code: `#include <iostream>
#include <vector>
#include <stack>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    vector<int> nge(n, -1);
    stack<int> st; // stores indices
    
    for(int i = 0; i < n; i++) {
        while(!st.empty() && a[st.top()] < a[i]) {
            nge[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    
    for(int i = 0; i < n; i++) {
        cout << nge[i] << " ";
    }
    cout << "\\n";
    return 0;
}`
      },
      {
        id: "next_smaller_element",
        title: "Next Smaller Element",
        explanation: "Finds the first element to the right that is strictly smaller than the current element.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Calculates rightward smaller matches using simple integer indexing.",
        code: `#include <iostream>
#include <vector>
#include <stack>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    vector<int> nse(n, -1);
    stack<int> st;
    
    for(int i = 0; i < n; i++) {
        while(!st.empty() && a[st.top()] > a[i]) {
            nse[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    
    for(int i = 0; i < n; i++) {
        cout << nse[i] << " ";
    }
    cout << "\\n";
    return 0;
}`
      },
      {
        id: "stock_span",
        title: "Stock Span",
        explanation: "Calculates the number of consecutive days prior to today where the stock price was less than or equal to today's price.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Simple stack-driven day calculation with no range-based loops.",
        code: `#include <iostream>
#include <vector>
#include <stack>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> price(n);
    for(int i = 0; i < n; i++) cin >> price[i];
    
    vector<int> span(n);
    stack<int> st; // stores indices
    
    for(int i = 0; i < n; i++) {
        while(!st.empty() && price[st.top()] <= price[i]) {
            st.pop();
        }
        
        if (st.empty()) {
            span[i] = i + 1;
        } else {
            span[i] = i - st.top();
        }
        
        st.push(i);
    }
    
    for(int i = 0; i < n; i++) {
        cout << span[i] << " ";
    }
    cout << "\\n";
    return 0;
}`
      },
      {
        id: "largest_rectangle_histogram",
        title: "Largest Rectangle in Histogram",
        explanation: "Finds the maximum rectangular area in a histogram using a monotonic stack to resolve wider continuous boundaries.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Maintains a compact layout using stack indices.",
        code: `#include <iostream>
#include <vector>
#include <stack>
#include <algorithm>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> h(n);
    for(int i = 0; i < n; i++) cin >> h[i];
    
    stack<int> st;
    long long max_area = 0;
    
    for(int i = 0; i <= n; i++) {
        long long current_h;
        if (i == n) {
            current_h = 0;
        } else {
            current_h = h[i];
        }
        
        while(!st.empty() && h[st.top()] >= current_h) {
            long long height = h[st.top()];
            st.pop();
            int width;
            if (st.empty()) {
                width = i;
            } else {
                width = i - st.top() - 1;
            }
            max_area = max(max_area, height * width);
        }
        st.push(i);
    }
    
    cout << max_area << "\\n";
    return 0;
}`
      },
      {
        id: "balanced_parentheses",
        title: "Balanced Parentheses",
        explanation: "Validates if brackets (, {, [ are properly matched and closed in correct order.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Uses simple character lookups and removes auto variable pointers.",
        code: `#include <iostream>
#include <string>
#include <stack>

using namespace std;

bool is_balanced(string s) {
    stack<char> st;
    for(int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            if (c == ')' && st.top() != '(') return false;
            if (c == '}' && st.top() != '{') return false;
            if (c == ']' && st.top() != '[') return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    string s;
    cin >> s;
    if(is_balanced(s)) {
        cout << "Balanced\\n";
    } else {
        cout << "Not Balanced\\n";
    }
    return 0;
}`
      }
    ]
  },
  {
    id: "ch6",
    title: "Chapter 6 : Graphs",
    topics: [
      {
        id: "graph_representation",
        title: "Graph Representation",
        explanation: "Uses an adjacency list of standard vectors to represent undirected or directed graphs.",
        timeComplexity: "O(V+E) to build",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Standard representation, extremely codeforces copy-pasteable.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN]; // Adjacency List

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u); // Remove for Directed graph
    }
    return 0;
}`
      },
      {
        id: "dfs",
        title: "DFS",
        explanation: "Depth-First Search traverses graph branches recursively as deep as possible before backtracking.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V) for recursion stack and visited array",
        beginnerNote: "Eliminates range loops for index loops. Written as normal standalone recursive functions.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
bool visited[MAXN];

void dfs(int u) {
    visited[u] = true;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if (!visited[v]) {
            dfs(v);
        }
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    dfs(1);
    return 0;
}`
      },
      {
        id: "bfs",
        title: "BFS",
        explanation: "Breadth-First Search traverses nodes level-by-level using a FIFO queue to discover shortest paths in unweighted graphs.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "Clean procedural implementation with explicit index loops.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int dist[MAXN];
bool visited[MAXN];

void bfs(int start_node) {
    queue<int> q;
    q.push(start_node);
    visited[start_node] = true;
    dist[start_node] = 0;
    
    while(!q.empty()) {
        int u = q.front();
        q.pop();
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i];
            if(!visited[v]) {
                visited[v] = true;
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    bfs(1);
    return 0;
}`
      },
      {
        id: "multi_source_bfs",
        title: "Multi Source BFS",
        explanation: "Finds the shortest distance from multiple target starter nodes simultaneously by pre-inserting them all into a queue.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "No custom structs or advanced auto parameters. Uses simple index-based loops.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int dist[MAXN];
bool visited[MAXN];

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    
    queue<int> q;
    for(int i = 0; i <= n; i++) dist[i] = -1;
    
    for(int i = 0; i < k; i++) {
        int source;
        cin >> source;
        visited[source] = true;
        dist[source] = 0;
        q.push(source);
    }
    
    while(!q.empty()) {
        int u = q.front(); q.pop();
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i];
            if(!visited[v]) {
                visited[v] = true;
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return 0;
}`
      },
      {
        id: "connected_components",
        title: "Connected Components",
        explanation: "Counts isolated sub-networks of a graph using repeated DFS visits on unvisited vertices.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "Purely procedural, tracking component counts with explicit integer counts.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
bool visited[MAXN];

void dfs(int u) {
    visited[u] = true;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(!visited[v]) {
            dfs(v);
        }
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    
    int count = 0;
    for(int i = 1; i <= n; i++) {
        if(!visited[i]) {
            count++;
            dfs(i);
        }
    }
    cout << count << "\\n";
    return 0;
}`
      },
      {
        id: "cycle_undirected",
        title: "Cycle Detection Undirected",
        explanation: "Finds cycles in undirected graphs by tracking parent nodes in DFS and checking for back-edges to already visited nodes.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "Uses index-based loops inside recursion for child checking.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
bool visited[MAXN];

bool has_cycle(int u, int p) {
    visited[u] = true;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v == p) continue;
        if(visited[v]) return true;
        if(has_cycle(v, u)) return true;
    }
    return false;
}

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    
    bool cycle = false;
    for(int i = 1; i <= n; i++) {
        if(!visited[i]) {
            if(has_cycle(i, -1)) {
                cycle = true;
            }
        }
    }
    return 0;
}`
      },
      {
        id: "cycle_directed",
        title: "Cycle Detection Directed",
        explanation: "Checks for cycle back-edges in directed graphs using a 3-state vertex coloring tracking DFS call frames.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "Maps states to integers 0 (unvisited), 1 (visiting), 2 (fully processed).",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int state[MAXN]; // 0: unvisited, 1: visiting, 2: visited

bool has_cycle(int u) {
    state[u] = 1; // Mark as visiting (currently on recursion stack)
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(state[v] == 1) return true;
        if(state[v] == 0 && has_cycle(v)) return true;
    }
    state[u] = 2; // Mark as fully visited
    return false;
}

int main() {
    int n, m;
    cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
    }
    
    bool cycle = false;
    for(int i = 1; i <= n; i++) {
        if(state[i] == 0) {
            if(has_cycle(i)) cycle = true;
        }
    }
    return 0;
}`
      },
      {
        id: "bipartite_check",
        title: "Bipartite Check",
        explanation: "Colors nodes alternately with 0 and 1. If any adjacent nodes share colors, the graph is not bipartite.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V)",
        beginnerNote: "Simple queue colors array check, eliminating advanced lambda expressions.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int color[MAXN]; // -1: uncolored, 0: colorA, 1: colorB

bool is_bipartite(int start, int n) {
    queue<int> q;
    q.push(start);
    color[start] = 0;
    while(!q.empty()) {
        int u = q.front(); q.pop();
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i];
            if(color[v] == -1) {
                color[v] = 1 - color[u];
                q.push(v);
            } else if(color[v] == color[u]) {
                return false;
            }
        }
    }
    return true;
}

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i <= n; i++) color[i] = -1;
    for(int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    return 0;
}`
      },
      {
        id: "topological_sort_dfs",
        title: "Topological Sort (DFS)",
        explanation: "Sorts DAG nodes linearly by pushing nodes to a stack on DFS exit, then reversing.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Classic recursion with explicit standard index loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
bool visited[MAXN];
vector<int> topo_order;

void dfs(int u) {
    visited[u] = true;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(!visited[v]) {
            dfs(v);
        }
    }
    topo_order.push_back(u);
}

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
    }
    for(int i = 1; i <= n; i++) if(!visited[i]) dfs(i);
    reverse(topo_order.begin(), topo_order.end());
    return 0;
}`
      },
      {
        id: "kahn_algorithm",
        title: "Kahn Algorithm",
        explanation: "Performs Topological sorting iteratively using node in-degrees and a queue.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Simple queue structures and basic in-degree checking variables.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int in_degree[MAXN];

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        in_degree[v]++;
    }
    
    queue<int> q;
    for(int i = 1; i <= n; i++) if(in_degree[i] == 0) q.push(i);
    
    vector<int> topo;
    while(!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i];
            in_degree[v]--;
            if(in_degree[v] == 0) q.push(v);
        }
    }
    return 0;
}`
      },
      {
        id: "shortest_path_dag",
        title: "Shortest Path in DAG",
        explanation: "Finds shortest path in a weighted DAG in linear time by relaxing edges in topological order.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Replaces custom 'Edge' struct with vector<pair<int, int> > adj[MAXN] where first = node, second = weight. Removes references and range-based loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
const long long INF = 1e18;

// pair<int, int>: first is 'to', second is 'weight'
vector<pair<int, int> > adj[MAXN];
long long dist[MAXN];
bool visited[MAXN];
vector<int> order;

void dfs(int u) {
    visited[u] = true;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i].first;
        if(!visited[v]) {
            dfs(v);
        }
    }
    order.push_back(u);
}

int main() {
    int n, m, src; cin >> n >> m >> src;
    for(int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        adj[u].push_back(make_pair(v, w));
    }
    for(int i = 1; i <= n; i++) if(!visited[i]) dfs(i);
    reverse(order.begin(), order.end());
    
    for(int i = 1; i <= n; i++) dist[i] = INF;
    dist[src] = 0;
    
    for(int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        if(dist[u] != INF) {
            for(int j = 0; j < (int)adj[u].size(); j++) {
                int v = adj[u][j].first;
                int weight = adj[u][j].second;
                if(dist[v] > dist[u] + weight) {
                    dist[v] = dist[u] + weight;
                }
            }
        }
    }
    return 0;
}`
      },
      {
        id: "dijkstra",
        title: "Dijkstra",
        explanation: "Computes single-source shortest path on graphs with non-negative weights using a priority queue.",
        timeComplexity: "O(E log V)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Replaces custom 'Edge' struct with vector<pair<int, int> > adj[MAXN] storing make_pair(v, w). Replaces 'typedef pair<long long, int> P;' with explicit long-form types to help beginners follow distance state mapping.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
const long long INF = 1e18;

// pair<int, int>: first is 'to', second is 'weight'
vector<pair<int, int> > adj[MAXN];
long long dist[MAXN];

void dijkstra(int src, int n) {
    for(int i = 1; i <= n; i++) dist[i] = INF;
    dist[src] = 0;
    
    // pair<long long, int>: first is 'distance', second is 'node'
    priority_queue<pair<long long, int>, vector<pair<long long, int> >, greater<pair<long long, int> > > pq;
    pq.push(make_pair(0LL, src));
    
    while(!pq.empty()) {
        pair<long long, int> top = pq.top(); pq.pop();
        long long d = top.first;
        int u = top.second;
        
        if (d > dist[u]) continue;
        
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i].first;
            int weight = adj[u][i].second;
            if(dist[v] > dist[u] + weight) {
                dist[v] = dist[u] + weight;
                pq.push(make_pair(dist[v], v));
            }
        }
    }
}

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        adj[u].push_back(make_pair(v, w));
        adj[v].push_back(make_pair(u, w)); // Undirected
    }
    dijkstra(1, n);
    return 0;
}`
      },
      {
        id: "bellman_ford",
        title: "Bellman Ford",
        explanation: "Solves shortest paths from a single source on graphs with negative weights and detects negative cycles.",
        timeComplexity: "O(VE)",
        spaceComplexity: "O(V)",
        beginnerNote: "Replaces custom 'Edge' struct with three separate parallel vectors: edge_u, edge_v, and edge_weight. Perfect for beginner CPers.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const long long INF = 1e18;

int main() {
    int n, m, src; cin >> n >> m >> src;
    vector<int> edge_u(m);
    vector<int> edge_v(m);
    vector<int> edge_weight(m);
    for(int i = 0; i < m; i++) {
        cin >> edge_u[i] >> edge_v[i] >> edge_weight[i];
    }
    
    vector<long long> dist(n + 1, INF);
    dist[src] = 0;
    
    for(int i = 1; i < n; i++) {
        for(int j = 0; j < m; j++) {
            int u = edge_u[j];
            int v = edge_v[j];
            int weight = edge_weight[j];
            if(dist[u] != INF && dist[v] > dist[u] + weight) {
                dist[v] = dist[u] + weight;
            }
        }
    }
    
    bool neg_cycle = false;
    for(int j = 0; j < m; j++) {
        int u = edge_u[j];
        int v = edge_v[j];
        int weight = edge_weight[j];
        if(dist[u] != INF && dist[v] > dist[u] + weight) {
            neg_cycle = true;
        }
    }
    return 0;
}`
      },
      {
        id: "floyd_warshall",
        title: "Floyd Warshall",
        explanation: "Finds shortest paths between all pairs of nodes in O(V³) using standard dynamic programming matrix relaxation.",
        timeComplexity: "O(V^3)",
        spaceComplexity: "O(V^2)",
        beginnerNote: "Extremely standard and visual, completely free of structs or objects.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const long long INF = 1e18;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<long long> > dist(n + 1, vector<long long>(n + 1, INF));
    for(int i = 1; i <= n; i++) dist[i][i] = 0;
    
    for(int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        dist[u][v] = min(dist[u][v], (long long)w);
        dist[v][u] = min(dist[v][u], (long long)w); // Undirected
    }
    
    for(int k = 1; k <= n; k++) {
        for(int i = 1; i <= n; i++) {
            for(int j = 1; j <= n; j++) {
                if(dist[i][k] != INF && dist[k][j] != INF) {
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }
    return 0;
}`
      },
      {
        id: "bfs_01",
        title: "0-1 BFS",
        explanation: "Computes shortest paths in graphs with edge weights restricted to only 0 or 1 using a deque.",
        timeComplexity: "O(V+E)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Replaces custom 'Edge' struct with vector<pair<int, int> > adj[MAXN] storing make_pair(v, w). Remaps range loops to standard index-based lookups.",
        code: `#include <iostream>
#include <vector>
#include <deque>

using namespace std;

const int MAXN = 100005;
const int INF = 1e9;

// pair<int, int>: first is 'to', second is 'weight' (0 or 1)
vector<pair<int, int> > adj[MAXN];
int dist[MAXN];

void bfs_01(int src, int n) {
    for(int i = 1; i <= n; i++) dist[i] = INF;
    dist[src] = 0;
    deque<int> dq;
    dq.push_back(src);
    
    while(!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i].first;
            int weight = adj[u][i].second;
            if(dist[v] > dist[u] + weight) {
                dist[v] = dist[u] + weight;
                if(weight == 0) {
                    dq.push_front(v);
                } else {
                    dq.push_back(v);
                }
            }
        }
    }
}

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w; // w is 0 or 1
        adj[u].push_back(make_pair(v, w));
        adj[v].push_back(make_pair(u, w));
    }
    bfs_01(1, n);
    return 0;
}`
      },
      {
        id: "disjoint_set_union",
        title: "Disjoint Set Union",
        explanation: "Tracks disjoint groups using path compression and size heuristics for near-constant union and set-representative lookups.",
        timeComplexity: "O(alpha(N))",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces standard DSU struct or class with procedural global arrays parent and sz alongside find_set() and unite_sets() helper functions.",
        code: `#include <iostream>
#include <vector>

using namespace std;

vector<int> parent;
vector<int> sz;

// Procedural functions (Rule 11/12: avoid classes, use procedural routines)
int find_set(int i) {
    if (parent[i] == i) return i;
    return parent[i] = find_set(parent[i]); // path compression
}

void unite_sets(int i, int j) {
    int root_i = find_set(i);
    int root_j = find_set(j);
    if (root_i != root_j) {
        if (sz[root_i] < sz[root_j]) {
            parent[root_i] = root_j;
            sz[root_j] += sz[root_i];
        } else {
            parent[root_j] = root_i;
            sz[root_i] += sz[root_j];
        }
    }
}

int main() {
    int n = 10;
    parent.resize(n + 1);
    sz.resize(n + 1, 1);
    for(int i = 0; i <= n; i++) parent[i] = i;
    
    unite_sets(1, 2);
    if(find_set(1) == find_set(2)) {
        cout << "Connected\\n";
    }
    return 0;
}`
      },
      {
        id: "kruskal",
        title: "Kruskal",
        explanation: "Finds the Minimum Spanning Tree of a graph by sorting edges ascending and connecting components via DSU.",
        timeComplexity: "O(E log E)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Replaces custom DSU struct with global parent_vec and find/unite functions. Replaces Edge struct with vector<pair<int, pair<int, int> > > edges storing (weight, (u, v)), leveraging natural pair comparison sorting without operator< overloading.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

vector<int> parent_vec;

int find_set(int i) {
    if(parent_vec[i] == i) return i;
    return parent_vec[i] = find_set(parent_vec[i]);
}

bool unite_sets(int i, int j) {
    int r1 = find_set(i);
    int r2 = find_set(j);
    if(r1 != r2) {
        parent_vec[r1] = r2;
        return true;
    }
    return false;
}

int main() {
    int n, m; cin >> n >> m;
    // pair<int, pair<int, int> >: first is 'weight', second is (u, v)
    // Avoids custom Edge structs and sorting comparator operator overloads!
    vector<pair<int, pair<int, int> > > edges(m);
    for(int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        edges[i] = make_pair(w, make_pair(u, v));
    }
    
    // Sorts by first element (weight) automatically
    sort(edges.begin(), edges.end());
    
    parent_vec.resize(n + 1);
    for(int i = 0; i <= n; i++) parent_vec[i] = i;
    
    long long mst_weight = 0;
    int edges_count = 0;
    for(int i = 0; i < m; i++) {
        int w = edges[i].first;
        int u = edges[i].second.first;
        int v = edges[i].second.second;
        if(unite_sets(u, v)) {
            mst_weight += w;
            edges_count++;
        }
    }
    return 0;
}`
      },
      {
        id: "prim",
        title: "Prim",
        explanation: "Grows a Minimum Spanning Tree node-by-node from a start point using a priority queue.",
        timeComplexity: "O(E log V)",
        spaceComplexity: "O(V+E)",
        beginnerNote: "Replaces custom 'Edge' struct with vector<pair<int, int> > adj[MAXN] storing make_pair(v, w). Replaces custom PQ comparators with standard pair elements sorted descending automatically.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;

// pair<int, int>: first is 'to', second is 'weight'
vector<pair<int, int> > adj[MAXN];
bool in_mst[MAXN];

int main() {
    int n, m; cin >> n >> m;
    for(int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        adj[u].push_back(make_pair(v, w));
        adj[v].push_back(make_pair(u, w));
    }
    
    // pair<int, int>: first is 'weight', second is 'node'
    priority_queue<pair<int, int>, vector<pair<int, int> >, greater<pair<int, int> > > pq;
    pq.push(make_pair(0, 1));
    
    long long mst_weight = 0;
    while(!pq.empty()) {
        pair<int, int> top = pq.top(); pq.pop();
        int w = top.first;
        int u = top.second;
        if(in_mst[u]) continue;
        in_mst[u] = true;
        mst_weight += w;
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i].first;
            int weight = adj[u][i].second;
            if(!in_mst[v]) {
                pq.push(make_pair(weight, v));
            }
        }
    }
    return 0;
}`
      }
    ]
  }
];
