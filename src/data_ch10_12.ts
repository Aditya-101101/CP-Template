import { Chapter } from "./types";

export const chapters10to12: Chapter[] = [
  {
    id: "ch10",
    title: "Chapter 10 : Strings",
    topics: [
      {
        id: "kmp",
        title: "KMP",
        explanation: "Knuth-Morris-Pratt searches pattern matches in linear time by precomputing a Longest Prefix Suffix (LPS) array to skip redundant comparisons.",
        timeComplexity: "O(N + M)",
        spaceComplexity: "O(M)",
        beginnerNote: "Fully index-driven string sweeps with zero structures.",
        code: `#include <iostream>
#include <string>
#include <vector>

using namespace std;

vector<int> compute_lps(string pat) {
    int m = pat.size();
    vector<int> lps(m, 0);
    int len = 0, i = 1;
    while(i < m) {
        if(pat[i] == pat[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if(len != 0) {
                len = lps[len-1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}

void kmp_search(string txt, string pat) {
    int n = txt.size(), m = pat.size();
    vector<int> lps = compute_lps(pat);
    int i = 0, j = 0;
    while(i < n) {
        if(pat[j] == txt[i]) {
            i++;
            j++;
        }
        if(j == m) {
            cout << "Found at " << i - j << "\\n";
            j = lps[j-1];
        } else if (i < n && pat[j] != txt[i]) {
            if(j != 0) {
                j = lps[j-1];
            } else {
                i++;
            }
        }
    }
}

int main() {
    string t, p;
    cin >> t >> p;
    kmp_search(t, p);
    return 0;
}`
      },
      {
        id: "z_algorithm",
        title: "Z Algorithm",
        explanation: "Computes the Z-array where Z[i] is the length of the longest common prefix between s and the suffix of s starting at index i.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Simple, highly optimized left/right bounds loop sweep.",
        code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>

using namespace std;

vector<int> z_function(string s) {
    int n = s.size();
    vector<int> z(n, 0);
    int l = 0, r = 0;
    for(int i = 1; i < n; i++) {
        if(i <= r) {
            z[i] = min(r - i + 1, z[i - l]);
        }
        while(i + z[i] < n && s[z[i]] == s[i + z[i]]) {
            z[i]++;
        }
        if(i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }
    return z;
}

int main() {
    string s; cin >> s;
    vector<int> z = z_function(s);
    for(int i = 0; i < (int)z.size(); i++) {
        cout << z[i] << " ";
    }
    cout << "\\n";
    return 0;
}`
      },
      {
        id: "trie",
        title: "Trie",
        explanation: "Efficient prefix tree for indexing and searching strings of keys.",
        timeComplexity: "O(Length of string)",
        spaceComplexity: "O(Sum of lengths * Alphabet size)",
        beginnerNote: "Replaces Trie class with global insert() and search() procedural functions. A helper create_node() instantiates clean, empty Node elements dynamically.",
        code: `#include <iostream>
#include <string>

using namespace std;

struct Node {
    Node* children[26];
    bool is_end;
};

// Procedural creation helper (Rule 11: avoid object oriented wrappers)
Node* create_node() {
    Node* n = new Node();
    for(int i = 0; i < 26; i++) {
        n->children[i] = nullptr;
    }
    n->is_end = false;
    return n;
}

void insert(Node* root, string s) {
    Node* curr = root;
    for(int i = 0; i < (int)s.size(); i++) {
        int idx = s[i] - 'a';
        if(!curr->children[idx]) {
            curr->children[idx] = create_node();
        }
        curr = curr->children[idx];
    }
    curr->is_end = true;
}

bool search(Node* root, string s) {
    Node* curr = root;
    for(int i = 0; i < (int)s.size(); i++) {
        int idx = s[i] - 'a';
        if(!curr->children[idx]) return false;
        curr = curr->children[idx];
    }
    return curr->is_end;
}

int main() {
    Node* root = create_node();
    insert(root, "hello");
    cout << search(root, "hello") << "\\n";
    return 0;
}`
      },
      {
        id: "rabin_karp",
        title: "Rabin Karp",
        explanation: "String-searching algorithm that uses rolling hashes to find match candidates, resolving collisions with secondary substring checks.",
        timeComplexity: "O(N + M) average, O(NM) worst case",
        spaceComplexity: "O(1)",
        beginnerNote: "Fully copy-pasteable procedural routine.",
        code: `#include <iostream>
#include <string>
#include <vector>

using namespace std;

void rabin_karp(string txt, string pat) {
    int n = txt.size(), m = pat.size();
    long long h_pat = 0, h_txt = 0, h = 1;
    long long d = 256, q = 1e9 + 7;
    for(int i = 0; i < m - 1; i++) h = (h * d) % q;
    for(int i = 0; i < m; i++) {
        h_pat = (d * h_pat + pat[i]) % q;
        h_txt = (d * h_txt + txt[i]) % q;
    }
    for(int i = 0; i <= n - m; i++) {
        if(h_pat == h_txt) {
            if(txt.substr(i, m) == pat) {
                cout << "Match at " << i << "\\n";
            }
        }
        if(i < n - m) {
            h_txt = (d * (h_txt - txt[i] * h) + txt[i + m]) % q;
            if(h_txt < 0) h_txt += q;
        }
    }
}

int main() {
    rabin_karp("ababc", "abc");
    return 0;
}`
      },
      {
        id: "rolling_hash",
        title: "Rolling Hash",
        explanation: "Enables constant-time hash queries on any substring interval using prefix hash tables.",
        timeComplexity: "O(N) setup, O(1) query",
        spaceComplexity: "O(N)",
        beginnerNote: "Converts class-based structure into global vectors and procedural init_hash() / get_hash() routines, completely removing auto.",
        code: `#include <iostream>
#include <string>
#include <vector>

using namespace std;

long long p_base = 31;
long long m_mod = 1e9 + 9;
vector<long long> hash_val;
vector<long long> pow_p;

// Procedural functions (Rule 11: avoid structs/classes, use global variables)
void init_hash(string s) {
    int n = s.size();
    hash_val.resize(n + 1, 0);
    pow_p.resize(n + 1, 1);
    for(int i = 0; i < n; i++) {
        hash_val[i+1] = (hash_val[i] * p_base + (s[i] - 'a' + 1)) % m_mod;
        pow_p[i+1] = (pow_p[i] * p_base) % m_mod;
    }
}

long long get_hash(int l, int r) {
    long long res = (hash_val[r+1] - hash_val[l] * pow_p[r - l + 1]) % m_mod;
    if(res < 0) res += m_mod;
    return res;
}

int main() {
    string s = "abcde";
    init_hash(s);
    cout << get_hash(0, 2) << "\\n";
    return 0;
}`
      }
    ]
  },
  {
    id: "ch11",
    title: "Chapter 11 : Mathematics",
    topics: [
      {
        id: "gcd",
        title: "GCD",
        explanation: "Computes the greatest common divisor of two integers using the Euclidean algorithm.",
        timeComplexity: "O(log(min(a,b)))",
        spaceComplexity: "O(1)",
        beginnerNote: "Classic iterative GCD function.",
        code: `#include <iostream>

long long gcd(long long a, long long b) {
    while(b) {
        a %= b;
        long long temp = a; a = b; b = temp;
    }
    return a;
}

int main() {
    std::cout << gcd(12, 18) << "\\n";
    return 0;
}`
      },
      {
        id: "lcm",
        title: "LCM",
        explanation: "Computes the least common multiple of two integers using the GCD identity.",
        timeComplexity: "O(log(min(a,b)))",
        spaceComplexity: "O(1)",
        beginnerNote: "Simple procedural implementation.",
        code: `#include <iostream>

long long gcd(long long a, long long b) {
    while(b) { 
        a %= b; 
        long long t = a; a = b; b = t; 
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return (a / gcd(a, b)) * b;
}

int main() { 
    std::cout << lcm(4, 6) << "\\n"; 
    return 0; 
}`
      },
      {
        id: "binpow",
        title: "Binary Exponentiation",
        explanation: "Calculates power a^b in logarithmic time using bitwise shifting and squarings.",
        timeComplexity: "O(log b)",
        spaceComplexity: "O(1)",
        beginnerNote: "Fully standalone iterative function.",
        code: `#include <iostream>

long long binpow(long long a, long long b) {
    long long res = 1;
    while(b > 0) {
        if(b & 1) res = res * a;
        a = a * a;
        b >>= 1;
    }
    return res;
}

int main() { 
    std::cout << binpow(2, 10) << "\\n"; 
    return 0; 
}`
      },
      {
        id: "modpow",
        title: "Modular Exponentiation",
        explanation: "Computes (a^b) % m while avoiding integer overflows at each multiplication step.",
        timeComplexity: "O(log b)",
        spaceComplexity: "O(1)",
        beginnerNote: "Standard modular multiplication boundaries.",
        code: `#include <iostream>

long long modpow(long long a, long long b, long long m) {
    long long res = 1;
    a %= m;
    while(b > 0) {
        if(b & 1) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1;
    }
    return res;
}

int main() { 
    std::cout << modpow(2, 10, 1000) << "\\n"; 
    return 0; 
}`
      },
      {
        id: "extended_euclid",
        title: "Extended Euclid",
        explanation: "Finds the integer coefficients x and y such that ax + by = gcd(a,b).",
        timeComplexity: "O(log(min(a,b)))",
        spaceComplexity: "O(log(min(a,b))) recursive stack",
        beginnerNote: "Classical recursive linear combination builder.",
        code: `#include <iostream>

long long extend_gcd(long long a, long long b, long long &x, long long &y) {
    if(b == 0) {
        x = 1; y = 0;
        return a;
    }
    long long x1, y1;
    long long g = extend_gcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - y1 * (a / b);
    return g;
}

int main() {
    long long x, y;
    extend_gcd(35, 15, x, y);
    std::cout << x << " " << y << "\\n";
    return 0;
}`
      },
      {
        id: "mod_inverse",
        title: "Modular Inverse",
        explanation: "Finds modular inverse using Fermat's Little Theorem (requires prime modulus).",
        timeComplexity: "O(log m)",
        spaceComplexity: "O(1)",
        beginnerNote: "Simple binary exponentiation application.",
        code: `#include <iostream>

long long modpow(long long a, long long b, long long m) {
    long long res = 1; a %= m;
    while(b > 0) { 
        if(b & 1) res = (res * a) % m; 
        a = (a * a) % m; 
        b >>= 1; 
    }
    return res;
}

long long modInverse(long long n, long long m) {
    return modpow(n, m - 2, m); // Only for prime m
}

int main() { 
    std::cout << modInverse(3, 7) << "\\n"; 
    return 0; 
}`
      },
      {
        id: "sieve",
        title: "Sieve of Eratosthenes",
        explanation: "Finds all prime numbers up to MAXN in near-linear time by eliminating multiples of primes.",
        timeComplexity: "O(N log log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Classic global prime boolean array checks.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 1000005;
bool is_prime[MAXN];

void sieve() {
    for(int i = 2; i < MAXN; i++) is_prime[i] = true;
    for(int p = 2; p * p < MAXN; p++) {
        if(is_prime[p]) {
            for(int i = p * p; i < MAXN; i += p) {
                is_prime[i] = false;
            }
        }
    }
}

int main() { 
    sieve(); 
    cout << is_prime[7] << "\\n"; 
    return 0; 
}`
      },
      {
        id: "spf",
        title: "Smallest Prime Factor",
        explanation: "Precomputes the smallest prime factor for every number up to MAXN for O(log N) prime factorization queries.",
        timeComplexity: "O(N log log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Explicit, straightforward loop transitions.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MAXN = 1000005;
int spf[MAXN];

void sieve_spf() {
    for(int i = 2; i < MAXN; i++) spf[i] = i;
    for(int i = 2; i * i < MAXN; i++) {
        if(spf[i] == i) {
            for(int j = i * i; j < MAXN; j += i) {
                if(spf[j] == j) {
                    spf[j] = i;
                }
            }
        }
    }
}

int main() { 
    sieve_spf(); 
    cout << spf[12] << "\\n"; 
    return 0; 
}`
      },
      {
        id: "prime_factorization",
        title: "Prime Factorization",
        explanation: "Extracts all prime factors of an integer in square root time.",
        timeComplexity: "O(sqrt N)",
        spaceComplexity: "O(log N) for storing factors",
        beginnerNote: "Index-based loop structures returning vectors of factors.",
        code: `#include <iostream>
#include <vector>

using namespace std;

vector<int> factorize(int n) {
    vector<int> res;
    for(int i = 2; i * i <= n; i++) {
        while(n % i == 0) { 
            res.push_back(i); 
            n /= i; 
        }
    }
    if(n > 1) res.push_back(n);
    return res;
}

int main() {
    vector<int> f = factorize(12);
    for(int i = 0; i < (int)f.size(); i++) {
        cout << f[i] << " ";
    }
    cout << "\\n";
    return 0;
}`
      },
      {
        id: "ncr",
        title: "nCr",
        explanation: "Computes binomial combinations in modular arithmetic using precomputed factorials.",
        timeComplexity: "O(N) setup, O(log MOD) query",
        spaceComplexity: "O(N)",
        beginnerNote: "Computes combinations with clean global arrays and power calculations.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MOD = 1e9 + 7;
long long fact[1000005];

long long modpow(long long a, long long b) {
    long long res = 1; a %= MOD;
    while(b > 0) { 
        if(b & 1) res = (res * a) % MOD; 
        a = (a * a) % MOD; 
        b >>= 1; 
    }
    return res;
}

long long nCr(int n, int r) {
    if(r < 0 || r > n) return 0;
    long long num = fact[n];
    long long den = (modpow(fact[r], MOD - 2) * modpow(fact[n - r], MOD - 2)) % MOD;
    return (num * den) % MOD;
}

int main() {
    fact[0] = 1;
    for(int i = 1; i <= 1000000; i++) fact[i] = (fact[i-1] * i) % MOD;
    cout << nCr(5, 2) << "\\n";
    return 0;
}`
      },
      {
        id: "matrix_exponentiation",
        title: "Matrix Exponentiation",
        explanation: "Calculates the p-th power of a square matrix in logarithmic time. Extremely popular for fast recurrence relation evaluation.",
        timeComplexity: "O(K³ log P)",
        spaceComplexity: "O(K²)",
        beginnerNote: "Avoids typedef by replacing 'Matrix' with explicit multidimensional 'vector<vector<long long> >' types in all function parameters, keeping code extremely easy for beginners to trace.",
        code: `#include <iostream>
#include <vector>

using namespace std;

const int MOD = 1e9 + 7;

// Replaced custom typedef 'Matrix' with explicit standard vector signatures!
vector<vector<long long> > multiply(vector<vector<long long> > A, vector<vector<long long> > B) {
    int n = A.size();
    vector<vector<long long> > C(n, vector<long long>(n, 0));
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++) {
            for(int k = 0; k < n; k++) {
                C[i][j] = (C[i][j] + A[i][k] * B[k][j]) % MOD;
            }
        }
    }
    return C;
}

vector<vector<long long> > power(vector<vector<long long> > A, long long p) {
    int n = A.size();
    vector<vector<long long> > res(n, vector<long long>(n, 0));
    for(int i = 0; i < n; i++) res[i][i] = 1;
    while(p > 0) {
        if(p & 1) res = multiply(res, A);
        A = multiply(A, A);
        p >>= 1;
    }
    return res;
}

int main() {
    vector<vector<long long> > T(2, vector<long long>(2));
    T[0][0] = 1; T[0][1] = 1;
    T[1][0] = 1; T[1][1] = 0;
    
    vector<vector<long long> > res = power(T, 5); // Fib(5) calculation
    return 0;
}`
      }
    ]
  },
  {
    id: "ch12",
    title: "Chapter 12 : Range Queries",
    topics: [
      {
        id: "fenwick_tree",
        title: "Fenwick Tree",
        explanation: "Tracks prefix sums on dynamic arrays with logarithmic updates and queries.",
        timeComplexity: "O(log N) for both operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces Fenwick Tree class or struct with global procedural variables: tree_size, vector<long long> fenwick_tree, and procedural add(), query() routines.",
        code: `#include <iostream>
#include <vector>

using namespace std;

// Procedural global variables (Rule 12: avoid classes/struct DSU or Range Query containers)
int tree_size;
vector<long long> fenwick_tree;

void add(int idx, int val) {
    for(; idx <= tree_size; idx += idx & -idx) {
        fenwick_tree[idx] += val;
    }
}

long long query(int idx) {
    long long res = 0;
    for(; idx > 0; idx -= idx & -idx) {
        res += fenwick_tree[idx];
    }
    return res;
}

long long query_range(int l, int r) {
    return query(r) - query(l - 1);
}

int main() {
    tree_size = 5;
    fenwick_tree.resize(tree_size + 1, 0);
    
    add(1, 10);
    cout << query_range(1, 1) << "\\n";
    return 0;
}`
      },
      {
        id: "segment_tree",
        title: "Segment Tree",
        explanation: "Full-fledged binary tree allowing both range sum queries and point updates in logarithmic times.",
        timeComplexity: "O(N) build, O(log N) query/update",
        spaceComplexity: "O(N)",
        beginnerNote: "Classical tree recursive procedural functions, perfectly Codeforces ready.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
long long tree[4 * MAXN], a[MAXN];

void build(int v, int tl, int tr) {
    if (tl == tr) { 
        tree[v] = a[tl]; 
    } else {
        int tm = (tl + tr) / 2;
        build(2 * v, tl, tm);
        build(2 * v + 1, tm + 1, tr);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }
}

void update(int v, int tl, int tr, int pos, int new_val) {
    if (tl == tr) { 
        tree[v] = new_val; 
    } else {
        int tm = (tl + tr) / 2;
        if (pos <= tm) {
            update(2 * v, tl, tm, pos, new_val);
        } else {
            update(2 * v + 1, tm + 1, tr, pos, new_val);
        }
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }
}

long long query(int v, int tl, int tr, int l, int r) {
    if (l > r) return 0;
    if (l == tl && r == tr) return tree[v];
    int tm = (tl + tr) / 2;
    long long left_sum = query(2 * v, tl, tm, l, min(r, tm));
    long long right_sum = query(2 * v + 1, tm + 1, tr, max(l, tm + 1), r);
    return left_sum + right_sum;
}

int main() {
    int n = 5; 
    a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4; a[4] = 5;
    build(1, 0, n - 1);
    cout << query(1, 0, n - 1, 0, 2) << "\\n";
    return 0;
}`
      },
      {
        id: "lazy_propagation",
        title: "Lazy Propagation",
        explanation: "Optimizes range updates on Segment Trees by deferring child updates until the nodes are actively queried.",
        timeComplexity: "O(log N) for both range update and query",
        spaceComplexity: "O(N)",
        beginnerNote: "Simple helper push() logic with no advanced struct wrappers.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
long long tree[4 * MAXN], lazy[4 * MAXN];

void push(int v, int tl, int tr) {
    if(lazy[v] != 0) {
        int tm = (tl + tr) / 2;
        tree[2*v] += lazy[v] * (tm - tl + 1);
        lazy[2*v] += lazy[v];
        tree[2*v+1] += lazy[v] * (tr - tm);
        lazy[2*v+1] += lazy[v];
        lazy[v] = 0;
    }
}

void update(int v, int tl, int tr, int l, int r, int add) {
    if (l > r) return;
    if (l == tl && r == tr) {
        tree[v] += (long long)add * (tr - tl + 1);
        lazy[v] += add;
    } else {
        push(v, tl, tr);
        int tm = (tl + tr) / 2;
        update(2 * v, tl, tm, l, min(r, tm), add);
        update(2 * v + 1, tm + 1, tr, max(l, tm + 1), r, add);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }
}

long long query(int v, int tl, int tr, int l, int r) {
    if (l > r) return 0;
    if (l == tl && r == tr) return tree[v];
    push(v, tl, tr);
    int tm = (tl + tr) / 2;
    long long left_sum = query(2 * v, tl, tm, l, min(r, tm));
    long long right_sum = query(2 * v + 1, tm + 1, tr, max(l, tm + 1), r);
    return left_sum + right_sum;
}

int main() {
    update(1, 0, 9, 0, 5, 10);
    cout << query(1, 0, 9, 0, 5) << "\\n";
    return 0;
}`
      },
      {
        id: "sparse_table",
        title: "Sparse Table",
        explanation: "Enables O(1) range minimum queries on static arrays after O(N log N) preprocessing.",
        timeComplexity: "O(N log N) build, O(1) query",
        spaceComplexity: "O(N log N)",
        beginnerNote: "Simple, highly focused index matrix, free of references or lambda operations.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

const int MAXN = 100005;
const int LOG = 20;
int st[MAXN][LOG];
int logs[MAXN];

void build(int n, vector<int> a) {
    logs[1] = 0;
    for(int i = 2; i <= n; i++) logs[i] = logs[i / 2] + 1;
    for(int i = 0; i < n; i++) st[i][0] = a[i];
    for(int j = 1; j < LOG; j++) {
        for(int i = 0; i + (1 << j) <= n; i++) {
            st[i][j] = min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);
        }
    }
}

int query(int l, int r) {
    int j = logs[r - l + 1];
    return min(st[l][j], st[r - (1 << j) + 1][j]);
}

int main() {
    vector<int> a;
    a.push_back(5);
    a.push_back(2);
    a.push_back(4);
    a.push_back(7);
    a.push_back(1);
    
    build(5, a);
    cout << query(0, 3) << "\\n";
    return 0;
}`
      }
    ]
  }
];
