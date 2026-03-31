import { TheoryTopic } from '../types/theory';

export const theoryTopics: TheoryTopic[] = [
  {
    "id": "variables",
    "title": "Variables and data types",
    "level": "Beginner",
    "topicGroup": "Programming Basics",
    "content": "Variables are named areas of memory that store data. In Python, variables are created automatically when you assign a value to them.\n\n### Basic data types:\n- **int**: Integers (e.g. `5`, `-10`, `0`)\n- **float**: Floating point numbers (`3.14`, `-0.5`)\n- **str**: Strings (`\"Hello\"`, `'Python'`)\n- **bool**: Boolean type (`True`, `False`)",
    "keyIdeas": [
      "A variable is a container for data",
      "Dynamic Typing in Python",
      "Variable names should be clear"
    ],
    "examples": [
      {
        "title": "Exchange of values",
        "description": "How to swap the values ​​of two variables?",
        "solution": "In Python this can be done in one line.",
        "code": "a, b = b, a",
        "explanation": "Python creates a tuple from the right side and unpacks it into the left side."
      }
    ],
    "code": "x = 10\ny = 20\nprint(x + y) # Выведет 30",
    "pseudocode": "VARIABLE x = 10\nVARIABLE y = 20\nOUTPUT x + y",
    "complexity": "O(1) for assignment and read operations",
    "quiz": [
      {
        "id": "q1",
        "question": "What data type is used to store integers in Python?",
        "options": [
          "float",
          "int",
          "str",
          "bool"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t1",
        "title": "Adding two numbers",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "binary-search",
    "title": "Binary Search",
    "level": "Intermediate",
    "topicGroup": "Search algorithms",
    "content": "Binary search is an efficient algorithm for finding an element in a **sorted** array. It works on the “divide and conquer” principle, reducing the search area by half at each step.\n\n### How it works:\n1. Find the middle of the current range.\n2. If the desired value is equal to the average, the search is completed.\n3. If what you are looking for is less than average, we continue the search in the left half.\n4. If what you are looking for is greater than average, we continue the search in the right half.",
    "keyIdeas": [
      "The array MUST be sorted",
      "Complexity is logarithmic",
      "Two pointers are used: left and right"
    ],
    "examples": [
      {
        "title": "Finding a number in an array",
        "description": "Find the index of the number 7 in the array [1, 3, 5, 7, 9, 11].",
        "solution": "We use binary search.",
        "code": "arr = [1, 3, 5, 7, 9, 11]\ntarget = 7\n# ... алгоритм ...",
        "explanation": "First we check 5 (index 2), 7 > 5, go to the right. Check 9 (index 4), 7 < 9, go left. We find 7."
      }
    ],
    "code": "def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1",
    "pseudocode": "FUNCTION binary_search(array, target):\n  left = 0, right = length(array) - 1\n  BYE left <= right:\n    middle = (left + right) // 2\n    IF array[middle] == target: RETURN middle\n    ELSE IF array[middle] < target: left = middle + 1\n    ELSE: right = middle - 1\n  RETURN -1",
    "complexity": "O(log N)",
    "quiz": [
      {
        "id": "q2",
        "question": "What is the prerequisite for binary search to work?",
        "options": [
          "The array must be large",
          "The array must be sorted",
          "Elements must be whole",
          "The array must not contain duplicates"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t2",
        "title": "Classic binary search",
        "difficulty": "Medium"
      },
      {
        "id": "t3",
        "title": "Root of a number",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "dfs",
    "title": "Depth First Search (DFS)",
    "level": "Advanced",
    "topicGroup": "Graphs",
    "content": "DFS (Depth-First Search) is one of the main graph traversal algorithms. The algorithm goes “deep” into the graph as far as possible, and then returns back.\n\n### Application:\n- Checking graph connectivity\n- Search for cycles\n- Topological sorting\n- Solving mazes",
    "keyIdeas": [
      "Uses a stack (explicitly or via recursion)",
      "Visits all vertices reachable from the initial",
      "Marks visited vertices so you don't get stuck in loops"
    ],
    "examples": [
      {
        "title": "Graph connectivity",
        "description": "Determine whether it is possible to get from vertex A to vertex B.",
        "solution": "Start DFS from A and check if B has been visited.",
        "code": "visited = set()\ndef dfs(v):\n    visited.add(v)\n    for neighbor in adj[v]:\n        if neighbor not in visited:\n            dfs(neighbor)",
        "explanation": "A recursive traversal will visit all reachable vertices."
      }
    ],
    "code": "def dfs(graph, start, visited=None):\n    if visited is None:\n        visited = set()\n    visited.add(start)\n    print(start)\n    for next_node in graph[start] - visited:\n        dfs(graph, next_node, visited)\n    return visited",
    "pseudocode": "FUNCTION DFS(vertex, visited):\n  ADD top to visited\n  FOR each neighbor IN the graph[vertex]:\n    IF the neighbor is NOT visited:\n      DFS(neighbor, visited)",
    "complexity": "O(V + E), where V are vertices, E are edges",
    "quiz": [
      {
        "id": "q3",
        "question": "What data structure does DFS use?",
        "options": [
          "Queue",
          "Steak",
          "Tree",
          "A hash table"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t4",
        "title": "Number of connected components",
        "difficulty": "Hard"
      },
      {
        "id": "t5",
        "title": "Finding a cycle in a directed graph",
        "difficulty": "Hard"
      }
    ]
  },
  {
    "id": "bubble-sort",
    "title": "Bubble sort",
    "level": "Beginner",
    "topicGroup": "Sorting",
    "content": "Bubble sort is one of the simplest sorting algorithms. It iterates through the list, compares adjacent elements, and swaps them if they are in the wrong order.\n\n### Features:\n- On each pass, the largest element \"floats\" to the end of the array.\n- The algorithm is easy to implement, but ineffective for large data.",
    "keyIdeas": [
      "Comparison of neighboring elements",
      "Exchange of values ​​(swap)",
      "Optimization: stop if there were no exchanges"
    ],
    "examples": [
      {
        "title": "Sort [5, 1, 4, 2]",
        "description": "Sort the array in ascending order.",
        "solution": "We go through the array, changing 5 and 1, then 5 and 4, then 5 and 2.",
        "code": "arr = [5, 1, 4, 2]\n# Первый проход: [1, 4, 2, 5]",
        "explanation": "After the first pass, 5 was in its place."
      }
    ],
    "code": "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n    return arr",
    "pseudocode": "FOR i FROM 0 TO n-1:\n  swapped = FALSE\n  FOR j FROM 0 TO n-i-2:\n    IF array[j] > array[j+1]:\n      EXCHANGE array[j], array[j+1]\n      swapped = TRUE\n  IF NOT swapped: EXIT LOOP",
    "complexity": "O(N^2)",
    "quiz": [
      {
        "id": "q4",
        "question": "What is the worst case complexity of bubble sort?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N^2)",
          "O(1)"
        ],
        "answer": 2
      }
    ],
    "tasks": [
      {
        "id": "t6",
        "title": "Bubble sort",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "stack",
    "title": "Stack",
    "level": "Beginner",
    "topicGroup": "Data structures",
    "content": "A stack is a linear data structure that follows the **LIFO** (Last In, First Out) principle.\n\n### Basic Operations:\n- **push**: Add an element to the top.\n- **pop**: Remove an element from the top.\n- **peek/top**: View the top element without removing it.\n- **isEmpty**: Check if the stack is empty.",
    "keyIdeas": [
      "LIFO principle",
      "Access only the top element",
      "Used in recursion and parenthesis parsing"
    ],
    "examples": [
      {
        "title": "Correct bracket sequence",
        "description": "Check whether the parentheses in the line \"(()())\" are placed correctly.",
        "solution": "We put the opening bracket on the stack, and with the closing one, we take it out of the stack.",
        "code": "stack = []\nfor char in s:\n    if char == \"(\": stack.append(char)\n    else: stack.pop()",
        "explanation": "If at the end the stack is empty and there were no errors, the sequence is correct."
      }
    ],
    "code": "class Stack:\n    def __init__(self):\n        self.items = []\n    def push(self, item):\n        self.items.append(item)\n    def pop(self):\n        return self.items.pop()\n    def peek(self):\n        return self.items[-1]\n    def is_empty(self):\n        return len(self.items) == 0",
    "pseudocode": "CLASS Stack:\n  METHOD push(x): ADD x TO THE END of the list\n  pop() METHOD: REMOVE AND RETURN LAST element\n  peek() METHOD: RETURN LAST element",
    "complexity": "O(1) for all basic operations",
    "quiz": [
      {
        "id": "q5",
        "question": "What does the abbreviation LIFO stand for?",
        "options": [
          "Long In Fast Out",
          "Last In First Out",
          "List In File Out",
          "Level In Field Out"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t7",
        "title": "Correct bracket sequence",
        "difficulty": "Easy"
      },
      {
        "id": "t8",
        "title": "Postfix notation",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "dynamic-programming-intro",
    "title": "Introduction to Dynamic Programming",
    "level": "Intermediate",
    "topicGroup": "Dynamic programming",
    "content": "Dynamic programming (DP) is a method for solving complex problems by breaking them down into simpler subproblems. The results of the subtasks are saved so that they are not recalculated.\n\n### Two approaches:\n1. **Top-Down**: Recursion with memoization.\n2. **Bottom-Up**: Iterative filling of the table.",
    "keyIdeas": [
      "Optimal substructure",
      "Overlapping Subtasks",
      "Memoization (caching)"
    ],
    "examples": [
      {
        "title": "Fibonacci numbers",
        "description": "Find the nth Fibonacci number.",
        "solution": "F(n) = F(n-1) + F(n-2). We store the values ​​in an array.",
        "code": "dp = [0] * (n + 1)\ndp[1] = 1\nfor i in range(2, n + 1):\n    dp[i] = dp[i-1] + dp[i-2]",
        "explanation": "We calculate each number only once."
      }
    ],
    "code": "def fib(n):\n    if n <= 1: return n\n    dp = [0] * (n + 1)\n    dp[1] = 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]",
    "pseudocode": "Fibonacci FUNCTION(n):\n  dp = ARRAY OF SIZE n+1\n  dp[0] = 0, dp[1] = 1\n  FOR i FROM 2 TO n:\n    dp[i] = dp[i-1] + dp[i-2]\n  RETURN dp[n]",
    "complexity": "O(N) in time and memory",
    "quiz": [
      {
        "id": "q6",
        "question": "What is the main idea of ​​dynamic programming?",
        "options": [
          "Random search",
          "Saving the results of subtasks",
          "Using only loops",
          "Sorting data"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t9",
        "title": "Grasshopper",
        "difficulty": "Easy"
      },
      {
        "id": "t10",
        "title": "Shell",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "gcd",
    "title": "Greatest Common Divisor (GCD)",
    "level": "Beginner",
    "topicGroup": "Number theory",
    "content": "The gcd of two numbers is the largest number that can divide both numbers without leaving a remainder. The most effective way to find GCD is the Euclidean algorithm.\n\n###Euclidean algorithm:\nTo find gcd(a, b) while b is not 0, we replace a by b and b by the remainder of a divided by b.",
    "keyIdeas": [
      "NODE(a, b) = NODE(b, a % b)",
      "Base case: GCD(a, 0) = a",
      "Used to reduce fractions"
    ],
    "examples": [
      {
        "title": "GCD(48, 18)",
        "description": "Find the gcd of numbers 48 and 18.",
        "solution": "48% 18 = 12; 18% 12 = 6; 12% 6 = 0. Answer: 6.",
        "code": "import math\nprint(math.gcd(48, 18))",
        "explanation": "The Euclidean algorithm quickly finds the divisor."
      }
    ],
    "code": "def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a",
    "pseudocode": "FUNCTION GOD(a, b):\n  BYE b != 0:\n    a = a % b\n    EXCHANGE a, b\n  RETURN a",
    "complexity": "O(log(min(a, b)))",
    "quiz": [
      {
        "id": "q7",
        "question": "What is GCD(15, 10)?",
        "options": [
          "1",
          "2",
          "5",
          "10"
        ],
        "answer": 2
      }
    ],
    "tasks": [
      {
        "id": "t11",
        "title": "Greatest common divisor",
        "difficulty": "Easy"
      },
      {
        "id": "t12",
        "title": "NOC and GCD",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "selection-sort",
    "title": "Selection Sort",
    "level": "Beginner",
    "topicGroup": "Sorting",
    "content": "Selection sort selects the minimum (or maximum) element from the unsorted part of the array at each pass and places it at the end of the sorted part.\n\n### Features:\n- Simple implementation, few exchanges (O(N) exchanges).\n- Unstable and slow for large arrays.\n- Works in O(N²) comparisons, but the number of permutations is O(N).\n\n### Application:\n- Educational purposes.\n- When saving memory is important (does not require additional memory).",
    "keyIdeas": [
      "Choosing a minimum at each step",
      "Performance O(N²)",
      "Suitable for small arrays and educational purposes"
    ],
    "examples": [
      {
        "title": "Sort [64, 25, 12, 22, 11]",
        "description": "Find the minimum and put it at the beginning, repeat.",
        "solution": "The minimum element 11 changes from 64 → [11, 25, 12, 22, 64]. Then the minimum among the remaining 12 changes from 25 → [11, 12, 25, 22, 64]. Then 22 changes from 25 → [11, 12, 22, 25, 64]. The array is sorted.",
        "code": "def selection_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        min_idx = i\n        for j in range(i+1, n):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr",
        "explanation": "The algorithm sequentially finds the minimum element in the unsorted part and places it at the end of the sorted part."
      }
    ],
    "code": "def selection_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        min_idx = i\n        for j in range(i+1, n):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr",
    "pseudocode": "FOR i FROM 0 TO n-1:\n  min = i\n  FOR j FROM i+1 TO n-1:\n    IF a[j] < a[min]: min = j\n  EXCHANGE a[i], a[min]",
    "complexity": "O(N²) in time, O(1) in memory",
    "quiz": [
      {
        "id": "q_select_1",
        "question": "How many exchanges does selection sort make in the worst case?",
        "options": [
          "O(1)",
          "O(N)",
          "O(N²)",
          "O(log N)"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_select_1",
        "title": "Implement selection sort",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "insertion-sort",
    "title": "Insertion Sort",
    "level": "Beginner",
    "topicGroup": "Sorting",
    "content": "Insertion sort builds a sorted sequence one element at a time: each subsequent element is inserted into the desired position among those already sorted.\n\n### Features:\n- Good for almost sorted arrays (almost O(N)).\n- Stable algorithm.\n- Used in hybrid sorts (for example, in Timsort).\n\n### Application:\n- Sorting small arrays.\n- Online algorithms (when data arrives gradually).",
    "keyIdeas": [
      "Inserting elements into a sorted part",
      "Good for small or nearly sorted data",
      "Stability is maintained"
    ],
    "examples": [
      {
        "title": "Sort [4, 3, 2, 10, 12, 1, 5, 6]",
        "description": "We iteratively insert the elements into place.",
        "solution": "We start with the second element: insert 3 before 4 → [3,4,2,10,12,1,5,6]; then insert 2 before 3 → [2,3,4,10,12,1,5,6]; 10 remain; 12 remain; 1 is inserted at the beginning → [1,2,3,4,10,12,5,6]; 5 is inserted after 4 → [1,2,3,4,5,10,12,6]; 6 is inserted after 5 → [1,2,3,4,5,6,10,12].",
        "code": "def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j+1] = arr[j]\n            j -= 1\n        arr[j+1] = key\n    return arr",
        "explanation": "Each new element is \"pushed\" to the left until it takes its correct place among the sorted ones."
      }
    ],
    "code": "def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j+1] = arr[j]\n            j -= 1\n        arr[j+1] = key\n    return arr",
    "pseudocode": "FOR i FROM 1 TO n-1:\n  key = a[i]\n  j = i-1\n  WHILE j >=0 AND a[j] > key:\n    a[j+1] = a[j]\n    j=j-1\n  a[j+1] = key",
    "complexity": "O(N²) worst, O(N) best (almost sorted)",
    "quiz": [
      {
        "id": "q_insert_1",
        "question": "What is the time complexity of insertion sort in the best case?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N²)",
          "O(1)"
        ],
        "answer": 0
      }
    ],
    "tasks": [
      {
        "id": "t_insert_1",
        "title": "Implement insertion sort",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "counting-sort",
    "title": "Counting Sort",
    "level": "Intermediate",
    "topicGroup": "Sorting",
    "content": "Counting sort is a non-comparative algorithm that is effective when the values ​​of the elements lie in a small range (for example, 0..K). Counts the number of occurrences of each value and then restores the sorted array.\n\n### Features:\n- Runs in O(N + K), where K is the size of the range of values.\n- Requires additional memory O(K).\n- A stable version is possible with careful implementation.\n\n### Application:\n- Sorting integers within a limited range (grades, age).\n- As a subroutine in radix sorting (Radix Sort).",
    "keyIdeas": [
      "Does not require comparison of elements",
      "Suitable for integer keys in a limited range",
      "Difficulty depends on K range"
    ],
    "examples": [
      {
        "title": "Sorting ratings 0..100",
        "description": "We use a frequency array of length 101.",
        "solution": "Create an array count[0..100], go through the original array, increasing count[score]. Then we go through count and write down the estimate as many times as it appears.",
        "code": "def counting_sort(arr, max_val):\n    count = [0] * (max_val + 1)\n    for x in arr:\n        count[x] += 1\n    sorted_arr = []\n    for val in range(max_val + 1):\n        sorted_arr.extend([val] * count[val])\n    return sorted_arr",
        "explanation": "First counting, then restoration. For stability, you need to accumulate amounts and fill them in from the end."
      }
    ],
    "code": "def counting_sort(arr, k):\n    count = [0] * (k+1)\n    for x in arr:\n        count[x] += 1\n    i = 0\n    for val in range(k+1):\n        for _ in range(count[val]):\n            arr[i] = val\n            i += 1\n    return arr",
    "pseudocode": "# For range [0..k]\ncount = ARRAY OF SIZE k+1, FILLED WITH 0\nFOR EACH x FROM arr:\n  count[x] += 1\nidx = 0\nFOR val FROM 0 TO k:\n  WHILE count[val] > 0:\n    arr[idx] = val\n    idx += 1\n    count[val] -= 1",
    "complexity": "O(N + K) in time, O(K) in memory",
    "quiz": [
      {
        "id": "q_count_1",
        "question": "When is counting sort most effective?",
        "options": [
          "For any data",
          "When the range of values ​​is small compared to the number of elements",
          "When elements are strings",
          "When the array is already sorted"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_count_1",
        "title": "Implement counting sort",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "quick-sort",
    "title": "Quick Sort",
    "level": "Advanced",
    "topicGroup": "Sorting",
    "content": "Quicksort is an efficient sorting algorithm based on divide and conquer. The pivot element (pivot) is selected, the array is divided into parts smaller and larger than pivot, then the parts are recursively sorted.\n\n### Features:\n- The choice of support element affects the difficulty.\n- On average O(N log N), at worst O(N²) (if you choose a bad pivot).\n- In-place versions save memory.\n\n### Application:\n- Standard sorting in many libraries (with improvements).\n- Very fast in practice due to good cache locality.",
    "keyIdeas": [
      "The choice of support element affects the complexity",
      "Average O(N log N), worst O(N²)",
      "In-place versions save memory"
    ],
    "examples": [
      {
        "title": "Sort an array using quicksort",
        "description": "Choosing the median as the pivot improves stability.",
        "solution": "We divide the array relative to the pivot (for example, the last element), then recursively sort the left and right parts.",
        "code": "def quicksort(arr):\n    if len(arr) <= 1: return arr\n    pivot = arr[-1]\n    left = [x for x in arr[:-1] if x <= pivot]\n    right = [x for x in arr[:-1] if x > pivot]\n    return quicksort(left) + [pivot] + quicksort(right)",
        "explanation": "This is a simple version that uses additional memory. For efficiency, implement in-place Hoare division."
      }
    ],
    "code": "def quick_sort(arr):\n    if len(arr) <= 1: return arr\n    pivot = arr[len(arr)//2]\n    left = [x for x in arr if x < pivot]\n    mid = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + mid + quick_sort(right)",
    "pseudocode": "FUNCTION quick_sort(array):\n  IF length(array) <= 1: RETURN array\n  pivot = array[length//2]\n  left = [x FOR x FROM array IF x < pivot]\n  mid = [x FOR x FROM array IF x == pivot]\n  right = [x FOR x FROM array IF x > pivot]\n  RETURN quick_sort(left) + mid + quick_sort(right)",
    "complexity": "Average O(N log N), worst case O(N²), memory O(log N) on average for recursion",
    "quiz": [
      {
        "id": "q_quick_1",
        "question": "What is the average time complexity of quicksort?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N²)",
          "O(log N)"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_quick_1",
        "title": "Implement quick sort",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "set-topic",
    "title": "Set",
    "level": "Beginner",
    "topicGroup": "Data structures",
    "content": "A set is a structure for storing unique elements, usually implemented through hash tables. Provides fast search, insertion and deletion in O(1) on average.\n\n### Basic Operations:\n- **add** — adding an element.\n- **remove** — removing an element.\n- **contains** — check availability.\n\n### Application:\n- Removing duplicates from the collection.\n- Quick access check.\n- Mathematical operations on sets (union, intersection).",
    "keyIdeas": [
      "Uniqueness of elements",
      "Operations: add, remove, contains",
      "Good for removing duplicates and quick membership checks"
    ],
    "examples": [
      {
        "title": "Removing duplicates from an array",
        "description": "Use set for filtering.",
        "solution": "Convert the list to a set, then back to a list.",
        "code": "arr = [1, 2, 2, 3, 4, 4, 5]\nunique = list(set(arr))  # [1, 2, 3, 4, 5]",
        "explanation": "The set automatically stores only unique values."
      }
    ],
    "code": "s = set()\ns.add(5)\nif x in s: print('есть')",
    "pseudocode": "# Create an empty set\nLOTS of s\n# Adding\ns.ADD(item)\n# Check\nIF element B s: ...",
    "complexity": "O(1) amortized for main operations",
    "quiz": [
      {
        "id": "q_set_1",
        "question": "What property does a set guarantee?",
        "options": [
          "Order of elements",
          "Uniqueness of elements",
          "Quick access by index",
          "Ability to store duplicates"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_set_1",
        "title": "Use set to remove duplicates",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "queue",
    "title": "Queue",
    "level": "Beginner",
    "topicGroup": "Data structures",
    "content": "A queue is a linear data structure based on the **FIFO** (First In First Out) principle. Elements are added to the end and removed from the head.\n\n### Basic Operations:\n- **enqueue** (push) — add to the end.\n- **dequeue** (pop) — remove from the beginning.\n- **front** — view the first element.\n- **isEmpty** — check for emptiness.\n\n### Application:\n- Task queues (for example, printing documents).\n- Breadth First Search (BFS) in graphs.\n- Buffering of streaming data.",
    "keyIdeas": [
      "FIFO principle",
      "Operations: enqueue, dequeue, front",
      "Used in BFS, task queues"
    ],
    "examples": [
      {
        "title": "BFS uses a queue",
        "description": "Sequential traversal through levels.",
        "solution": "We place the starting vertex in the queue. While the queue is not empty, we extract the vertex, process and add all unvisited neighbors.",
        "code": "from collections import deque\nqueue = deque([start])\nwhile queue:\n    v = queue.popleft()\n    for neighbor in graph[v]:\n        if not visited[neighbor]:\n            visited[neighbor] = True\n            queue.append(neighbor)",
        "explanation": "The queue ensures that vertices are processed in the order they are discovered (by level)."
      }
    ],
    "code": "from collections import deque\nq = deque()\nq.append(1)\nq.popleft()",
    "pseudocode": "# Use a doubly linked list or a ring buffer\nQUEUE q\nq.ADD(item)\n element = q.EXTRACT()",
    "complexity": "O(1) for enqueue/dequeue when using deque",
    "quiz": [
      {
        "id": "q_queue_1",
        "question": "What is the principle behind the queue?",
        "options": [
          "LIFO",
          "FIFO",
          "USE",
          "FILO"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_queue_1",
        "title": "Implement a queue using deque",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "deque",
    "title": "Дек (Deque — Double-Ended Queue)",
    "level": "Intermediate",
    "topicGroup": "Data structures",
    "content": "Dec is a structure that supports add and remove operations from both ends in O(1). Convenient for sliding window type tasks.\n\n### Basic Operations:\n- **append** / **appendleft** — add to the right/left.\n- **pop** / **popleft** — delete from right/left.\n\n### Application:\n- Monotonous queues (search for maximum/minimum in a sliding window).\n- Implementation of stacks and queues simultaneously.\n- Tasks requiring two-way access.",
    "keyIdeas": [
      "Supports push/pop on both sides",
      "Used for monotonic queues (maximum/minimum in a window)",
      "Very useful in optimization problems"
    ],
    "examples": [
      {
        "title": "Maximum in sliding window",
        "description": "We use decks to support candidates to the maximum.",
        "solution": "We store element indices in the deck in descending order of values. When moving the window, we delete the exited index and add a new one, maintaining order.",
        "code": "from collections import deque\ndef max_sliding_window(nums, k):\n    dq = deque()\n    result = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] < x:\n            dq.pop()\n        dq.append(i)\n        if dq[0] == i - k:\n            dq.popleft()\n        if i >= k - 1:\n            result.append(nums[dq[0]])\n    return result",
        "explanation": "The deck always contains the indexes of window elements in descending order of their values."
      }
    ],
    "code": "from collections import deque\nq = deque()\nq.appendleft(1)\nq.pop()",
    "pseudocode": "# Use a doubly linked list\nDEC d\nd.ADD_RIGHT(item)\nd.DELETE_LEFT()",
    "complexity": "O(1) for operations from ends",
    "quiz": [
      {
        "id": "q_deque_1",
        "question": "What does the name \"dec\" mean?",
        "options": [
          "Double-ended queue",
          "Dequeuing element",
          "Data queue",
          "Deletion queue"
        ],
        "answer": 0
      }
    ],
    "tasks": [
      {
        "id": "t_deque_1",
        "title": "Solve the problem at most in the window",
        "difficulty": "Hard"
      }
    ]
  },
  {
    "id": "one-d-dp",
    "title": "One-dimensional dynamics (1D DP)",
    "level": "Intermediate",
    "topicGroup": "Dynamic programming",
    "content": "One-dimensional dynamics - cases when the state of the problem is described by a single index (for example, length, sum, position). Often implemented via a one-dimensional dp array.\n\n### Examples of tasks:\n- Fibonacci numbers.\n- Number of ways to climb the stairs (can be 1 or 2 steps).\n- Grasshopper problem (cost of jumping).\n\n### Optimization techniques:\n- Using only the last few values (rolling array) to save memory.",
    "keyIdeas": [
      "dp[i] — response for prefix/position i",
      "Transitions depend on a small number of previous states",
      "Memory optimization possible (rolling array)"
    ],
    "examples": [
      {
        "title": "Fibonacci numbers as 1D DP",
        "description": "dp[i] = dp[i-1] + dp[i-2]",
        "solution": "We fill the dp array from 0 to n, using the base values ​​dp[0]=0, dp[1]=1.",
        "code": "def fib(n):\n    dp = [0] * (n+1)\n    dp[1] = 1\n    for i in range(2, n+1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]",
        "explanation": "Each number is calculated once, complexity O(n)."
      }
    ],
    "code": "dp = [0]*(n+1)\ndp[0]=1\nfor i in range(1,n+1):\n    dp[i] = dp[i-1] + ...",
    "pseudocode": "# Example: number of ways to climb to the i-th step (step 1 or 2)\ndp[0] = 1\ndp[1] = 1\nFOR i FROM 2 TO n:\n  dp[i] = dp[i-1] + dp[i-2]",
    "complexity": "O(N * transitions)",
    "quiz": [
      {
        "id": "q_1ddp_1",
        "question": "Which method saves memory in one-dimensional dynamics if the transition depends only on k previous states?",
        "options": [
          "Memoization",
          "Recursion",
          "Rolling array",
          "Binary Search"
        ],
        "answer": 2
      }
    ],
    "tasks": [
      {
        "id": "t_1ddp_1",
        "title": "Various tasks on 1D DP",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "subsequence-search",
    "title": "Subsequence Search (LIS, counting)",
    "level": "Intermediate",
    "topicGroup": "Sequences",
    "content": "A subsequence is a sequence obtained by removing some (possibly zero) elements without changing the order.\n\n### Main tasks:\n- **Largest increasing subsequence (LIS)** — find the length (and itself) of the maximum strictly increasing subsequence.\n- Checking whether one string is a subsequence of another (two pointers).\n\n### Methods for solving LIS:\n- O(N²) DP: dp[i] = 1 + max(dp[j] for j < i and a[j] < a[i]).\n- O(N log N) with binary search: maintain an array of \"tails\" of the minimum possible last elements for each length.",
    "keyIdeas": [
      "LIS: O(N²) DP or O(N log N) with compression method and binary search",
      "DP[i] — length of LIS ending in i",
      "Subsequence checking - two-pointer method"
    ],
    "examples": [
      {
        "title": "LIS for [3,10,2,1,20]",
        "description": "Answer: 3 (3,10,20)",
        "solution": "Method with binary search: build an array of tails. For 3 → tails=[3]; 10 → tails=[3,10]; 2 replaces 3 → tails=[2,10]; 1 replaces 2 → tails=[1,10]; 20 → tails=[1,10,20]. Length 3.",
        "code": "import bisect\ntails = []\nfor x in arr:\n    i = bisect.bisect_left(tails, x)\n    if i == len(tails):\n        tails.append(x)\n    else:\n        tails[i] = x\n# длина LIS = len(tails)",
        "explanation": "tails[i] stores the smallest possible last element for an increasing subsequence of length i+1."
      }
    ],
    "code": "# O(N log N) для LIS\nimport bisect\nseq = []\nfor x in arr:\n    i = bisect.bisect_left(seq, x)\n    if i == len(seq): seq.append(x)\n    else: seq[i] = x\n# len(seq) — длина LIS",
    "pseudocode": "tails = []\nFOR EACH x FROM arr:\n  i = binary_search(tails, x) # first index where tails[i] >= x\n  IF i == length(tails):\n    tails.ADD(x)\n  ELSE:\n    tails[i] = x\nRETURN length(tails)",
    "complexity": "O(N log N) for efficient LIS solution",
    "quiz": [
      {
        "id": "q_lis_1",
        "question": "What is the time complexity of the optimal algorithm for finding the length of the longest increasing subsequence?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N²)",
          "O(2^N)"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_lis_1",
        "title": "Find LIS",
        "difficulty": "Hard"
      }
    ]
  },
  {
    "id": "two-d-dp",
    "title": "Двумерная динамика (2D DP)",
    "level": "Intermediate",
    "topicGroup": "Динамическое программирование",
    "content": "\nДвумерная динамика используется, когда состояние зависит от двух параметров — часто это индексы по двум строкам/массивам.\n\n### Классические примеры:\n- **Редакционное расстояние (Левенштейн)** — dp[i][j] = минимальное число операций для превращения префикса первой строки в префикс второй.\n- **Наибольшая общая подпоследовательность (LCS)** — dp[i][j] = длина LCS для первых i символов первой строки и первых j символов второй.\n- **Задача о черепашке** (сбор монет на поле).\n\n### Переходы обычно:\n- от (i-1, j), (i, j-1), (i-1, j-1).\n    ",
    "keyIdeas": [
      "dp[i][j] — ответ для первых i и j элементов",
      "Переходы обычно от соседних ячеек (i-1,j), (i,j-1), (i-1,j-1)",
      "Часто O(N*M) по времени и памяти"
    ],
    "examples": [
      {
        "title": "Edit distance",
        "description": "dp переходы: вставка/удаление/замена.",
        "solution": "Инициализируем dp[0][j] = j, dp[i][0] = i. Если символы равны, dp[i][j] = dp[i-1][j-1], иначе 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).",
        "code": "def edit_distance(s1, s2):\n    n, m = len(s1), len(s2)\n    dp = [[0]*(m+1) for _ in range(n+1)]\n    for i in range(n+1): dp[i][0] = i\n    for j in range(m+1): dp[0][j] = j\n    for i in range(1, n+1):\n        for j in range(1, m+1):\n            if s1[i-1] == s2[j-1]:\n                dp[i][j] = dp[i-1][j-1]\n            else:\n                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\n    return dp[n][m]",
        "explanation": "Заполняем таблицу по строкам. Ответ в правом нижнем углу."
      }
    ],
    "code": "# пример: шаблон для LCS (Longest Common Subsequence)\nfor i in range(1,n+1):\n    for j in range(1,m+1):\n        if s[i-1] == t[j-1]:\n            dp[i][j] = dp[i-1][j-1] + 1\n        else:\n            dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
    "pseudocode": "# LCS\nДЛЯ i ОТ 1 ДО n:\n  ДЛЯ j ОТ 1 ДО m:\n    ЕСЛИ s[i-1] == t[j-1]:\n      dp[i][j] = dp[i-1][j-1] + 1\n    ИНАЧЕ:\n      dp[i][j] = МАКС(dp[i-1][j], dp[i][j-1])",
    "complexity": "O(N*M)",
    "quiz": [
      {
        "id": "q_2ddp_1",
        "question": "Какую задачу решает алгоритм Левенштейна?",
        "options": [
          "Поиск подстроки",
          "Редакционное расстояние между строками",
          "Сортировка строк",
          "Хеширование строк"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_2ddp_1",
        "title": "LCS и Edit Distance",
        "difficulty": "Hard"
      }
    ]
  },
  {
    "id": "knapsack",
    "title": "Задача о рюкзаке (Knapsack)",
    "level": "Intermediate",
    "topicGroup": "Динамическое программирование",
    "content": "\nКлассическая 0/1 задача о рюкзаке: есть N предметов с весами и ценностями; нужно выбрать подмножество, чтобы суммарный вес не превышал W и суммарная ценность была максимальной.\n\n### Варианты:\n- **0/1 рюкзак** — предмет либо берётся целиком, либо нет.\n- **Неограниченный рюкзак** — предметы можно брать сколько угодно.\n- **Дробный рюкзак** — решается жадно (предметы можно делить).\n\n### Решение 0/1 рюкзака:\n- dp[i][w] — макс. ценность при использовании первых i предметов и вместимости w.\n- Переход: dp[i][w] = max(dp[i-1][w], dp[i-1][w - weight[i]] + value[i]) (если w >= weight[i]).\n- Оптимизация памяти: используем одномерный массив dp[w], проходя по w справа налево.\n    ",
    "keyIdeas": [
      "dp[i][w] — максимум ценности, используя первые i предметов и вместимость w",
      "Можно оптимизировать память до 1D (вес — с проходом вправо/влево в зависимости от формулы)",
      "Существует также дробный рюкзак (решается жадно)"
    ],
    "examples": [
      {
        "title": "0/1 knapsack",
        "description": "DP по весу: O(NW)",
        "solution": "Пусть предметы: (вес, ценность) = [(2,3), (3,4), (4,5), (5,6)], W=5. Заполняем таблицу. Ответ: макс. ценность = 7 (предметы 2+3 или 2+3? На самом деле (2,3)+(3,4)=7).",
        "code": "def knapsack(weights, values, W):\n    n = len(weights)\n    dp = [0]*(W+1)\n    for i in range(n):\n        for w in range(W, weights[i]-1, -1):\n            dp[w] = max(dp[w], dp[w-weights[i]] + values[i])\n    return dp[W]",
        "explanation": "Проходим по предметам, обновляем массив dp справа налево, чтобы каждый предмет использовался не более одного раза."
      }
    ],
    "code": "# 1D оптимизация\ndp = [0] * (W+1)\nfor weight, val in items:\n    for w in range(W, weight-1, -1):\n        dp[w] = max(dp[w], dp[w-weight] + val)",
    "pseudocode": "# 0/1 рюкзак (одномерный)\ndp = МАССИВ[0..W] ЗАПОЛНИТЬ 0\nДЛЯ КАЖДОГО предмета (w_i, v_i):\n  ДЛЯ w ОТ W ВНИЗ ДО w_i:\n    dp[w] = МАКС(dp[w], dp[w - w_i] + v_i)\nВЕРНУТЬ dp[W]",
    "complexity": "O(N * W)",
    "quiz": [
      {
        "id": "q_knap_1",
        "question": "Какой метод используется для решения 0/1 рюкзака с оптимизацией памяти?",
        "options": [
          "Двумерный массив и проход слева направо",
          "Одномерный массив и проход справа налево",
          "Рекурсия без мемоизации",
          "Жадный алгоритм"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_knap_1",
        "title": "Решение 0/1 knapsack",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "recursion",
    "title": "Рекурсия",
    "level": "Beginner",
    "topicGroup": "Основы программирования",
    "content": "\nРекурсия — подход, когда функция вызывает саму себя для решения подзадачи. Важно иметь базовый случай, чтобы рекурсия завершалась.\n\n### Преимущества:\n- Элегантное решение задач, которые естественно разбиваются на подобные подзадачи (обход деревьев, вычисление факториала, ханойские башни).\n- Упрощает код для структур, определённых рекурсивно (например, деревья).\n\n### Недостатки:\n- Глубокий стек вызовов может привести к переполнению.\n- Часто менее эффективна, чем итерация (из-за накладных расходов на вызовы).\n    ",
    "keyIdeas": [
      "Базовый случай",
      "Разделение задачи на меньшие",
      "Следить за глубиной и стеком вызовов"
    ],
    "examples": [
      {
        "title": "Факториал",
        "description": "n! = n * (n-1)!",
        "solution": "Базовый случай: 0! = 1. Для n>0: n! = n * (n-1)!",
        "code": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n-1)",
        "explanation": "Функция вызывает саму себя с уменьшенным аргументом, пока не достигнет базового случая."
      }
    ],
    "code": "def fact(n):\n    if n <= 1: return 1\n    return n * fact(n-1)",
    "pseudocode": "ФУНКЦИЯ факториал(n):\n  ЕСЛИ n <= 1: ВЕРНУТЬ 1\n  ИНАЧЕ: ВЕРНУТЬ n * факториал(n-1)",
    "complexity": "Зависит от количества вызовов; часто O(2^n) для наивных рекурсивных решений (например, Фибоначчи)",
    "quiz": [
      {
        "id": "q_rec_1",
        "question": "Что обязательно должно присутствовать в рекурсивной функции, чтобы избежать бесконечной рекурсии?",
        "options": [
          "Цикл",
          "Базовый случай",
          "Глобальная переменная",
          "Массив"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_rec_1",
        "title": "Рекурсивные и итеративные версии",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "graph-io",
    "title": "О графах. Ввод‑вывод.",
    "level": "Beginner",
    "topicGroup": "Графы",
    "content": "\nФорматы ввода графов: список рёбер, матрица смежности, список смежности. Для ориентированных графов ребро (u, v) — направлено, для неориентированных — добавляется в оба списка.\n\n### Практические советы:\n- Часто для задач используют список смежности: массив списков/векторов.\n- Если рёбра взвешены, храните пары (сосед, вес).\n- Для плотных графов (где рёбер много) может быть удобна матрица смежности.\n\n### Чтение графа:\n- Сначала вводятся n (вершины) и m (рёбра).\n- Затем m строк вида \"u v\" (и возможно вес).\n    ",
    "keyIdeas": [
      "Выбор формата ввода влияет на сложность операций",
      "Список смежности — экономичен по памяти для разреженных графов",
      "Матрица смежности удобна для плотных графов"
    ],
    "examples": [
      {
        "title": "Чтение графа",
        "description": "Построить список смежности для неориентированного графа.",
        "solution": "Создаём список списков размера n+1. Для каждого ребра (u,v) добавляем v в adj[u] и u в adj[v].",
        "code": "n, m = map(int, input().split())\nadj = [[] for _ in range(n+1)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    adj[u].append(v)\n    adj[v].append(u)",
        "explanation": "Так мы получаем доступ ко всем соседям вершины за O(степень вершины)."
      }
    ],
    "code": "n,m = map(int,input().split())\nadj = [[] for _ in range(n+1)]\nfor _ in range(m):\n    u,v = map(int,input().split())\n    adj[u].append(v)\n    adj[v].append(u)  # если неориентированный",
    "pseudocode": "# Чтение неориентированного графа (список смежности)\nВВЕСТИ n, m\nadj = МАССИВ ИЗ n+1 ПУСТЫХ СПИСКОВ\nДЛЯ i ОТ 1 ДО m:\n  ВВЕСТИ u, v\n  adj[u].ДОБАВИТЬ(v)\n  adj[v].ДОБАВИТЬ(u)",
    "complexity": "Чтение O(N + M)",
    "quiz": [
      {
        "id": "q_graphio_1",
        "question": "Какой формат представления графа наиболее экономичен по памяти для разреженного графа?",
        "options": [
          "Матрица смежности",
          "Список смежности",
          "Матрица инцидентности",
          "Список рёбер (массив пар)"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_graphio_1",
        "title": "Собрать граф по вводу",
        "difficulty": "Easy"
      }
    ]
  },
  {
    "id": "topological-sort",
    "title": "Топологическая сортировка",
    "level": "Intermediate",
    "topicGroup": "Графы",
    "content": "\nТопологическая сортировка — упорядочивание вершин ориентированного ациклического графа (DAG) так, чтобы для любого ребра (u->v) u шёл раньше v.\n\n### Алгоритмы:\n- **Алгоритм Кана (Kahn)**: подсчёт входящих степеней, очередь вершин с нулевой степенью, удаление их с уменьшением степеней соседей.\n- **DFS-подход**: запускаем DFS, после обработки всех соседей добавляем вершину в стек; затем выводим стек в обратном порядке.\n\n### Применение:\n- Планирование задач с зависимостями (сборка проектов, курсы).\n- Проверка графа на ацикличность (если в процессе остаются вершины с ненулевой степенью — есть цикл).\n    ",
    "keyIdeas": [
      "Только для DAG",
      "Подсчёт in-degree (Kahn) или обратный порядок выхода в DFS",
      "Используется для планирования задач"
    ],
    "examples": [
      {
        "title": "Порядок сборки проектов",
        "description": "Зависимости модулей — использовать топосорт.",
        "solution": "Пусть проект A зависит от B (B→A). Тогда после топосорта B будет перед A.",
        "code": "from collections import deque\n# Kahn\ndef topological_sort(adj, n):\n    indeg = [0]*(n+1)\n    for u in range(1, n+1):\n        for v in adj[u]:\n            indeg[v] += 1\n    q = deque([i for i in range(1, n+1) if indeg[i]==0])\n    order = []\n    while q:\n        u = q.popleft()\n        order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v]==0:\n                q.append(v)\n    return order if len(order)==n else None  # None если есть цикл",
        "explanation": "Алгоритм Кана последовательно удаляет вершины без входящих рёбер."
      }
    ],
    "code": "# Kahn\nfrom collections import deque\nq = deque([v for v in range(1,n+1) if indeg[v]==0])\norder = []\nwhile q:\n    v = q.popleft()\n    order.append(v)\n    for to in adj[v]:\n        indeg[to]-=1\n        if indeg[to]==0: q.append(to)",
    "pseudocode": "# Алгоритм Кана\nindeg = МАССИВ входящих степеней\nq = ОЧЕРЕДЬ из вершин с indeg == 0\nПОКА q НЕ ПУСТА:\n  u = q.ИЗВЛЕЧЬ()\n  ДОБАВИТЬ u В order\n  ДЛЯ КАЖДОГО v ИЗ adj[u]:\n    indeg[v] -= 1\n    ЕСЛИ indeg[v] == 0: q.ДОБАВИТЬ(v)\nЕСЛИ длина order != число_вершин: ЕСТЬ ЦИКЛ",
    "complexity": "O(V + E)",
    "quiz": [
      {
        "id": "q_topo_1",
        "question": "Для какого типа графов применима топологическая сортировка?",
        "options": [
          "Для любого графа",
          "Только для ориентированных ациклических (DAG)",
          "Только для неориентированных",
          "Только для полных графов"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_topo_1",
        "title": "Топологическая сортировка Kahn и DFS",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "bfs",
    "title": "Поиск в ширину (BFS)",
    "level": "Intermediate",
    "topicGroup": "Графы",
    "content": "\nBFS (Breadth-First Search) — обход графа по уровням. Использует очередь; полезен для поиска кратчайшего пути в невзвешенном графе.\n\n### Алгоритм:\n1. Помечаем стартовую вершину как посещённую и помещаем её в очередь.\n2. Пока очередь не пуста:\n   - Извлекаем вершину u.\n   - Для каждого непосещённого соседа v:\n       - Помечаем v как посещённый, записываем расстояние (dist[v] = dist[u] + 1), добавляем v в очередь.\n\n### Применение:\n- Кратчайший путь в невзвешенном графе.\n- Проверка двудольности графа.\n- Поиск компонент связности.\n    ",
    "keyIdeas": [
      "Использует очередь",
      "Найти кратчайший путь по числу рёбер",
      "Сложность O(V+E)"
    ],
    "examples": [
      {
        "title": "Кратчайший путь в невзвешенном графе",
        "description": "BFS из стартовой вершины.",
        "solution": "Запускаем BFS, сохраняем расстояния в массиве dist. Для восстановления пути можно также хранить предков.",
        "code": "from collections import deque\ndef bfs(start, adj):\n    dist = [-1] * len(adj)\n    dist[start] = 0\n    q = deque([start])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return dist",
        "explanation": "BFS гарантирует, что при первом посещении вершины расстояние будет минимальным."
      }
    ],
    "code": "from collections import deque\nq = deque([start])\ndist = [-1]*(n+1)\ndist[start]=0\nwhile q:\n    v = q.popleft()\n    for to in adj[v]:\n        if dist[to] == -1:\n            dist[to] = dist[v] + 1\n            q.append(to)",
    "pseudocode": "# BFS\nq = ОЧЕРЕДЬ\nq.ДОБАВИТЬ(start)\nvisited[start] = ИСТИНА\nПОКА q НЕ ПУСТА:\n  u = q.ИЗВЛЕЧЬ()\n  ДЛЯ КАЖДОГО v ИЗ adj[u]:\n    ЕСЛИ НЕ visited[v]:\n      visited[v] = ИСТИНА\n      dist[v] = dist[u] + 1\n      q.ДОБАВИТЬ(v)",
    "complexity": "O(V + E)",
    "quiz": [
      {
        "id": "q_bfs_1",
        "question": "Какую структуру данных использует BFS?",
        "options": [
          "Стек",
          "Очередь",
          "Дек",
          "Куча"
        ],
        "answer": 1
      }
    ],
    "tasks": [
      {
        "id": "t_bfs_1",
        "title": "Кратчайший путь в невзвешенном графе",
        "difficulty": "Medium"
      }
    ]
  },
  {
    "id": "dijkstra",
    "title": "Алгоритм Дейкстры",
    "level": "Advanced",
    "topicGroup": "Графы",
    "content": "\nАлгоритм Дейкстры находит кратчайшие пути от одной вершины до всех остальных в графе с неотрицательными весами рёбер. Использует приоритетную очередь (min-heap) для выбора следующей вершины с минимальным текущим расстоянием.\n\n### Алгоритм:\n1. Инициализируем расстояния до всех вершин как бесконечность, до стартовой — 0.\n2. Помещаем стартовую вершину в кучу с ключом 0.\n3. Пока куча не пуста:\n   - Извлекаем вершину u с наименьшим расстоянием d.\n   - Если d > dist[u], пропускаем (устаревшая запись).\n   - Для каждого соседа v с весом w:\n       - Если dist[u] + w < dist[v], обновляем dist[v] и добавляем v в кучу.\n\n### Свойства:\n- Не работает с отрицательными весами (для них используется Bellman-Ford или SPFA).\n- Время работы: O((V+E) log V) при использовании двоичной кучи.\n    ",
    "keyIdeas": [
      "Работает только при неотрицательных весах",
      "Использует heap для выбора ближайшей вершины",
      "Сложность O((V+E) log V) при использовании heap"
    ],
    "examples": [
      {
        "title": "Кратчайший путь с весами",
        "description": "Использовать heap и хранить (dist, vertex).",
        "solution": "Типичная реализация Дейкстры на списке смежности.",
        "code": "import heapq\ndef dijkstra(start, adj, n):\n    INF = 10**18\n    dist = [INF]*(n+1)\n    dist[start] = 0\n    h = [(0, start)]\n    while h:\n        d, u = heapq.heappop(h)\n        if d != dist[u]: continue\n        for v, w in adj[u]:\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                heapq.heappush(h, (dist[v], v))\n    return dist",
        "explanation": "Благодаря куче мы всегда обрабатываем вершину с наименьшим расстоянием."
      }
    ],
    "code": "import heapq\nINF = 10**18\ndist = [INF]*(n+1)\ndist[src]=0\nh = [(0,src)]\nwhile h:\n    d,v = heapq.heappop(h)\n    if d!=dist[v]: continue\n    for to,w in adj[v]:\n        if dist[to] > d + w:\n            dist[to] = d + w\n            heapq.heappush(h, (dist[to], to))",
    "pseudocode": "dist[все] = INF\ndist[начало] = 0\nкуча = {(0, начало)}\nПОКА куча НЕ ПУСТА:\n  (d, u) = куча.ИЗВЛЕЧЬ_МИН()\n  ЕСЛИ d != dist[u]: ПРОПУСТИТЬ\n  ДЛЯ КАЖДОГО (v, w) ИЗ adj[u]:\n    ЕСЛИ dist[u] + w < dist[v]:\n      dist[v] = dist[u] + w\n      куча.ДОБАВИТЬ((dist[v], v))",
    "complexity": "O((V+E) log V)",
    "quiz": [
      {
        "id": "q_dij_1",
        "question": "Какое ограничение на веса рёбер в алгоритме Дейкстры?",
        "options": [
          "Веса могут быть любыми",
          "Только целые",
          "Только неотрицательные",
          "Только положительные"
        ],
        "answer": 2
      }
    ],
    "tasks": [
      {
        "id": "t_dij_1",
        "title": "Реализовать Дейкстру",
        "difficulty": "Medium"
      }
    ]
  }
];
