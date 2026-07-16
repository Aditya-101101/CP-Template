import { Chapter } from "./types";

export const chapters7to9: Chapter[] = [
  {
    id: "ch7",
    title: "Chapter 7 : Trees",
    topics: [
      {
        id: "tree_dfs",
        title: "Tree DFS",
        explanation: "Recursive traversal specifically tailored for trees by utilizing a parent node parameter 'p' to prevent back-traversal, eliminating the need for a visited array.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Removes range-based loop (for int v : adj[u]) and updates to index-based loops.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];

void dfs(int u, int p) {
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u);
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0);
    return 0;
}`
      },
      {
        id: "tree_bfs",
        title: "Tree BFS",
        explanation: "Level-order tree traversal starting from the root and exploring neighbors sequentially.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Uses standard index-based traversal loop across children.",
        code: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int depth[MAXN];

void bfs(int root) {
    queue<int> q;
    q.push(root);
    depth[root] = 0;
    while(!q.empty()) {
        int u = q.front(); q.pop();
        for(int i = 0; i < (int)adj[u].size(); i++) {
            int v = adj[u][i];
            if(depth[v] == -1) {
                depth[v] = depth[u] + 1;
                q.push(v);
            }
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 1; i <= n; i++) depth[i] = -1;
    for(int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    bfs(1);
    return 0;
}`
      },
      {
        id: "subtree_size",
        title: "Subtree Size",
        explanation: "Computes the size of each node's subtree (including itself) using recursive post-order tree accumulation.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Fully index-driven tree children traversal.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int sz[MAXN];

void dfs(int u, int p) {
    sz[u] = 1;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u);
            sz[u] += sz[v];
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0);
    return 0;
}`
      },
      {
        id: "tree_diameter",
        title: "Tree Diameter",
        explanation: "Finds the longest path between any two nodes in a tree using two successive DFS traversals.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Simplifies loops, avoiding references and range iteration.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int dist[MAXN];

void dfs(int u, int p, int d) {
    dist[u] = d;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u, d + 1);
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0, 0);
    int node1 = 1;
    for(int i = 1; i <= n; i++) if(dist[i] > dist[node1]) node1 = i;
    dfs(node1, 0, 0);
    int diameter = 0;
    for(int i = 1; i <= n; i++) if(dist[i] > diameter) diameter = dist[i];
    cout << diameter << "\\n";
    return 0;
}`
      },
      {
        id: "euler_tour",
        title: "Euler Tour",
        explanation: "Flattens tree structures into a linear array using traversal start and end timestamps. Extremely useful for range queries on subtrees.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Index-based tree tour generation.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
int start_time[MAXN], end_time[MAXN];
int timer = 0;

void dfs(int u, int p) {
    start_time[u] = ++timer;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u);
        }
    }
    end_time[u] = timer;
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0);
    return 0;
}`
      },
      {
        id: "binary_lifting",
        title: "Binary Lifting",
        explanation: "Precomputes 2^k-th parents of each node for logarithmic ancestor retrieval.",
        timeComplexity: "O(N log N) preprocessing",
        spaceComplexity: "O(N log N)",
        beginnerNote: "Simple, highly focused multidimensional parent matrix lookup loops.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
const int LOG = 20;
vector<int> adj[MAXN];
int up[MAXN][LOG];

void dfs(int u, int p) {
    up[u][0] = p;
    for(int i = 1; i < LOG; i++) {
        up[u][i] = up[up[u][i-1]][i-1];
    }
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u);
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 1);
    return 0;
}`
      },
      {
        id: "lowest_common_ancestor",
        title: "Lowest Common Ancestor",
        explanation: "Computes the nearest shared ancestor of two nodes in O(log N) using binary lifting.",
        timeComplexity: "O(N log N) prep, O(log N) query",
        spaceComplexity: "O(N log N)",
        beginnerNote: "Uses explicit standard loops and swaps instead of arrow operations or auto values.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
const int LOG = 20;
vector<int> adj[MAXN];
int up[MAXN][LOG], depth[MAXN];

void dfs(int u, int p, int d) {
    depth[u] = d;
    up[u][0] = p;
    for(int i = 1; i < LOG; i++) up[u][i] = up[up[u][i-1]][i-1];
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) dfs(v, u, d + 1);
    }
}

