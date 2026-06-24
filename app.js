const STORE = "bytequiz_attempts_v5";
const $ = (selector) => document.querySelector(selector);
const clean = (text) => String(text).trim().toLowerCase();
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");

// Embedded questions as a robust fallback for local CORS/file:// testing
const FALLBACK_QUESTIONS = [
  {
    "id": "dsa-arr-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Arrays",
    "difficulty": "Easy",
    "question": "What is the time complexity of accessing an element in an array by its index?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    "answer": 0,
    "explanation": "Arrays support direct addressing, allowing any element to be accessed in O(1) constant time if the index is known."
  },
  {
    "id": "dsa-arr-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Arrays",
    "difficulty": "Easy",
    "question": "Which of the following describes the memory allocation of a standard static array?",
    "options": ["Contiguous memory blocks", "Non-contiguous memory blocks", "Allocated dynamically at runtime only", "Linked via pointers"],
    "answer": 0,
    "explanation": "Standard arrays are stored in contiguous memory locations, which enables fast indexing."
  },
  {
    "id": "dsa-arr-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "If an array is initialized as 'int arr[5] = {1, 2}', what will be the value of arr[3] in C/C++?",
    "options": ["Garbage value", "0", "1", "Compiler error"],
    "answer": 1,
    "explanation": "When an array is partially initialized in C/C++, the remaining elements are automatically initialized to zero."
  },
  {
    "id": "dsa-arr-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Arrays",
    "difficulty": "Medium",
    "question": "What is the time complexity of inserting an element at the beginning of a dynamic array of size n in the worst case?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    "answer": 2,
    "explanation": "Inserting at the beginning requires shifting all existing elements one position to the right, taking O(n) time."
  },
  {
    "id": "dsa-arr-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Arrays",
    "difficulty": "Hard",
    "question": "What is the amortized time complexity of appending an element to a dynamic array (like std::vector in C++ or ArrayList in Java)?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    "answer": 0,
    "explanation": "Although resizing the array takes O(n) time when it fills up, this happens infrequently. The average (amortized) cost per append is O(1)."
  },
  {
    "id": "dsa-ll-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Linked Lists",
    "difficulty": "Easy",
    "question": "Which of the following is a key disadvantage of a singly linked list compared to a standard array?",
    "options": ["Dynamic memory allocation", "No support for random access", "Higher insertion overhead at the head", "Requires contiguous memory blocks"],
    "answer": 1,
    "explanation": "Singly linked lists do not support random access. To find the i-th element, you must traverse from the head, which takes O(n) time."
  },
  {
    "id": "dsa-ll-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Linked Lists",
    "difficulty": "Medium",
    "question": "What is the time complexity to insert a new node at the beginning of a singly linked list, given a pointer to the head node?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 0,
    "explanation": "Inserting at the head only requires allocating the new node, pointing its next pointer to the current head, and updating the head pointer. This is a constant time O(1) operation."
  },
  {
    "id": "dsa-ll-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Linked Lists",
    "difficulty": "Hard",
    "question": "Which algorithm is commonly used to detect a cycle in a linked list using two pointers moving at different speeds?",
    "options": ["Dijkstra's Algorithm", "Kruskal's Algorithm", "Floyd's Cycle-Finding Algorithm", "Binary Search"],
    "answer": 2,
    "explanation": "Floyd's Cycle-Finding Algorithm (or Tortoise and Hare) uses a slow pointer (moves 1 step) and a fast pointer (moves 2 steps) to detect if a cycle exists."
  },
  {
    "id": "dsa-ll-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Linked Lists",
    "difficulty": "Easy",
    "question": "In a doubly linked list, how many pointers does each node contain (excluding sentinel nodes)?",
    "options": ["1", "2", "3", "0"],
    "answer": 1,
    "explanation": "Each node in a doubly linked list contains two pointers: one pointing to the next node and one pointing to the previous node."
  },
  {
    "id": "dsa-ll-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Linked Lists",
    "difficulty": "Medium",
    "question": "What is the primary advantage of a circular linked list over a linear singly linked list?",
    "options": ["O(1) access to any node", "Any node can be starting point for traversal", "Requires less memory per node", "Automatically sorted"],
    "answer": 1,
    "explanation": "In a circular linked list, the last node points back to the first node. Therefore, the entire list can be traversed starting from any node."
  },
  {
    "id": "dsa-st-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Stacks",
    "difficulty": "Easy",
    "question": "Which ordering rule does a stack follow?",
    "options": ["First-In, First-Out (FIFO)", "Last-In, First-Out (LIFO)", "Random access", "Sorted access"],
    "answer": 1,
    "explanation": "A stack follows last in, first out (LIFO). The most recently pushed item is popped first."
  },
  {
    "id": "dsa-st-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Stacks",
    "difficulty": "Easy",
    "question": "What is the term used when trying to pop an element from an empty stack?",
    "options": ["Overflow", "Underflow", "Garbage collection", "Dereferencing"],
    "answer": 1,
    "explanation": "Underflow occurs when attempting to pop or access an element from a stack that has no elements."
  },
  {
    "id": "dsa-st-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Stacks",
    "difficulty": "Medium",
    "question": "Which data structure is typically used by compilers to implement recursion and function calls?",
    "options": ["Queue", "Stack", "Binary Tree", "Heap"],
    "answer": 1,
    "explanation": "Compilers use a call stack to store activation records, tracking local variables and return addresses for recursive and standard function calls."
  },
  {
    "id": "dsa-st-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Stacks",
    "difficulty": "Medium",
    "question": "What is the equivalent postfix expression for the infix expression: A + B * C?",
    "options": ["A B C * +", "A B + C *", "+ * A B C", "A B C + *"],
    "answer": 0,
    "explanation": "Following operator precedence, B * C is evaluated first (BC*), then added to A, resulting in A BC* +."
  },
  {
    "id": "dsa-st-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Stacks",
    "difficulty": "Hard",
    "question": "How many stacks are minimum required to implement a queue?",
    "options": ["1", "2", "3", "4"],
    "answer": 1,
    "explanation": "To implement a FIFO queue using LIFO stacks, you need at least two stacks (one for enqueueing, and one to reverse order for dequeueing)."
  },
  {
    "id": "dsa-qu-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Queues",
    "difficulty": "Easy",
    "question": "Which data structure follows the First-In, First-Out (FIFO) principle?",
    "options": ["Stack", "Queue", "Binary Search Tree", "Max-Heap"],
    "answer": 1,
    "explanation": "A queue operates on a First-In, First-Out (FIFO) basis, meaning elements are inserted at the rear and removed from the front."
  },
  {
    "id": "dsa-qu-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Queues",
    "difficulty": "Medium",
    "question": "Which data structure is most suitable for implementing Breadth-First Search (BFS) on a graph?",
    "options": ["Stack", "Queue", "Priority Queue", "Hash Map"],
    "answer": 1,
    "explanation": "BFS visits vertices level-by-level, which is naturally managed using a Queue to keep track of vertices to explore next."
  },
  {
    "id": "dsa-qu-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Queues",
    "difficulty": "Easy",
    "question": "In a standard queue implementation, where are insertions and deletions performed?",
    "options": ["Insertions at front, deletions at rear", "Insertions at rear, deletions at front", "Insertions and deletions at both ends", "Insertions and deletions only at front"],
    "answer": 1,
    "explanation": "Elements are enqueued (inserted) at the rear and dequeued (deleted) from the front."
  },
  {
    "id": "dsa-qu-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Queues",
    "difficulty": "Medium",
    "question": "What is the primary benefit of a Circular Queue over a standard linear array queue?",
    "options": ["Faster sorting time", "Avoids wasting memory space at the front of the array", "Allows random access of elements", "Requires no pointers"],
    "answer": 1,
    "explanation": "In a linear array queue, dequeuing leaves empty spaces at the front that cannot be reused. A circular queue connects the end back to the start, reusing empty slots."
  },
  {
    "id": "dsa-qu-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Queues",
    "difficulty": "Hard",
    "question": "What is a Deque (Double-Ended Queue)?",
    "options": ["A queue with elements sorted in descending order", "A queue where elements can be inserted or deleted from either the front or the rear", "A queue that uses two distinct array buffers", "A queue that only allows deletion from the middle"],
    "answer": 1,
    "explanation": "A Double-Ended Queue (Deque) supports insertion and deletion at both the front and rear ends in O(1) time."
  },
  {
    "id": "dsa-tr-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Trees",
    "difficulty": "Hard",
    "question": "In an AVL tree, what must be true for every node's balance factor?",
    "options": ["Balance factor is -1, 0, or 1", "Every node has two children", "The tree is always complete", "All leaves are at the same level"],
    "answer": 0,
    "explanation": "AVL trees maintain height balance by keeping every node's balance factor between -1 and 1."
  },
  {
    "id": "dsa-tr-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Trees",
    "difficulty": "Easy",
    "question": "In a binary search tree (BST), where is the minimum value always located?",
    "options": ["The root node", "The rightmost node", "The leftmost node", "Any leaf node"],
    "answer": 2,
    "explanation": "In a BST, all elements to the left of a node are smaller than the node. Following the left children recursively leads to the leftmost node, which is the minimum value."
  },
  {
    "id": "dsa-tr-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Trees",
    "difficulty": "Hard",
    "question": "What is the worst-case time complexity of searching for an element in a Red-Black Tree with n nodes?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 1,
    "explanation": "Red-Black Trees are self-balancing binary search trees. Their height is guaranteed to be O(log n), so search, insertion, and deletion are always O(log n) even in the worst case."
  },
  {
    "id": "dsa-tr-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Trees",
    "difficulty": "Medium",
    "question": "Which traversal of a Binary Search Tree (BST) outputs the node values in sorted ascending order?",
    "options": ["Pre-order traversal", "In-order traversal", "Post-order traversal", "Level-order traversal"],
    "answer": 1,
    "explanation": "In-order traversal visits the left subtree, the root, and then the right subtree, which processes BST keys in strictly increasing order."
  },
  {
    "id": "dsa-tr-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Trees",
    "difficulty": "Medium",
    "question": "What is the maximum number of nodes in a binary tree of height h (where height of root is 0)?",
    "options": ["2^h", "2^(h+1) - 1", "2^h - 1", "h^2"],
    "answer": 1,
    "explanation": "A fully complete binary tree of height h has 2^(h+1) - 1 nodes. For example, height 0 has 2^1 - 1 = 1 node; height 1 has 2^2 - 1 = 3 nodes."
  },
  {
    "id": "dsa-gr-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Which algorithm finds the shortest paths from a single source vertex to all other vertices in a weighted graph with non-negative edge weights?",
    "options": ["Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Floyd-Warshall Algorithm", "Prim's Algorithm"],
    "answer": 0,
    "explanation": "Dijkstra's algorithm solves the single-source shortest path problem for graphs with non-negative edge weights in O((V + E) log V) time using a priority queue."
  },
  {
    "id": "dsa-gr-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Graphs",
    "difficulty": "Hard",
    "question": "What is the time complexity of Prim's algorithm for finding a Minimum Spanning Tree (MST) using a binary heap?",
    "options": ["O(V + E)", "O(E log V)", "O(V log V)", "O(V * E)"],
    "answer": 1,
    "explanation": "Using a binary heap, extracting the minimum vertex takes O(log V) and updating the keys takes O(log V) for each edge. Thus, the total time complexity is O((V + E) log V), which simplifies to O(E log V) for connected graphs."
  },
  {
    "id": "dsa-gr-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Which representation of a graph is most space-efficient for a sparse graph with V vertices and E edges?",
    "options": ["Adjacency Matrix", "Adjacency List", "Incidence Matrix", "Complete Graph representation"],
    "answer": 1,
    "explanation": "An adjacency list consumes O(V + E) space, which is highly efficient for sparse graphs (where E is much smaller than V^2). An adjacency matrix always requires O(V^2) space."
  },
  {
    "id": "dsa-gr-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Graphs",
    "difficulty": "Medium",
    "question": "Which algorithm can detect cycles in a directed graph and is also used to find a linear ordering of vertices representing dependencies?",
    "options": ["Kruskal's Algorithm", "Topological Sort (using DFS)", "Dijkstra's Algorithm", "Binary Search Tree Traversal"],
    "answer": 1,
    "explanation": "Topological sorting of a directed acyclic graph (DAG) produces a linear ordering of its vertices. DFS can perform this sorting and detect cycles if a back edge is encountered."
  },
  {
    "id": "dsa-gr-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Graphs",
    "difficulty": "Hard",
    "question": "Which algorithm should be used to find the shortest path from a single source vertex to all other vertices in a graph that contains negative edge weights?",
    "options": ["Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm"],
    "answer": 1,
    "explanation": "Bellman-Ford algorithm can handle negative edge weights and detect negative cycles, whereas Dijkstra's algorithm may fail or run indefinitely."
  },
  {
    "id": "dsa-hs-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Hashing",
    "difficulty": "Medium",
    "question": "What is the average-case search time in a well-designed hash table?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 0,
    "explanation": "With a good hash function and controlled load factor, search is constant time on average, i.e., O(1)."
  },
  {
    "id": "dsa-hs-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Hashing",
    "difficulty": "Hard",
    "question": "Which collision resolution technique chains keys that hash to the same slot using a linked list?",
    "options": ["Linear Probing", "Quadratic Probing", "Double Hashing", "Chaining"],
    "answer": 3,
    "explanation": "Chaining (or open hashing) resolves collisions by storing all elements that hash to the same slot in a linked list or another dynamic data structure attached to that slot."
  },
  {
    "id": "dsa-hs-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Hashing",
    "difficulty": "Easy",
    "question": "What is a hash collision in a hash table?",
    "options": ["Two different keys produce the same hash value", "The hash table becomes completely full", "A key maps to a negative index", "The hash function returns a float value"],
    "answer": 0,
    "explanation": "A collision occurs when two distinct keys produce the identical hash code, mapping to the same bucket in the hash table."
  },
  {
    "id": "dsa-hs-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Hashing",
    "difficulty": "Medium",
    "question": "What is the worst-case search time complexity in a hash table that resolves collisions using singly linked lists (Chaining)?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 2,
    "explanation": "In the worst case, all keys hash to the same slot, turning the hash table into a single linked list of length n, which requires O(n) search time."
  },
  {
    "id": "dsa-hs-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Hashing",
    "difficulty": "Hard",
    "question": "What is the load factor of a hash table?",
    "options": ["The ratio of occupied slots to total number of slots", "The time taken to compute a hash value", "The number of collisions divided by total elements", "The maximum number of items a single bucket can store"],
    "answer": 0,
    "explanation": "The load factor (usually represented by alpha) is defined as n/m, where n is the number of occupied slots (or items stored) and m is the total number of slots (buckets) in the table."
  },
  {
    "id": "dsa-hp-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Heaps",
    "difficulty": "Medium",
    "question": "What is the time complexity of inserting a new element into a binary heap of size n?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 1,
    "explanation": "Inserting into a binary heap involves placing the element at the end and bubbling it up (heapifying up) along the path to the root, which has a maximum height of O(log n)."
  },
  {
    "id": "dsa-hp-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Heaps",
    "difficulty": "Easy",
    "question": "In a binary max-heap, where is the largest element always located?",
    "options": ["At the leftmost leaf node", "At the root node", "At the rightmost leaf node", "In the middle level"],
    "answer": 1,
    "explanation": "A max-heap maintains the property that every parent node is greater than or equal to its children. Thus, the absolute maximum is always at the root."
  },
  {
    "id": "dsa-hp-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Heaps",
    "difficulty": "Medium",
    "question": "What is the time complexity to extract the minimum element from a binary min-heap of size n?",
    "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    "answer": 1,
    "explanation": "Extracting the root takes O(1) access, but we must swap the root with the last leaf node and heapify down to restore the heap property, which takes O(log n) time."
  },
  {
    "id": "dsa-hp-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Heaps",
    "difficulty": "Hard",
    "question": "What is the time complexity of building a binary heap from an unsorted array of n elements using the bottom-up Heapify method (Floyd's algorithm)?",
    "options": ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"],
    "answer": 1,
    "explanation": "Building a heap bottom-up takes linear O(n) time because the majority of nodes are near the leaves, where heapify operations take very few steps."
  },
  {
    "id": "dsa-hp-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Heaps",
    "difficulty": "Medium",
    "question": "Which binary tree property is strictly maintained by a binary heap?",
    "options": ["Full binary tree", "Complete binary tree", "Perfect binary tree", "Degenerate tree"],
    "answer": 1,
    "explanation": "A binary heap is represented as a complete binary tree (every level is filled except possibly the last, which is filled from left to right), allowing it to be stored efficiently in an array."
  },
  {
    "id": "dsa-sr-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Sorting",
    "difficulty": "Easy",
    "question": "What is the best-case time complexity of Bubble Sort when the input array is already sorted, assuming an optimized implementation?",
    "options": ["O(1)", "O(n)", "O(n log n)", "O(n^2)"],
    "answer": 1,
    "explanation": "An optimized Bubble Sort can check if any swaps were made in the first pass. If no swaps were made, the array is sorted, completing in O(n) time."
  },
  {
    "id": "dsa-sr-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Sorting",
    "difficulty": "Medium",
    "question": "Which sorting algorithm is stable and guarantees a time complexity of O(n log n) in the worst case?",
    "options": ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
    "answer": 2,
    "explanation": "Merge Sort is a stable divide-and-conquer algorithm that runs in O(n log n) time in all cases (best, average, worst)."
  },
  {
    "id": "dsa-sr-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Sorting",
    "difficulty": "Hard",
    "question": "What is the worst-case time complexity of Quick Sort, and when does it occur?",
    "options": ["O(n log n), when the array is randomly shuffled", "O(n^2), when the pivot consistently splits the array into highly unbalanced partitions", "O(n log n), when the pivot always splits the array into two equal halves", "O(n^2), when all elements are identical and we use an optimized partition scheme"],
    "answer": 1,
    "explanation": "Quick Sort worst-case is O(n^2), which occurs when the pivot selection consistently results in extremely unbalanced partitions (e.g., choosing the first or last element of an already sorted array)."
  },
  {
    "id": "dsa-sr-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Sorting",
    "difficulty": "Easy",
    "question": "Which sorting algorithm splits the input array into a sorted and an unsorted part, repeatedly picking the minimum element from the unsorted part and putting it in the sorted part?",
    "options": ["Insertion Sort", "Selection Sort", "Bubble Sort", "Quick Sort"],
    "answer": 1,
    "explanation": "Selection sort divides the array into sorted and unsorted regions, finds the smallest item in the unsorted region, and swaps it to the end of the sorted region."
  },
  {
    "id": "dsa-sr-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Sorting",
    "difficulty": "Medium",
    "question": "What does it mean for a sorting algorithm to be 'stable'?",
    "options": ["It uses O(1) auxiliary space", "It maintains the relative order of elements with equal keys", "It guarantees O(n log n) time complexity in all cases", "It does not use recursion"],
    "answer": 1,
    "explanation": "A stable sort preserves the initial relative order of records with equal keys."
  },
  {
    "id": "dsa-dp-1",
    "subject": "Data Structures and Algorithms",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "question": "What is the technique called where we store the results of expensive function calls to avoid repeating the same computations in dynamic programming?",
    "options": ["Recursion", "Tabulation", "Memoization", "Backtracking"],
    "answer": 2,
    "explanation": "Memoization is a top-down caching technique that stores the results of function calls so they can be reused when the same inputs occur again."
  },
  {
    "id": "dsa-dp-2",
    "subject": "Data Structures and Algorithms",
    "topic": "Dynamic Programming",
    "difficulty": "Hard",
    "question": "Which of the following is a primary difference between Dynamic Programming and Divide-and-Conquer?",
    "options": [
      "Dynamic Programming only works with arrays, while Divide-and-Conquer works with trees",
      "Dynamic Programming is used for overlapping subproblems, whereas Divide-and-Conquer is typically used for non-overlapping, independent subproblems",
      "Divide-and-Conquer requires O(n) extra space, whereas Dynamic Programming requires no extra space",
      "Dynamic Programming is always iterative, while Divide-and-Conquer is always recursive"
    ],
    "answer": 1,
    "explanation": "Dynamic Programming is applied when subproblems overlap (i.e. the same subproblems are solved repeatedly). Divide-and-conquer solves independent subproblems (like in Merge Sort)."
  },
  {
    "id": "dsa-dp-3",
    "subject": "Data Structures and Algorithms",
    "topic": "Dynamic Programming",
    "difficulty": "Easy",
    "question": "What is the bottom-up approach of Dynamic Programming commonly referred to as?",
    "options": ["Memoization", "Tabulation", "Backtracking", "Divide and Conquer"],
    "answer": 1,
    "explanation": "Tabulation is the bottom-up approach where we solve the smallest subproblems first and fill a table (usually an array or matrix) iteratively."
  },
  {
    "id": "dsa-dp-4",
    "subject": "Data Structures and Algorithms",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "question": "Which of the following problems can be solved using Dynamic Programming?",
    "options": ["Fibonacci Sequence", "0/1 Knapsack Problem", "Longest Common Subsequence", "All of the above"],
    "answer": 3,
    "explanation": "Fibonacci, 0/1 Knapsack, and Longest Common Subsequence are all classic examples of problems that exhibit overlapping subproblems and optimal substructure, making them solvable by dynamic programming."
  },
  {
    "id": "dsa-dp-5",
    "subject": "Data Structures and Algorithms",
    "topic": "Dynamic Programming",
    "difficulty": "Hard",
    "question": "In Dynamic Programming, what does the term 'optimal substructure' mean?",
    "options": [
      "The space complexity of the algorithm is always O(n)",
      "An optimal solution to the problem can be constructed from optimal solutions to its subproblems",
      "The subproblems do not overlap with each other",
      "The problem can only be solved using a recursive function with memoization"
    ],
    "answer": 1,
    "explanation": "A problem has optimal substructure if an optimal solution to the overall problem contains within it optimal solutions to the subproblems."
  }
];

