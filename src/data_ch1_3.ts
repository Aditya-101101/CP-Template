import { Chapter } from "./types";

export const chapters1to3: Chapter[] = [
  {
    id: "ch1",
    title: "Chapter 1 : STL Containers",
    topics: [
      {
        id: "vector",
        title: "vector",
        explanation: "Dynamic array that handles automatic resizing. Perfect for general list storage.",
        timeComplexity: "O(1) amortized for push_back, O(1) for random access",
        spaceComplexity: "O(N) where N is the number of elements",
        beginnerNote: "Uses explicit loop index for printing instead of auto or range-based for loop.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    // Initialization
    vector<int> v;
    
    // Add elements
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);
    
    // Access and modify
    v[0] = 5;
    
    // Size and traversal
    int n = (int)v.size();
    for(int i = 0; i < n; i++) {
        cout << v[i] << " ";
    }
    cout << "\\n";
    
    // Remove last element
    v.pop_back();
    
    // Resize and clear
    v.resize(5, 0); // set size to 5, fill new with 0
    v.clear();      // remove all
    
    return 0;
}`
      },
      {
        id: "pair",
        title: "pair",
        explanation: "Simple container to couple two elements of different or same types together.",
        timeComplexity: "O(1) for access and creation",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses make_pair() explicitly for item creation instead of initializer lists.",
        code: `#include <iostream>
#include <string>

using namespace std;

int main() {
    // Declaration
    pair<int, string> p;
    
    // Initialization
    p = make_pair(1, "ICPC");
    
    // Access
    cout << p.first << " " << p.second << "\\n";
    
    // Comparison (without curly braces initializer lists)
    pair<int, int> a = make_pair(1, 2);
    pair<int, int> b = make_pair(1, 3);
    if (a < b) {
        cout << "a is smaller\\n";
    }
    
    return 0;
}`
      },
      {
        id: "array",
        title: "array",
        explanation: "Static, fixed-size container wrapping standard C-style arrays with STL-compatibility.",
        timeComplexity: "O(1) for access",
        spaceComplexity: "O(N) where N is the fixed size",
        beginnerNote: "Avoids curly braces initializer lists to assign values sequentially, keeping C++17 compatible.",
        code: `#include <iostream>
#include <array>
#include <algorithm>

using namespace std;

int main() {
    // Fixed-size STL array (assigning elements individually)
    array<int, 5> arr;
    arr[0] = 1;
    arr[1] = 5;
    arr[2] = 2;
    arr[3] = 4;
    arr[4] = 3;
    
    // Access
    cout << arr[0] << " size: " << arr.size() << "\\n";
    
    // STL compatibility
    sort(arr.begin(), arr.end());
    
    for(int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "string",
        title: "string",
        explanation: "Dynamic character sequence supporting standard STL operations like push_back and substring operations.",
        timeComplexity: "O(1) access, O(N) concatenation",
        spaceComplexity: "O(N)",
        beginnerNote: "Standard index loop used for clean character-by-character printing.",
        code: `#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

int main() {
    string s = "hello";
    
    // Concatenation
    s += " world";
    
    // Access
    char c = s[0];
    
    // Substring (position, length)
    string sub = s.substr(0, 5);
    
    // Modification
    s.push_back('!');
    s.pop_back();
    
    // Iteration
    for(int i = 0; i < (int)s.size(); i++) {
        cout << s[i];
    }
    
    return 0;
}`
      },
      {
        id: "stack",
        title: "stack",
        explanation: "LIFO (Last In First Out) container designed for depth-first searches and parenthesis matching.",
        timeComplexity: "O(1) for all operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Uses normal stack methods with size and emptiness checks before top access.",
        code: `#include <iostream>
#include <stack>

using namespace std;

int main() {
    stack<int> st;
    
    // LIFO operations
    st.push(10);
    st.push(20);
    
    // Check top
    if(!st.empty()) {
        cout << st.top() << "\\n";
    }
    
    // Remove top
    st.pop();
    
    cout << "Size: " << st.size() << "\\n";
    
    return 0;
}`
      },
      {
        id: "queue",
        title: "queue",
        explanation: "FIFO (First In First Out) container essential for Breadth-First Searches (BFS).",
        timeComplexity: "O(1) for all operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Standard push, pop, front, back queue code with no advanced shortcuts.",
        code: `#include <iostream>
#include <queue>

using namespace std;

int main() {
    queue<int> q;
    
    // FIFO operations
    q.push(1);
    q.push(2);
    
    // Check front/back
    if(!q.empty()) {
        cout << q.front() << " " << q.back() << "\\n";
    }
    
    // Remove front
    q.pop();
    
    return 0;
}`
      },
      {
        id: "deque",
        title: "deque",
        explanation: "Double-ended queue that allows fast insertion and deletion at both ends.",
        timeComplexity: "O(1) for front/back operations and random access",
        spaceComplexity: "O(N)",
        beginnerNote: "Styled with simple operations without complex iterator definitions.",
        code: `#include <iostream>
#include <deque>

using namespace std;

int main() {
    deque<int> dq;
    
    // Insert/Remove from both ends
    dq.push_back(10);
    dq.push_front(20);
    
    cout << dq.front() << " " << dq.back() << "\\n";
    
    dq.pop_front();
    dq.pop_back();
    
    // Random access like vector
    dq.push_back(1);
    cout << dq[0] << "\\n";
    
    return 0;
}`
      },
      {
        id: "priority_queue",
        title: "priority_queue",
        explanation: "Sorted queue retrieving the largest element first. Can be configured for min element.",
        timeComplexity: "O(log N) push/pop, O(1) top",
        spaceComplexity: "O(N)",
        beginnerNote: "Presents both max-heap and min-heap cleanly without custom operator/comparators.",
        code: `#include <iostream>
#include <queue>
#include <vector>

using namespace std;

int main() {
    // Max-heap (default)
    priority_queue<int> max_pq;
    max_pq.push(10);
    max_pq.push(30);
    max_pq.push(20);
    
    cout << max_pq.top() << "\\n"; // 30
    max_pq.pop();
    
    // Min-heap
    priority_queue<int, vector<int>, greater<int>> min_pq;
    min_pq.push(10);
    min_pq.push(30);
    min_pq.push(20);
    
    cout << min_pq.top() << "\\n"; // 10
    
    return 0;
}`
      },
      {
        id: "set",
        title: "set",
        explanation: "Container that stores unique elements in ascending sorted order using a binary search tree.",
        timeComplexity: "O(log N) for all operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Uses explicit set iterator inside a standard loop instead of auto or range-based for loops.",
        code: `#include <iostream>
#include <set>

using namespace std;

int main() {
    // Unique, sorted elements
    set<int> s;
    s.insert(5);
    s.insert(2);
    s.insert(5); // Ignored
    
    // Check existence
    if (s.count(2)) {
        cout << "Found\\n";
    }
    
    // Search (uses explicit iterator type)
    set<int>::iterator it = s.find(5);
    if (it != s.end()) {
        s.erase(it);
    }
    
    // Traversal (sorted order)
    for (set<int>::iterator i = s.begin(); i != s.end(); i++) {
        cout << *i << " ";
    }
    cout << "\\n";
    
    return 0;
}`
      },
      {
        id: "multiset",
        title: "multiset",
        explanation: "Similar to set, but allows multiple elements with duplicate values.",
        timeComplexity: "O(log N) for all operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Avoids auto to declare the explicit multiset iterator type when erasing a single instance.",
        code: `#include <iostream>
#include <set>

using namespace std;

int main() {
    // Sorted, allows duplicates
    multiset<int> ms;
    ms.insert(5);
    ms.insert(2);
    ms.insert(5); // Allowed
    
    // Count specific elements
    cout << ms.count(5) << "\\n"; // 2
    
    // Erase ONE instance using explicit iterator
    multiset<int>::iterator it = ms.find(5);
    if (it != ms.end()) {
        ms.erase(it);
    }
    
    // Erase ALL instances of value 2
    ms.erase(2);
    
    return 0;
}`
      },
      {
        id: "unordered_set",
        title: "unordered_set",
        explanation: "Stores unique elements in an arbitrary order using a hash table for ultra-fast lookup.",
        timeComplexity: "O(1) average, O(N) worst case",
        spaceComplexity: "O(N)",
        beginnerNote: "Uses explicit iterator type and avoids auto to verify search existence.",
        code: `#include <iostream>
#include <unordered_set>

using namespace std;

int main() {
    // Unique, NOT sorted (Hash table)
    unordered_set<int> us;
    us.insert(10);
    us.insert(5);
    
    unordered_set<int>::iterator it = us.find(10);
    if (it != us.end()) {
        cout << "Found\\n";
    }
    
    return 0;
}`
      },
      {
        id: "map",
        title: "map",
        explanation: "Key-value pair collection sorted in ascending order of keys using balanced trees.",
        timeComplexity: "O(log N) for all operations",
        spaceComplexity: "O(N)",
        beginnerNote: "Avoids auto. Iterates via explicit iterator, printing keys and values using (*it).first and (*it).second, thus completely avoiding arrow (->) syntax.",
        code: `#include <iostream>
#include <map>
#include <string>

using namespace std;

int main() {
    // Key-value pairs, sorted by key
    map<string, int> mp;
    mp["apple"] = 10;
    mp["banana"] = 5;
    
    // Access/Modification
    mp["apple"] += 2;
    
    // Existence
    if (mp.count("apple")) {
        cout << "Apples: " << mp["apple"] << "\\n";
    }
    
    // Iteration (avoiding auto and -> syntax for beginners)
    for (map<string, int>::iterator it = mp.begin(); it != mp.end(); it++) {
        cout << (*it).first << " -> " << (*it).second << "\\n";
    }
    
    return 0;
}`
      },
      {
        id: "unordered_map",
        title: "unordered_map",
        explanation: "Fast key-value mapping using hash tables without sorted guarantees.",
        timeComplexity: "O(1) average, O(N) worst case",
        spaceComplexity: "O(N)",
        beginnerNote: "Simplifies syntax to just show basic insertion, lookup, and printing.",
        code: `#include <iostream>
#include <unordered_map>

using namespace std;

int main() {
    // Key-value, NOT sorted (Hash table)
    unordered_map<int, int> um;
    um[100] = 1;
    um[200] = 2;
    
    cout << um[100] << "\\n";
    
    return 0;
}`
      }
    ]
  },
  {
    id: "ch2",
    title: "Chapter 2 : STL Algorithms",
    topics: [
      {
        id: "sort",
        title: "sort",
        explanation: "Highly optimized sorting algorithm. Supports default and custom sorting orders.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(log N) auxiliary",
        beginnerNote: "Replaced custom comparator struct with a simple global compare() function, and populates vector via push_back instead of initializer lists.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// Custom Comparator function
bool compare(int a, int b) {
    return a % 2 < b % 2; // evens first
}

int main() {
    // Avoid initializer lists
    vector<int> v;
    v.push_back(4);
    v.push_back(2);
    v.push_back(5);
    v.push_back(1);
    v.push_back(3);
    
    // Default: Ascending
    sort(v.begin(), v.end());
    
    // Descending
    sort(v.rbegin(), v.rend());
    
    // Custom Comparator function (Rule 2)
    sort(v.begin(), v.end(), compare);
    
    return 0;
}`
      },
      {
        id: "reverse",
        title: "reverse",
        explanation: "Reverses the order of elements in a range in-place.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses standard push_back calls to avoid initializer list usage.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <string>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    v.push_back(4);
    
    reverse(v.begin(), v.end()); // {4, 3, 2, 1}
    
    string s = "abcd";
    reverse(s.begin(), s.end()); // "dcba"
    
    return 0;
}`
      },
      {
        id: "lower_bound_upper_bound",
        title: "lower_bound / upper_bound",
        explanation: "Binary search algorithms to find first elements matching or exceeding value thresholds.",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Replaces auto with explicit vector<int>::iterator types to help beginners visualize binary search bounds.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    // Array MUST be sorted
    vector<int> v;
    v.push_back(10);
    v.push_back(20);
    v.push_back(20);
    v.push_back(30);
    v.push_back(40);
    
    // First element >= 20 (Avoid auto)
    vector<int>::iterator it_lb = lower_bound(v.begin(), v.end(), 20);
    cout << "Lower bound index: " << (it_lb - v.begin()) << "\\n";
    
    // First element > 20
    vector<int>::iterator it_ub = upper_bound(v.begin(), v.end(), 20);
    cout << "Upper bound index: " << (it_ub - v.begin()) << "\\n";
    
    return 0;
}`
      },
      {
        id: "binary_search",
        title: "binary_search",
        explanation: "Checks if a value exists in a sorted collection using binary search.",
        timeComplexity: "O(log N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses standard push_back calls to construct the test vector.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    v.push_back(4);
    v.push_back(5);
    
    if (binary_search(v.begin(), v.end(), 3)) {
        cout << "Found\\n";
    }
    
    return 0;
}`
      },
      {
        id: "next_prev_permutation",
        title: "next_permutation / prev_permutation",
        explanation: "Reorganizes elements into the next lexicographical permutation.",
        timeComplexity: "O(N) per call, total O(N! * N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Replaces range-based loop (for int x : v) with standard index-based loop.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    
    // To get all permutations, start with sorted array
    sort(v.begin(), v.end());
    
    do {
        for(int i = 0; i < (int)v.size(); i++) {
            cout << v[i] << " ";
        }
        cout << "\\n";
    } while (next_permutation(v.begin(), v.end()));
    
    return 0;
}`
      },
      {
        id: "unique",
        title: "unique",
        explanation: "Removes consecutive duplicates from a range. Best used after sorting.",
        timeComplexity: "O(N log N) for sort, O(N) for unique",
        spaceComplexity: "O(1)",
        beginnerNote: "Avoids auto. Replaces iterator and loop variables with explicit types.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(2);
    v.push_back(3);
    v.push_back(3);
    v.push_back(3);
    v.push_back(4);
    v.push_back(2);
    
    // unique only removes CONSECUTIVE duplicates
    // Standard procedure: Sort then unique
    sort(v.begin(), v.end());
    
    vector<int>::iterator it = unique(v.begin(), v.end());
    v.erase(it, v.end());
    
    for(int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "erase_remove",
        title: "erase-remove",
        explanation: "Standard STL idiom to remove all instances of a specific value from a vector.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses explicit loops to print results, entirely eliminating range-based loops and auto.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(4);
    v.push_back(2);
    v.push_back(4);
    v.push_back(3);
    
    // Remove all 4s
    v.erase(remove(v.begin(), v.end(), 4), v.end());
    
    for(int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "rotate",
        title: "rotate",
        explanation: "Rotates elements left so a middle element becomes the new first element.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Prunes range loops for standard index loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    v.push_back(4);
    v.push_back(5);
    
    // Rotate to left by 2 positions
    // Middle iterator becomes the new first
    rotate(v.begin(), v.begin() + 2, v.end());
    
    for(int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " "; // 3 4 5 1 2
    }
    
    return 0;
}`
      },
      {
        id: "merge",
        title: "merge",
        explanation: "Combines two pre-sorted containers into a single sorted container.",
        timeComplexity: "O(N + M)",
        spaceComplexity: "O(N + M) for result",
        beginnerNote: "Avoids initializer lists and range-based loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v1;
    v1.push_back(1);
    v1.push_back(3);
    v1.push_back(5);
    
    vector<int> v2;
    v2.push_back(2);
    v2.push_back(4);
    v2.push_back(6);
    
    vector<int> res(6);
    
    merge(v1.begin(), v1.end(), v2.begin(), v2.end(), res.begin());
    
    for(int i = 0; i < (int)res.size(); i++) {
        cout << res[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "find_count",
        title: "find / count",
        explanation: "Finds an element or counts its occurrences in a range.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Uses explicit vector<int>::iterator type instead of auto.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);
    v.push_back(20);
    v.push_back(40);
    
    // find (avoiding auto)
    vector<int>::iterator it = find(v.begin(), v.end(), 30);
    if (it != v.end()) {
        cout << "Found at index " << (it - v.begin()) << "\\n";
    }
    
    // count
    int c = count(v.begin(), v.end(), 20);
    cout << "Count of 20: " << c << "\\n";
    
    return 0;
}`
      },
      {
        id: "max_element_min_element",
        title: "max_element / min_element",
        explanation: "Returns iterators pointing to the maximum or minimum elements in a range.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Replaces auto with explicit vector iterators.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(5);
    v.push_back(2);
    v.push_back(9);
    v.push_back(1);
    v.push_back(7);
    
    vector<int>::iterator it_max = max_element(v.begin(), v.end());
    vector<int>::iterator it_min = min_element(v.begin(), v.end());
    
    cout << "Max: " << *it_max << " at " << (it_max - v.begin()) << "\\n";
    cout << "Min: " << *it_min << " at " << (it_min - v.begin()) << "\\n";
    
    return 0;
}`
      },
      {
        id: "accumulate_partial_sum",
        title: "accumulate / partial_sum",
        explanation: "Computes total sum or prefix sums of elements in a range.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1) for accumulate, O(N) for partial_sum result",
        beginnerNote: "Removes range-based loops to iterate with explicit indices.",
        code: `#include <iostream>
#include <vector>
#include <numeric>

using namespace std;

int main() {
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);
    v.push_back(4);
    v.push_back(5);
    
    // sum (initial value 0)
    int sum = accumulate(v.begin(), v.end(), 0);
    
    // partial_sum
    vector<int> pref(5);
    partial_sum(v.begin(), v.end(), pref.begin());
    
    for(int i = 0; i < (int)pref.size(); i++) {
        cout << pref[i] << " "; // 1 3 6 10 15
    }
    
    return 0;
}`
      }
    ]
  },
  {
    id: "ch3",
    title: "Chapter 3 : Arrays",
    topics: [
      {
        id: "prefix_sum",
        title: "Prefix Sum",
        explanation: "Precomputes the sum of array elements up to each index for O(1) range sum queries.",
        timeComplexity: "O(N) build, O(1) query",
        spaceComplexity: "O(N)",
        beginnerNote: "Fully beginner friendly, 1-indexed, utilizing standard for-loops.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    // Build prefix sum array (1-indexed recommended)
    vector<long long> pref(n + 1, 0);
    for(int i = 1; i <= n; i++) {
        pref[i] = pref[i-1] + a[i-1];
    }
    
    // Query sum of range [L, R] (1-indexed)
    int q;
    cin >> q;
    while(q--) {
        int l, r;
        cin >> l >> r;
        cout << pref[r] - pref[l-1] << "\\n";
    }
    
    return 0;
}`
      },
      {
        id: "prefix_xor",
        title: "Prefix XOR",
        explanation: "Precomputes cumulative XOR of array elements. Query uses range XOR identity: L to R = pref[R] ^ pref[L-1].",
        timeComplexity: "O(N) build, O(1) query",
        spaceComplexity: "O(N)",
        beginnerNote: "Employs simple 1-indexed loops with explicit vectors.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    vector<int> pxor(n + 1, 0);
    for(int i = 1; i <= n; i++) {
        pxor[i] = pxor[i-1] ^ a[i-1];
    }
    
    // XOR of range [L, R]
    int l = 1, r = n;
    int res = pxor[r] ^ pxor[l-1];
    
    return 0;
}`
      },
      {
        id: "difference_array",
        title: "Difference Array",
        explanation: "Enables O(1) interval updates [L, R] by updating borders. Original array is restored via prefix sum.",
        timeComplexity: "O(1) update, O(N) to recover",
        spaceComplexity: "O(N)",
        beginnerNote: "Constructs difference array using regular array traversals.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> diff(n + 2, 0);
    
    // Range Update: Add X to elements in range [L, R]
    while(q--) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        diff[l] += x;
        diff[r + 1] -= x;
    }
    
    // Recover original array via prefix sums of differences
    vector<long long> a(n + 1);
    long long current = 0;
    for(int i = 1; i <= n; i++) {
        current += diff[i];
        a[i] = current;
        cout << a[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "2d_prefix_sum",
        title: "2D Prefix Sum",
        explanation: "Computes 2D grid cumulative sum to query sub-grid rectangles in constant time.",
        timeComplexity: "O(NM) build, O(1) query",
        spaceComplexity: "O(NM)",
        beginnerNote: "Simple nested loop matrix builder, free of references or complex class logic.",
        code: `#include <iostream>
#include <vector>

using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<long long> > mat(n + 1, vector<long long>(m + 1));
    vector<vector<long long> > pref(n + 1, vector<long long>(m + 1, 0));
    
    for(int i = 1; i <= n; i++) {
        for(int j = 1; j <= m; j++) {
            cin >> mat[i][j];
            pref[i][j] = mat[i][j] + pref[i-1][j] + pref[i][j-1] - pref[i-1][j-1];
        }
    }
    
    // Sum of submatrix from (x1, y1) to (x2, y2)
    int x1, y1, x2, y2;
    cin >> x1 >> y1 >> x2 >> y2;
    long long ans = pref[x2][y2] - pref[x1-1][y2] - pref[x2][y1-1] + pref[x1-1][y1-1];
    
    return 0;
}`
      },
      {
        id: "coordinate_compression",
        title: "Coordinate Compression",
        explanation: "Maps large sparse value coordinates into a smaller index space [0, Size-1] while preserving relative orders.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Eliminates auto. Replaces range-based loops with traditional index loops.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    // 1. Copy and sort unique values
    vector<int> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    
    // 2. Map original values to their rank (0 to size-1)
    for(int i = 0; i < n; i++) {
        int compressed = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
        a[i] = compressed;
    }
    
    for(int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    
    return 0;
}`
      },
      {
        id: "two_pointers",
        title: "Two Pointers (Target Sum)",
        explanation: "Searches for pairs yielding a target sum on a sorted array by moving low and high borders inwards.",
        timeComplexity: "O(N) after sorting",
        spaceComplexity: "O(1)",
        beginnerNote: "Clean, classic index-based low/high iteration.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    // Array must be sorted
    sort(a.begin(), a.end());
    
    int left = 0, right = n - 1;
    bool found = false;
    while(left < right) {
        int sum = a[left] + a[right];
        if (sum == target) {
            cout << a[left] << " " << a[right] << "\\n";
            found = true;
            break;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    
    if(!found) cout << "-1\\n";
    
    return 0;
}`
      },
      {
        id: "sliding_window",
        title: "Sliding Window (Max Sum Subarray of size K)",
        explanation: "Maintains a running subarray sum of constant size K by adding the leading element and subtracting the trailing element.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Procedural sliding index variables.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    if (n < k) return 0;
    
    long long current_sum = 0;
    for(int i = 0; i < k; i++) current_sum += a[i];
    
    long long max_sum = current_sum;
    for(int i = k; i < n; i++) {
        current_sum += a[i] - a[i - k];
        max_sum = max(max_sum, current_sum);
    }
    
    cout << max_sum << "\\n";
    
    return 0;
}`
      },
      {
        id: "kadane",
        title: "Kadane's Algorithm",
        explanation: "Computes the maximum sum of a contiguous subarray in linear time by resetting accumulated sums below zero.",
        timeComplexity: "O(N)",
        spaceComplexity: "O(1)",
        beginnerNote: "Simple state-saving variables inside a standard for-loop.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++) cin >> a[i];
    
    long long max_so_far = -2e18; // Very small value
    long long current_max = 0;
    
    for(int i = 0; i < n; i++) {
        current_max += a[i];
        if (max_so_far < current_max) max_so_far = current_max;
        if (current_max < 0) current_max = 0;
    }
    
    cout << max_so_far << "\\n";
    
    return 0;
}`
      },
      {
        id: "merge_intervals",
        title: "Merge Intervals",
        explanation: "Merges overlapping intervals by sorting them by start time, then stitching continuous boundaries.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces custom 'Interval' struct with vector<pair<int, int>>. Compares intervals via a standard compareIntervals() function, completely removing struct objects and constructor initialization lists.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// Replaces Interval struct with pair<int, int> (first = start, second = end)
bool compareIntervals(pair<int, int> a, pair<int, int> b) {
    return a.first < b.first;
}

int main() {
    int n;
    cin >> n;
    vector<pair<int, int> > intervals(n);
    for(int i = 0; i < n; i++) {
        cin >> intervals[i].first >> intervals[i].second;
    }
    
    if (n == 0) return 0;
    
    sort(intervals.begin(), intervals.end(), compareIntervals);
    
    vector<pair<int, int> > merged;
    merged.push_back(intervals[0]);
    
    for(int i = 1; i < n; i++) {
        if (intervals[i].first <= merged.back().second) {
            merged.back().second = max(merged.back().second, intervals[i].second);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    
    for(int i = 0; i < (int)merged.size(); i++) {
        cout << "[" << merged[i].first << ", " << merged[i].second << "] ";
    }
    cout << "\\n";
    
    return 0;
}`
      },
      {
        id: "sweep_line",
        title: "Sweep Line (Interval Intersection / Overlap)",
        explanation: "Tracks overlapping events at any timeline location x by sorting event markers (+1 for start, -1 for end) sequentially.",
        timeComplexity: "O(N log N)",
        spaceComplexity: "O(N)",
        beginnerNote: "Replaces custom 'Event' struct with pair<int, int> (first = x-coordinate, second = type). Uses compareEvents() function to process starts (+1) before ends (-1) at matching coordinates.",
        code: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

// Replaces Event struct with pair<int, int> (first = x, second = type: +1 / -1)
bool compareEvents(pair<int, int> a, pair<int, int> b) {
    if (a.first != b.first) {
        return a.first < b.first;
    }
    return a.second > b.second; // Process starts (+1) before ends (-1)
}

int main() {
    int n;
    cin >> n;
    vector<pair<int, int> > events;
    for(int i = 0; i < n; i++) {
        int l, r;
        cin >> l >> r;
        events.push_back(make_pair(l, 1));
        events.push_back(make_pair(r, -1));
    }
    
    sort(events.begin(), events.end(), compareEvents);
    
    int max_overlap = 0;
    int current = 0;
    for(int i = 0; i < (int)events.size(); i++) {
        current += events[i].second;
        max_overlap = max(max_overlap, current);
    }
    
    cout << max_overlap << "\\n";
    
    return 0;
}`
      }
    ]
  }
];