int get_lca(int u, int v) {
    if(depth[u] < depth[v]) swap(u, v);
    for(int i = LOG - 1; i >= 0; i--) {
        if(depth[u] - (1 << i) >= depth[v]) u = up[u][i];
    }
    if(u == v) return u;
    for(int i = LOG - 1; i >= 0; i--) {
        if(up[u][i] != up[v][i]) {
            u = up[u][i];
            v = up[v][i];
        }
    }
    return up[u][0];
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 1, 0);
    return 0;
}`
      },
      {
        id: "distance_between_nodes",
        title: "Distance Between Nodes",
        explanation: "Calculates path length between two nodes using formula: depth(u) + depth(v) - 2 * depth(LCA(u,v)).",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(N log N)",
        beginnerNote: "Simple, procedural distance computations.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
const int LOG = 20;
vector<int> adj[MAXN];
int up[MAXN][LOG], depth[MAXN];

void dfs(int u, int p, int d) {
    depth[u] = d;
    up[u][0] = p;
    for(int i = 1; i < LOG; i++) up[u][i] = up[up[u][i-1]][i-1];
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) dfs(v, u, d + 1);
    }
}

int get_lca(int u, int v) {
    if(depth[u] < depth[v]) swap(u, v);
    for(int i = LOG - 1; i >= 0; i--) {
        if(depth[u] - (1 << i) >= depth[v]) {
            u = up[u][i];
        }
    }
    if(u == v) return u;
    for(int i = LOG - 1; i >= 0; i--) {
        if(up[u][i] != up[v][i]) { 
            u = up[u][i]; 
            v = up[v][i]; 
        }
    }
    return up[u][0];
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 1, 0);
    int u, v; cin >> u >> v;
    int dist = depth[u] + depth[v] - 2 * depth[get_lca(u, v)];
    cout << dist << "\\n";
    return 0;
}`
      },
      {
        id: "tree_dp",
        title: "Tree DP",
        explanation: "Solves optimization problems on trees using dynamic programming by calculating values in post-order.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Fully index-based loop children check.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
long long dp[MAXN];

void dfs(int u, int p) {
    dp[u] = 0;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs(v, u);
            dp[u] += max(0LL, dp[v]); // Example: max sum path from u downwards
        }
    }
}