// Topic to subtopic study suggestions dictionary
const TOPIC_FEEDBACK = {
  "Arrays": "subarray problems, two-pointer techniques, and sliding window arrays.",
  "Linked Lists": "pointer manipulation, Floyd's cycle detection, and reversing lists.",
  "Stacks": "balanced parenthesization, infix-to-postfix conversion, and monotonic stack operations.",
  "Queues": "BFS graph traversal, circular queue boundaries, and sliding window maximums.",
  "Trees": "BST properties, AVL/Red-Black tree rotations, and pre/in/post-order traversals.",
  "Graphs": "Dijkstra's shortest path, Bellman-Ford cycle detection, and topological sorting.",
  "Hashing": "collision resolution strategies (chaining, linear/quadratic probing), and load factors.",
  "Heaps": "heapify routines (sift-up, sift-down), priority queues, and Heap Sort.",
  "Sorting": "sorting stability, Merge Sort divide-and-conquer, and Quick Sort pivot partitioning.",
  "Dynamic Programming": "identifying overlapping subproblems, memoization vs tabulation, and standard DP (knapsack, LCS)."
};

let questions = [];
let quiz = [];
let answers = [];
let current = 0;
let attempts = readStore();

document.addEventListener("DOMContentLoaded", init);

async function init() {
  bindEvents();
  try {
    const response = await fetch("questions.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Network response was not ok");
    questions = await response.json();
  } catch (err) {
    console.warn("Could not load questions.json (possibly local file system CORS restrictions). Using built-in fallback questions.", err);
    questions = FALLBACK_QUESTIONS;
  }
  
  if (questions && questions.length > 0) {
    fillLists();
    renderSummary();
  } else {
    $("#load-error").classList.remove("hidden");
    $("#setup button").disabled = true;
  }
}