int main() {
    int n; cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0);
    return 0;
}`
      },
      {
        id: "rerooting_dp",
        title: "Rerooting DP",
        explanation: "Runs two successive DFS sweeps to solve a Tree DP for ALL possible roots in linear time.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Cleans loop structure, avoiding ranges and references.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 100005;
vector<int> adj[MAXN];
long long sub_sum[MAXN], sz[MAXN], total_ans[MAXN];
int n;

void dfs1(int u, int p) {
    sz[u] = 1; sub_sum[u] = 0;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            dfs1(v, u);
            sz[u] += sz[v];
            sub_sum[u] += sub_sum[v] + sz[v];
        }
    }
}

void dfs2(int u, int p, long long parent_contrib) {
    total_ans[u] = sub_sum[u] + parent_contrib;
    for(int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        if(v != p) {
            long long next_contrib = total_ans[u] - sz[v] + (n - sz[v]) - sub_sum[v];
            dfs2(v, u, next_contrib + sub_sum[v]);
        }
    }
}

int main() {
    cin >> n;
    for(int i = 0; i < n-1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs1(1, 0);
    dfs2(1, 0, 0);
    return 0;
}`
      }
    ]
  },
  {
    id: "ch8",
    title: "Chapter 8 : Dynamic Programming",
    topics: [
      {
        id: "memoization",
        title: "Memoization",
        explanation: "Top-down approach where results of subproblems are stored to avoid duplicate calculations.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Standard global array memoization.",
        code: `#include <iostream>
#include <vector>

using namespace std;

long long memo[1005];

long long fib(int n) {
    if(n <= 1) return n;
    if(memo[n] != -1) return memo[n];
    return memo[n] = fib(n - 1) + fib(n - 2);
}

int main() {
    for(int i = 0; i < 1005; i++) memo[i] = -1;
    cout << fib(50) << "\\n";
    return 0;
}`
      },
      {
        id: "tabulation",
        title: "Tabulation",
        explanation: "Bottom-up approach which builds solutions to larger problems iteratively.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Standard iterative DP tabulation.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int main() {
    int n = 50;
    vector<long long> dp(n + 1);
    dp[0] = 0; dp[1] = 1;
    for(int i = 2; i <= n; i++) {
        dp[i] = dp[i-1] + dp[i-2];
    }
    cout << dp[n] << "\\n";
    return 0;
}`
      },
      {
        id: "knapsack_01",
        title: "0/1 Knapsack",
        explanation: "Determines the maximum value achievable under weight limits when item selections are binary (0 or 1) using state space compression.",
        timeComplexity: "O(N * W)",
        spaceComplexity: "O(W)",
        beginnerNote: "Classic backwards loop DP optimization.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, w_limit;
    cin >> n >> w_limit;
    vector<int> val(n), weight(n);
    for(int i = 0; i < n; i++) cin >> weight[i] >> val[i];
    
    vector<long long> dp(w_limit + 1, 0);
    for(int i = 0; i < n; i++) {
        for(int w = w_limit; w >= weight[i]; w--) {
            dp[w] = max(dp[w], dp[w - weight[i]] + val[i]);
        }
    }
    cout << dp[w_limit] << "\\n";
    return 0;
}`
      },
      {
        id: "unbounded_knapsack",
        title: "Unbounded Knapsack",
        explanation: "Maximus achievable value when any item may be chosen an infinite number of times.",
        timeComplexity: "O(N * W)",
        spaceComplexity: "O(W)",
        beginnerNote: "Classic forward-moving item selection loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, w_limit;
    cin >> n >> w_limit;
    vector<int> val(n), weight(n);
    for(int i = 0; i < n; i++) cin >> weight[i] >> val[i];
    
    vector<long long> dp(w_limit + 1, 0);
    for(int i = 0; i < n; i++) {
        for(int w = weight[i]; w <= w_limit; w++) {
            dp[w] = max(dp[w], dp[w - weight[i]] + val[i]);
        }
    }
    cout << dp[w_limit] << "\\n";
    return 0;
}`
      },
      {
        id: "coin_change",
        title: "Coin Change",
        explanation: "Computes the minimum coins required to make a target sum value.",
        timeComplexity: "O(N * Target)",
        spaceComplexity: "O(Target)",
        beginnerNote: "Explicit initialization array using standard 1e18 limits.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> coins(n);
    for(int i = 0; i < n; i++) cin >> coins[i];
    
    vector<long long> dp(target + 1, 1e18);
    dp[0] = 0;
    for(int i = 1; i <= target; i++) {
        for(int j = 0; j < n; j++) {
            if (i >= coins[j]) {
                dp[i] = min(dp[i], dp[i - coins[j]] + 1);
            }
        }
    }
    if (dp[target] == 1e18) cout << "-1\\n";
    else cout << dp[target] << "\\n";
    return 0;
}`
      },
      {
        id: "lis_n2",
        title: "LIS O(N²)",
        explanation: "Finds length of longest increasing subsequence in quadratic time using standard double iteration.",
        timeComplexity: "O(N²)",
        spaceComplexity: "O(N)",
        beginnerNote: "Simple nested loop arrays tracking lengths.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    vector<int> dp(n, 1);
    int ans = 1;
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < i; j++) {
            if(a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
        }
        ans = max(ans, dp[i]);
    }
    cout << ans << "\\n";
    return 0;
}`
      },
      {
        id: "lis_nlogn",
        title: "LIS O(NlogN)",
        explanation: "Computes the longest increasing subsequence in O(N log N) using binary search (lower_bound) to maintain candidate values.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces auto with explicit vector<int>::iterator type.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    vector<int> temp;
    for(int i = 0; i < n; i++) {
        // Replaced auto with explicit iterator type
        vector<int>::iterator it = lower_bound(temp.begin(), temp.end(), a[i]);
        if(it == temp.end()) {
            temp.push_back(a[i]);
        } else {
            *it = a[i];
        }
    }
    cout << temp.size() << "\\n";
    return 0;
}`
      },
      {
        id: "lcs",
        title: "LCS",
        explanation: "Finds the length of the longest common subsequence of two strings.",
        timeComplexity: "O(N * M)",
        spaceComplexity: "O(N * M)",
        beginnerNote: "Visual grid dynamic programming matrices.",
        code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;
    int n = s1.size(), m = s2.size();
    vector<vector<int> > dp(n + 1, vector<int>(m + 1, 0));
    
    for(int i = 1; i <= n; i++) {
        for(int j = 1; j <= m; j++) {
            if(s1[i-1] == s2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
            else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }
    cout << dp[n][m] << "\\n";
    return 0;
}`
      },
      {
        id: "mcm",
        title: "Matrix Chain Multiplication",
        explanation: "Computes the most optimal parenthesization order to minimize scalar multiplication cost.",
        timeComplexity: "O(N³)",
        spaceComplexity: "O(N²)",
        beginnerNote: "Nested loop algorithms utilizing 1e18 infinite boundaries.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n; cin >> n;
    vector<int> p(n + 1); // Dimensions: Ai is p[i-1] x p[i]
    for(int i = 0; i <= n; i++) cin >> p[i];
    
    vector<vector<long long> > dp(n + 1, vector<vector<long long> >(n + 1, vector<long long>(n + 1, 0)));
    for(int len = 2; len <= n; len++) {
        for(int i = 1; i <= n - len + 1; i++) {
            int j = i + len - 1;
            dp[i][j] = 1e18;
            for(int k = i; k <= j - 1; k++) {
                long long cost = dp[i][k] + dp[k+1][j] + (long long)p[i-1] * p[k] * p[j];
                dp[i][j] = min(dp[i][j], cost);
            }
        }
    }
    cout << dp[1][n] << "\\n";
    return 0;
}`
      }
    ]
  },
  {
    id: "ch9",
    title: "Chapter 9 : Greedy",
    topics: [
      {
        id: "activity_selection",
        title: "Activity Selection",
        explanation: "Maximizes the number of non-overlapping activities by sorting them by ending time.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces custom 'Activity' struct with vector<pair<int, int> > storing make_pair(end_time, start_time). It sorts by end_time automatically and completely eliminates custom comparator functions or structs.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n; cin >> n;
    // pair<int, int>: first is 'end', second is 'start'
    vector<pair<int, int> > arr(n);
    for(int i = 0; i < n; i++) {
        int s, e;
        cin >> s >> e;
        arr[i] = make_pair(e, s);
    }
    
    // Automatically sorts by end time (first element)
    sort(arr.begin(), arr.end());
    
    int count = 0, last_end = -1;
    for(int i = 0; i < n; i++) {
        int start = arr[i].second;
        int end = arr[i].first;
        if(start >= last_end) {
            count++;
            last_end = end;
        }
    }
    cout << count << "\\n";
    return 0;
}`
      },
      {
        id: "fractional_knapsack",
        title: "Fractional Knapsack",
        explanation: "Maximizes value under weight limit when fractional selections of items are allowed. Employs greedy selection based on value-to-weight ratios.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces 'Item' struct with vector<pair<double, pair<int, int> > > where first = ratio, second = (val, wt). Uses standard global compareItems() function to sort in descending ratio order, removing struct-heavy operator< overloads.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// pair<double, pair<int, int> >: first is ratio, second is (value, weight)
bool compareItems(pair<double, pair<int, int> > a, pair<double, pair<int, int> > b) {
    return a.first > b.first; // sort ratio descending
}

int main() {
    int n, capacity;
    cin >> n >> capacity;
    vector<pair<double, pair<int, int> > > items(n);
    for(int i = 0; i < n; i++) {
        int val, wt;
        cin >> val >> wt;
        double ratio = (double)val / wt;
        items[i] = make_pair(ratio, make_pair(val, wt));
    }
    
    sort(items.begin(), items.end(), compareItems);
    
    double total_val = 0;
    for(int i = 0; i < n; i++) {
        int val = items[i].second.first;
        int wt = items[i].second.second;
        if(capacity >= wt) {
            capacity -= wt;
            total_val += val;
        } else {
            total_val += val * ((double)capacity / wt);
            break;
        }
    }
    cout << total_val << "\\n";
    return 0;
}`
      },
      {
        id: "job_sequencing",
        title: "Job Sequencing",
        explanation: "Arranges jobs to maximize profit under deadline limits by greedily choosing highest profits first.",
        timeComplexity: "O(N²)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces custom Job struct with vector<pair<int, pair<int, int> > > where first = profit, second = (deadline, id). Sorts descending using global compareJobs() function, avoiding struct OOP.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// pair<int, pair<int, int> >: first is profit, second is (deadline, id)
bool compareJobs(pair<int, pair<int, int> > a, pair<int, pair<int, int> > b) {
    return a.first > b.first; // sort descending by profit
}

int main() {
    int n; cin >> n;
    vector<pair<int, pair<int, int> > > jobs(n);
    for(int i = 0; i < n; i++) {
        int deadline, profit;
        cin >> deadline >> profit;
        jobs[i] = make_pair(profit, make_pair(deadline, i));
    }
    
    sort(jobs.begin(), jobs.end(), compareJobs);
    
    vector<int> slot(n + 1, -1);
    int total_profit = 0, job_count = 0;
    for(int i = 0; i < n; i++) {
        int profit = jobs[i].first;
        int deadline = jobs[i].second.first;
        int id = jobs[i].second.second;
        
        int limit = n;
        if(deadline < limit) limit = deadline;
        
        for(int j = limit; j > 0; j--) {
            if(slot[j] == -1) {
                slot[j] = id;
                total_profit += profit;
                job_count++;
                break;
            }
        }
    }
    cout << job_count << " " << total_profit << "\\n";
    return 0;
}`
      },
      {
        id: "interval_scheduling",
        title: "Interval Scheduling",
        explanation: "Finds the largest mutually compatible subset of intervals using earliest end time greedy ordering.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces custom Interval struct with vector<pair<int, int> > storing make_pair(r, l). Automatically sorts ascending by r coordinate, completely eliminating operator< overrides.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n; cin >> n;
    // pair<int, int>: first is 'r', second is 'l'
    vector<pair<int, int> > arr(n);
    for(int i = 0; i < n; i++) {
        int l, r;
        cin >> l >> r;
        arr[i] = make_pair(r, l);
    }
    
    sort(arr.begin(), arr.end());
    
    int ans = 0, last = -1e9;
    for(int i = 0; i < n; i++) {
        int l = arr[i].second;
        int r = arr[i].first;
        if(l >= last) {
            ans++;
            last = r;
        }
    }
    cout << ans << "\\n";
    return 0;
}`
      }
    ]
  }
];