function bindEvents() {
  $("#setup").addEventListener("submit", (event) => {
    event.preventDefault();
    startQuiz();
  });
  $("#reset").addEventListener("click", resetAttempts);
  $("#quiz").addEventListener("click", quizClick);
  $("#result").addEventListener("click", (event) => {
    if (!event.target.closest("[data-new]")) return;
    $("#result").classList.add("hidden");
    $("#summary").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function resetAttempts() {
  if (!confirm("Clear saved quiz attempts from this browser?")) return;
  attempts = [];
  localStorage.removeItem(STORE);
  renderSummary();
  $("#result").classList.add("hidden");
}

function quizClick(event) {
  const answer = event.target.closest("[data-answer]");
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (answer) {
    answers[current] = Number(answer.dataset.answer);
    showQuestion(current);
  }
  if (action === "prev") showQuestion(current - 1);
  if (action === "next") showQuestion(current + 1);
  if (action === "submit") finishQuiz();
}

function fillLists() {
  const topics = questions.map((q) => q.topic);
  $("#topic-list").innerHTML = optionList([...new Set(topics)]);
}

function startQuiz() {
  const topic = $("#topic").value.trim();
  const count = clamp(Number($("#count").value) || 5, 1, 20);
  
  let pool = questions;
  if (topic) {
    pool = questions.filter((q) => 
      match(q.topic, topic) || 
      [q.question, q.explanation].some((v) => match(v, topic))
    );
  }

  if (!pool.length) {
    return alert("No matching questions found. Try a broader topic or check your query.");
  }

  quiz = shuffle(pool).slice(0, Math.min(count, pool.length));
  answers = Array(quiz.length).fill(null);
  current = 0;
  $("#summary").classList.add("hidden");
  $("#result").classList.add("hidden");
  $("#quiz").classList.remove("hidden");
  showQuestion(0);
}

function showQuestion(index) {
  current = clamp(index, 0, quiz.length - 1);
  const q = quiz[current];
  const done = answers.filter((answer) => answer !== null).length;

  $("#quiz").innerHTML = `
    <div class="quiz-card">
      <div class="quiz-top">
        <div class="pill-group">
          ${pill(q.topic, "topic-pill")}
          ${pill(q.difficulty, q.difficulty.toLowerCase())}
        </div>
        <strong>Question ${current + 1} of ${quiz.length}</strong>
      </div>
      ${meter((done / quiz.length) * 100)}
      <p class="question">${esc(q.question)}</p>
      <div class="options">
        ${q.options.map((option, i) => answerButton(option, i)).join("")}
      </div>
      <div class="actions">
        <button class="btn" type="button" data-action="prev" ${current === 0 ? "disabled" : ""}>
          <svg class="icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>Previous</span>
        </button>
        <button class="btn" type="button" data-action="next" ${current === quiz.length - 1 ? "disabled" : ""}>
          <span>Next</span>
          <svg class="icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
        <button class="btn primary submit-btn" type="button" data-action="submit">
          <span>Submit Quiz</span>
          <svg class="icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M20 6L9 17l-5-5"/></svg>
        </button>
      </div>
    </div>`;
}

function finishQuiz() {
  const blank = answers.filter((answer) => answer === null).length;
  if (blank && !confirm(`${blank} questions are unanswered. Submit anyway?`)) return;

  const review = quiz.map((q, i) => ({ ...q, selected: answers[i], isCorrect: answers[i] === q.answer }));
  const correct = review.filter((item) => item.isCorrect).length;
  const percent = Math.round((correct / review.length) * 100);
  const analysis = analyze(review);
  
  const attempt = {
    date: new Date().toISOString(),
    topic: $("#topic").value.trim() || "All Topics",
    correct,
    total: review.length,
    percent,
    topics: analysis.all.map(t => ({ name: t.name, correct: t.correct, total: t.total }))
  };

  attempts = [attempt, ...attempts].slice(0, 12);
  localStorage.setItem(STORE, JSON.stringify(attempts));
  $("#quiz").classList.add("hidden");
  renderResult(review, analysis, correct, percent);
  renderSummary();
}

function renderResult(review, analysis, correct, percent) {
  $("#result").classList.remove("hidden");
  $("#result").innerHTML = `
    <div class="result-top">
      <div>
        <h2>Quiz Completed!</h2>
        <p class="muted">${correct}/${review.length} questions correct. See your detailed feedback below.</p>
      </div>
      <div class="score-container">
        <span class="score ${scoreClass(percent)}">${percent}%</span>
      </div>
    </div>
    
    <div class="section-header-box">
      <h3>Topic Performance &amp; Study Recommendations</h3>
    </div>
    <div class="topic-list">${analysis.all.map(topicRowWithFeedback).join("")}</div>
    
    <div class="section-header-box">
      <h3>Question Review</h3>
    </div>
    <div class="review-list">${review.map(reviewCard).join("")}</div>
    <div class="actions review-actions">
      <button class="btn primary" type="button" data-new>
        <span>Generate Another Quiz</span>
        <svg class="icon" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M23 4v6h-6M1 20v-6h6M21.94 14a9 9 0 0 1-17.77 4.16L1 14M2.06 10A9 9 0 0 1 19.8 5.84L23 10"/></svg>
      </button>
    </div>`;
}

function renderSummary() {
  if (!questions.length) return;
  const latest = attempts[0];
  const average = attempts.length ? Math.round(attempts.reduce((sum, item) => sum + item.percent, 0) / attempts.length) : 0;
  const historicalStats = getHistoricalTopicStats();

  let strongestTopic = "";
  let weakestTopic = "";

  if (historicalStats.length > 0) {
    const weakest = historicalStats[0];
    const strongest = historicalStats[historicalStats.length - 1];

    if (strongest.percent >= 80) {
      strongestTopic = `${strongest.name} (${strongest.percent}%)`;
    }
    if (weakest.percent < 80) {
      weakestTopic = `${weakest.name} (${weakest.percent}%)`;
    }
  }

  $("#summary").classList.remove("hidden");
  $("#summary").innerHTML = `
    <div class="cards">
      ${stat("Quizzes Taken", attempts.length, "Saved attempts")}
      ${stat("Average Score", `${average}%`, attempts.length ? "Across all attempts" : "No attempts yet")}
      ${stat("Strongest Topic", strongestTopic || "", strongestTopic ? "Highest average score" : "Requires >= 80%")}
      ${stat("Weakest Topic", weakestTopic || "", weakestTopic ? "Lowest average score" : "No topics < 80%")}
    </div>
    <section class="panel progress-panel">
      <h2>Overall Topic Proficiency</h2>
      ${historicalStats.length ? `
        <p class="section-desc">Cumulative analysis of your performance across all attempts. Study topics with critical feedback flags.</p>
        <div class="topic-list">${historicalStats.map(topicRowWithFeedback).join("")}</div>
      ` : `
        <p class="empty">Take your first quiz to see your overall topic proficiency chart and study recommendations.</p>
      `}
      
      <div class="section-header-box">
        <h3>Recent Quiz History</h3>
      </div>
      <div class="history">
        ${attempts.length ? attempts.map(historyItem).join("") : `<p class="empty">No quiz history yet. Start a quiz to track your progress!</p>`}
      </div>
    </section>`;
}

function getHistoricalTopicStats() {
  const stats = {};
  attempts.forEach(att => {
    if (att.topics && Array.isArray(att.topics)) {
      att.topics.forEach(t => {
        stats[t.name] ??= { name: t.name, correct: 0, total: 0 };
        stats[t.name].correct += t.correct;
        stats[t.name].total += t.total;
      });
    } else {
      if (att.topic && att.topic !== "All Topics") {
        stats[att.topic] ??= { name: att.topic, correct: 0, total: 0 };
        stats[att.topic].correct += att.correct;
        stats[att.topic].total += att.total;
      }
    }
  });
  return Object.values(stats).map(s => ({
    name: s.name,
    correct: s.correct,
    total: s.total,
    percent: Math.round((s.correct / s.total) * 100)
  })).sort((a, b) => a.percent - b.percent || a.name.localeCompare(b.name));
}

function analyze(items) {
  const rows = {};
  items.forEach((item) => {
    rows[item.topic] ??= { name: item.topic, correct: 0, total: 0 };
    rows[item.topic].total += 1;
    rows[item.topic].correct += item.isCorrect ? 1 : 0;
  });
  const all = Object.values(rows).map((item) => ({ ...item, percent: Math.round((item.correct / item.total) * 100) })).sort((a, b) => a.percent - b.percent || a.name.localeCompare(b.name));
  return { all, weak: all.filter((item) => item.percent < 70), strong: all.filter((item) => item.percent >= 70).sort((a, b) => b.percent - a.percent) };
}

function getFeedbackText(topic, percent) {
  const workArea = TOPIC_FEEDBACK[topic] || "core definitions and implementation exercises.";
  if (percent === 100) {
    return `<span class="feedback-badge expert">Excellent</span> <span class="feedback-desc">Mastery achieved! You are strong in this topic.</span>`;
  } else if (percent >= 70) {
    return `<span class="feedback-badge proficient">Proficient</span> <span class="feedback-desc">You are strong here. To sharpen skills, practice: <strong>${workArea}</strong></span>`;
  } else if (percent >= 40) {
    return `<span class="feedback-badge developing">Developing</span> <span class="feedback-desc">Needs work. Practice: <strong>${workArea}</strong></span>`;
  } else {
    return `<span class="feedback-badge weak">Needs Review</span> <span class="feedback-desc">Critical attention needed! Study: <strong>${workArea}</strong></span>`;
  }
}

const topicRowWithFeedback = (item) => {
  return `
    <div class="topic-row card-row">
      <div class="topic-row-top">
        <strong class="topic-name">${esc(item.name)}</strong>
        <span class="topic-score">${item.correct}/${item.total} correct (${item.percent}%)</span>
      </div>
      ${meter(item.percent)}
      <div class="topic-feedback-box">
        ${getFeedbackText(item.name, item.percent)}
      </div>
    </div>`;
};

function reviewCard(item, index) {
  const selected = item.selected === null ? "Not answered" : item.options[item.selected];
  return `
    <article class="review ${item.isCorrect ? "correct" : "wrong"}">
      <div class="row">
        <strong>${index + 1}. ${esc(item.question)}</strong>
        <span class="pill status-pill">${item.isCorrect ? "Correct" : "Incorrect"}</span>
      </div>
      <div class="review-details">
        <p><strong>Your Answer:</strong> <span class="selected-ans">${esc(selected)}</span></p>
        ${!item.isCorrect ? `<p><strong>Correct Answer:</strong> <span class="correct-ans">${esc(item.options[item.answer])}</span></p>` : ""}
        <p class="explanation-box"><strong>Explanation:</strong> ${esc(item.explanation)}</p>
      </div>
    </article>`;
}

function historyItem(item) {
  const displayTopic = item.topic || "All Topics";
  return `
    <div class="history-item row">
      <div>
        <strong class="history-topic">${esc(displayTopic)}</strong>
        <div class="muted">${new Date(item.date).toLocaleString()} | ${item.correct}/${item.total} correct</div>
      </div>
      <span class="score ${scoreClass(item.percent)}">${item.percent}%</span>
    </div>`;
}

const answerButton = (text, i) => `
  <button class="option ${answers[current] === i ? "selected" : ""}" type="button" data-answer="${i}">
    <span class="letter">${String.fromCharCode(65 + i)}</span>
    <span class="option-text">${esc(text)}</span>
  </button>`;

const stat = (label, value, hint) => `
  <div class="stat">
    <small>${esc(label)}</small>
    <strong>${esc(value)}</strong>
    <p class="muted">${esc(hint)}</p>
  </div>`;

const chips = (items, empty) => items.length ? `<div class="chip-list">${items.map((item) => pill(item)).join("")}</div>` : `<p class="empty">${esc(empty)}</p>`;
const meter = (value) => `<div class="progress" aria-hidden="true"><span style="width:${value}%"></span></div>`;
const pill = (text, extra = "") => `<span class="pill ${extra}">${esc(text)}</span>`;
const optionList = (items) => items.sort().map((item) => `<option value="${esc(item)}"></option>`).join("");
const match = (value, query) => !clean(query) || clean(value).includes(clean(query));
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Uniform, unbiased Fisher-Yates shuffle algorithm (Fixes the non-uniform shuffle bug)
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const scoreClass = (score) => score >= 75 ? "good" : score >= 50 ? "warn" : "low";

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || [];
  } catch {
    return [];
  }
}
