---
tags:
  - school
  - 500L
  - dsa
start date: 2025-10-28
context: school
end date:
state: in-progress
importance: important
share_link: https://share.note.sx/eu50l9z5
share_updated: 2026-12-10T01:01:08+01:00
Folders:
  - 1st-semester
  - 500L
  - School
lecturers:
  - Dr. Nwohiri
  - Dr. Sennaike
publish: true
---

# Csc 511 Advanced Data Structures

## Course Outline
 

1. Stack
2. Linked Lists
3. Trees
4. Heap

## Lecture 1 (28, October 2026)


### Intro

Who uses Data Structures
- Data scientist
- Software developers

Data structures are organized structures for managing data.

Fundamental for developing efficient algorithm.

Memory, speed, function - one of the trade-offs


When choosing data structure for an algorithm
- consider the problem requirements
- understand the trade-offs
- know the algorithm
- consider the size of the data
- keep it simple

Data structures are built on top of primitive data types e.g. bool, floats, chars, pointers, strs, ints, date / time.

### Classification
- Linear: Arranged sequentially e.g. Static (Array), Dynamic (Queue, Stack,[^1] Linked list). Insertion and deletions are straight forward. Easy to implement in computer memory due to the sequential nature of computer memory
- Nonlinear: No sequential ordering, have a hierarchical structure e.g. Tree, Graph

#### Nodes

Nodes are basic unit of data structure, they contain data (optional), and pointers link to the next node.

```mermaid
flowchart TD
    subgraph Node
        direction LR
        D["data: 28"] --- L["link"]
    end
    A1["Contains data of the node"] --> D
    A2["Contains address of the next node"] --> L
```

#### Node Implementations

```mermaid
flowchart TD
    subgraph Single["Single link"]
        A["node_a<br/>Data: 5<br/>Link: node_b"] --> B["node_b<br/>Data: 'dog'<br/>Link: Null"]
    end
    subgraph Multiple["Multiple links"]
        C["node_c<br/>Data: Null<br/>Link: node_d, node_e"] --> D["node_d<br/>Data: 55<br/>Link: Null"]
        C --> E["node_e<br/>Data: 3<br/>Link: Null"]
    end
    subgraph Mutual["Mutual link"]
        F["node_f<br/>Data: 'cats'<br/>Link: node_g"] --> G["node_g<br/>Data: 'dog'<br/>Link: node_f"]
    end
```

The data a node contains can vary depending on the programming language used to implement it.

**Node linking**

```mermaid
flowchart TB
    subgraph S1["1. Initial link"]
        direction LR
        A1["node_a<br/>data: 'duck'<br/>Link: node_c"] --> C1["node_c<br/>data: 'goose'<br/>Link: Null"]
    end
    subgraph S2["2. Insert node_b"]
        direction LR
        A2["node_a<br/>data: 'duck'<br/>Link: node_b"] --> B2["node_b<br/>data: 'duck'<br/>Link: node_c"] --> C2["node_c<br/>data: 'goose'<br/>Link: Null"]
    end
    subgraph S3["3. Relink node_a to node_c (node_b orphaned)"]
        direction LR
        A3["node_a<br/>data: 'duck'<br/>Link: node_c"] --> C3["node_c<br/>data: 'goose'<br/>Link: Null"]
        B3["node_b (orphaned)<br/>data: 'duck'<br/>Link: node_c"] -.-> C3
    end
```

Nodes are linked to only one node.

When a node can't be reached from any other node, it is called orphaned.

Deleting nodes doesn't remove it from memory.

```python

class Node:

	def __init__(self, value, link_node=None):
		self.value = value
		self.link_node = link_node
		
	def get_value(self):
		return self.value
		
	def get_link_node(self):
		return self.link_node
		
	def set_link_node(self, link_node):
		self.link_node = link_node
	

```

Data structures are a combination of nodes
### Linked List


```mermaid
flowchart LR
    Head(["head"]) --> H["H | next"]
    H --> E["E | next"]
    E --> A["A | next"]
    A --> P["P | next"]
    P --> N(["null"])
```

Simplest, common and most sought after data structure

Linked lists are linear, dynamic data structures. the data are not stored sequentially in memory. Can be used to implement stacks, queues, associative arrays. 

find differences between arrays, stack, queue (memory management, time complexity, operations)

| Feature           | Array                                                                 | Stack                                                              | Queue                                                                    |
| ----------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| **Type**          | Concrete structure: contiguous block of elements.                     | Abstract data type, LIFO (Last In First Out).                      | Abstract data type, FIFO (First In First Out).                           |
| **Access**        | Any element by index.                                                 | Top element only.                                                  | Front element only (insert at rear).                                     |
| **Operations**    | Access, update, insert, delete, search.                               | push, pop, peek/top, isEmpty.                                      | enqueue, dequeue, peek/front, isEmpty.                                   |
| **Memory management** | Contiguous; fixed size for static arrays, resized by copying for dynamic arrays. | Array-based: contiguous, may overflow or resize. Linked-list-based: one node per element, grows as needed. | Array-based: usually a circular buffer so freed front slots are reused. Linked-list-based: one node per element. |
| **Access / search** | Access O(1), search O(n) (O(log n) binary search if sorted).        | Top O(1), search O(n).                                             | Front O(1), search O(n).                                                 |
| **Insert**        | O(n) in the middle (shifting), O(1) at the end.                       | push O(1).                                                         | enqueue O(1).                                                            |
| **Delete**        | O(n) in the middle (shifting), O(1) at the end.                       | pop O(1).                                                          | dequeue O(1) (O(n) with a plain array that shifts elements).             |
| **Uses**          | Index lookups, sorting, tables, implementing other structures.        | Undo, function call stack, expression evaluation, backtracking.    | Scheduling, buffering, BFS, print queues.                                |

Stacks and queues are usually implemented with an array or a linked list.

The start pointer (HEAD) indicates the start and the NULL pointer indicates the end of the list.

Each node consists of at least 2 fields (data, next)

Linked lists can grow and shrink its size

It does not waste memory space (most dynamic structures don't waste memory find out why)


Dynamic structures use memory in proportion to the actual data, not a guessed maximum. The cost is a small extra overhead per element [[why dynamic structures waste less memory]].

| Feature                    | Arrays                                                                                                       | Linked Lists                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| **What are they?**         | A collection of elements stored next to each other in memory, each reached by an index.                      | A chain of nodes, where each node holds data plus a pointer to the next node.                                 |
| **Size Matters**           | Fixed size, set when created (static arrays). Resizing means making a new array and copying everything over. | Can grow or shrink at runtime with no fixed limit.                                                            |
| **Memory Allocation**      | One contiguous block, usually allocated at compile time (stack) or all at once.                              | Each node is allocated separately at runtime (heap) and can sit anywhere in memory.                           |
| **Cache friendliness**     | High. Elements are next to each other, so the CPU loads nearby ones into cache together.                     | Low. Nodes are scattered, which causes more cache misses.                                                     |
| **Memory usage**           | No extra memory per element, but unused reserved slots are wasted.                                           | Uses only what the current data needs, plus extra memory for a pointer in every node.                         |
| **Insertion and deletion** | Slow, O(n): elements must be shifted to make or close a gap. Only the end is O(1).                           | Fast, O(1), if you already have the node: just change pointers. Finding the spot first is O(n).               |
| **Searching for elements** | O(n) linear search. O(log n) binary search if sorted.                                                        | O(n) only. Binary search isn't practical because there's no direct access by index.                           |
| **Accessing Elements**     | O(1) random access: `arr[i]` jumps straight to the element.                                                  | O(n) sequential access: you have to walk from the head node.                                                  |
| **Deleting Elements**      | O(n): later elements shift left, and the memory stays reserved.                                              | O(1) once the node is found, and its memory is freed right away.                                              |
| **Best use cases**         | Known or fixed size, frequent access by index, sorting or binary search, performance-critical loops.         | Unknown or changing size, frequent inserts and deletes, building stacks, queues and graphs (adjacency lists). |
### Implementation

```python

class Node:
	def __init__(self, data):
		self.data = data
		self.next = None
		
head = None
newNode = Node()
newNode.data = 1
newNode = None

if head is None:
	head = newNode
else:
	temp = head
	while temp.next is not None:
		temp = temp.next
	temp.next = newNode
```


### Operations

- Traversing
- Insertion
- Deletion
- Searching


### Types
#### Singly Linked List

It is unidirectional

It is supports efficient insertion and deletions

```mermaid
flowchart TB
    subgraph Mem["Singly Linked List (with memory addresses)"]
        direction LR
        H1["Head: 4800"] --> N1["10 | 4900<br/>(addr: 4800)"]
        N1 --> N2["15 | 5000<br/>(addr: 4900)"]
        N2 --> N3["5 | 3000<br/>(addr: 5000)"]
        N3 --> N4["20 | null<br/>(addr: 3000)"]
    end
    subgraph Concept["Singly Linked List (conceptual)"]
        direction LR
        H2(["head"]) --> A["A | Next"] --> B["B | Next"] --> C["C | Next"] --> D["D | Next"] --> Null(["NULL"])
    end
```


Traversal is done by following the node's next link.

```mermaid
flowchart LR
    Head(["Head"]) --> N1["7 | next"] --> N2["11 | next"] --> N3["3 | next"] --> N4["2 | next"] --> N5["9 | next"] -.-> Null(["null"])
```


Deleting a node

```mermaid
flowchart LR
    Head(["Head"]) --> A["A | Next"]
    A --> B["B | Next"]
    Prev(["prev"]) --> B
    Tmp(["tmp"]) --> C["C | Next"]
    B -. "removed" .-> C
    C --> D["D | Next"]
    B -- "new link" --> D
    D --> Null(["NULL"])
```

Inserting a node

```mermaid
flowchart TB
    subgraph Start["1. Insert at head"]
        direction LR
        H1(["Head"]) -. "removed" .-> A1["A | Next"]
        H1 --> E1["E | Next"] --> A1 --> B1["B | Next"] --> C1["C | Next"] --> D1["D | Next"] --> N1(["NULL"])
    end
    subgraph Middle["2. Insert in the middle (after tmp = B)"]
        direction LR
        H2(["Head"]) --> A2["A | Next"] --> B2["B | Next"]
        T2(["tmp"]) --> B2
        B2 -. "removed" .-> C2["C | Next"]
        B2 --> E2["E | Next"] --> C2 --> D2["D | Next"] --> N2(["NULL"])
    end
    subgraph End["3. Insert at tail (after tmp = D)"]
        direction LR
        H3(["Head"]) --> A3["A | Next"] --> B3["B | Next"] --> C3["C | Next"] --> D3["D | Next"]
        T3(["tmp"]) --> D3
        D3 -. "removed" .-> N3old(["NULL"])
        D3 --> E3["E | Next"] --> N3(["NULL"])
    end
```

#### Doubly Linked List

The nodes has links to both the previous and next nodes.

Can traverse forwards and backwards

```mermaid
flowchart LR
    Head(["Head"]) --> A["Prev | A | Next"]
    A -- "Prev" --> NL(["NULL"])
    A -- "Next" --> B["Prev | B | Next"]
    B -- "Prev" --> A
    B -- "Next" --> C["Prev | C | Next"]
    C -- "Prev" --> B
    C -- "Next" --> D["Prev | D | Next"]
    D -- "Prev" --> C
    D -- "Next" --> NR(["NULL"])
```

- [x] Analyze the speed of the operations in the types of linked lists, why are they faster or slower

| Operation                  | Singly | Doubly | Why                                                                                   |
| -------------------------- | ------ | ------ | ------------------------------------------------------------------------------------- |
| Insert / delete at head    | O(1)   | O(1)   | Only the head pointer changes.                                                        |
| Insert at tail             | O(n)   | O(1)   | Singly must walk to the end; doubly usually keeps a tail pointer. Singly is O(1) with a tail pointer too. |
| Delete at tail             | O(n)   | O(1)   | Singly needs the second-last node, which means a full traversal even with a tail pointer. Doubly uses `tail.prev`. |
| Delete a given node        | O(n)   | O(1)   | Singly must traverse to find the previous node. Doubly has it in `node.prev`.         |
| Insert before a given node | O(n)   | O(1)   | Same reason: singly has no link back to the previous node.                            |
| Search / access by index   | O(n)   | O(n)   | No random access; both walk node by node (doubly can start from the nearer end, still O(n)). |

Doubly does a few more pointer updates per operation, so it is slightly slower by a constant factor where both are O(1).

- [x] Advantages and disadvantages over singly linked lists

Advantages
- Traversal in both directions.
- O(1) deletion of a given node and of the tail.
- O(1) insertion before a given node.
- Easier to reverse and to implement dequeues, LRU caches, browser back/forward.

Disadvantages
- Extra memory: one more pointer per node.
- Every insert/delete updates more pointers, so it is slightly slower and more error-prone.
- More complex to implement and debug.

Has the same operations as singly linked list


inserting a node 

**Insert at head:**

```mermaid
flowchart LR
    Head(["Head"]) -. "removed" .-> A["Prev | A | Next"]
    Head --> E["Prev | E | Next"]
    E -- "Prev" --> NL1(["NULL"])
    E -- "Next" --> A
    A -- "Prev" --> E
    A -. "removed" .-> NL2(["NULL"])
    A -- "Next" --> B["Prev | B | Next"]
    B -- "Prev" --> A
    B -- "Next" --> C["Prev | C | Next"]
    C -- "Prev" --> B
    C -- "Next" --> D["Prev | D | Next"]
    D -- "Prev" --> C
    D -- "Next" --> NR(["NULL"])
```

**Insert in the middle (between B and C):**

```mermaid
flowchart LR
    Head(["Head"]) --> A["Prev | A | Next"]
    A -- "Prev" --> NL(["NULL"])
    A -- "Next" --> B["Prev | B | Next"]
    B -- "Prev" --> A
    B -. "removed" .-> C["Prev | C | Next"]
    C -. "removed" .-> B
    B -- "Next" --> E["Prev | E | Next"]
    E -- "Prev" --> B
    E -- "Next" --> C
    C -- "Prev" --> E
    C -- "Next" --> D["Prev | D | Next"]
    D -- "Prev" --> C
    D -- "Next" --> NR(["NULL"])
```


##### Deletion Algorithm


Deleting node X from a doubly linked list:
1. If the list is empty (`head == NULL`), stop.
2. Traverse from `head` to find X. If not found, stop.
3. If `X.prev != NULL`, set `X.prev.next = X.next`. Otherwise X is the head, so set `head = X.next`.
4. If `X.next != NULL`, set `X.next.prev = X.prev`. Otherwise X is the tail, so set `tail = X.prev`.
5. Free X.

```python
def delete(self, key):
	x = self.head
	while x is not None and x.data != key:
		x = x.next
	if x is None:
		return
	if x.prev is not None:
		x.prev.next = x.next
	else:
		self.head = x.next
	if x.next is not None:
		x.next.prev = x.prev
	else:
		self.tail = x.prev
```
#### Circular

The **first** and **last** nodes are directly connected

##### Circular Singly

```mermaid
flowchart LR
    L(["L"]) --> I1["item 1 | next"] --> I2["item 2 | next"] --> I3["item 3 | next"] --> Dots["..."] --> IN["item N | next"]
    IN --> I1
```

##### Circular Doubly

```mermaid
flowchart LR
    L(["L"]) --> I1["prev | item 1 | next"]
    I1 <--> I2["prev | item 2 | next"] <--> I3["prev | item 3 | next"] <--> Dots["..."] <--> IN["prev | item N | next"]
    IN -- "next" --> I1
    I1 -- "prev" --> IN
```

**Advantages (Circular Linked List)**
1. Traversal starting from any node
2. Saves time
3. Useful for implementation of queue.
4. Useful in applications to repeatedly go around the list

**Disadvantages (Circular Linked List)**
- Uses more memory than arrays.
- Could end up in an infinite loop.
- Not easy to reverse.


insertion

```mermaid
flowchart LR
    P["Node p: 3 | next"] --> M["5 | next"] --> Z["Node Z: 9 | next"]
    Z --> P
    Last(["Last"]) --> Z
```


- [x] Time complexities for traversing inserting, removing operations in all the types of linked lists

| Operation                 | Singly | Doubly | Circular singly | Circular doubly |
| ------------------------- | ------ | ------ | --------------- | --------------- |
| Traversal                 | O(n)   | O(n)   | O(n)            | O(n)            |
| Search                    | O(n)   | O(n)   | O(n)            | O(n)            |
| Insert at head            | O(1)   | O(1)   | O(1)            | O(1)            |
| Insert at tail            | O(n)*  | O(1)   | O(1)            | O(1)            |
| Insert at position k      | O(n)   | O(n)   | O(n)            | O(n)            |
| Insert after a given node | O(1)   | O(1)   | O(1)            | O(1)            |
| Delete head               | O(1)   | O(1)   | O(1)            | O(1)            |
| Delete tail               | O(n)   | O(1)   | O(n)            | O(1)            |
| Delete a given node       | O(n)   | O(1)   | O(n)            | O(1)            |

Assumptions: singly keeps only `head` (*O(1) if a tail pointer is kept); doubly keeps `head` and `tail`; circular singly keeps a pointer to the last node (`last.next` is the head); circular doubly keeps `head` (`head.prev` is the tail). Finding a node by value is always O(n) first.


### Applications

- Can be used to implement Stacks, Queues, Graphs.
- Can be used to implement Hash Tables.
- Undo functionality in Photoshop or Word.
- A polynomial can be represented in an array or in a linked list.
- Dynamic memory allocation.
- Circular linked list is used in PCs, where multiple applications are running.
- Music playlist.



## Lecture 2 (04 November, 2026)

### Trees

Nonlinear hierarchical data structure, makes it easy to search

- [ ] why trees appears in certain applications


Nodes without children - Leaf
Node that start the tree - Root

N nodes then we have a max N - 1 Edges

```mermaid
flowchart TB
    subgraph Linear["Linear structure — one sequence"]
        direction LR
        LA["A"] --- LB["B"] --- LC["C"] --- LD["D"] --- LE["E"]
    end
    subgraph NonLinear["Non-linear structure — hierarchical branching"]
        direction TB
        TA(("A")) --- TB(("B"))
        TA --- TC(("C"))
        TB --- TD(("D"))
        TB --- TE(("E"))
        TC --- TF(("F"))
        TC --- TG(("G"))
    end
```


Define the terms

Parent, Child, Root, Leaf, Edge, Siblings, Degree, Level, Height, Depth, Path, Sub-tree, 

```python
class Node:
	def __init__(self, data):
		self.left = None
		self.right = None
		self.data = data
	def PrintTree(self):
		print(self.data)
		
		
root = Node(10)
root.PrintTree()
```

Ways of representing trees in memory: Linked representation( using pointers) or Sequential representation (using arrays)

- [ ] flesh out, how they work, and comparison

the relationship between determines if it is linear or not


Traversal: Preorder, Inorder, Postorder, Level-order

DFS, BFS (Level-order)


#### Time and Space Complexity

For a tree containing **n** nodes, all four traversal methods take:

$$T(n) = O(n)$$

This is because every node must be visited once.

- Recursive preorder, inorder, and postorder = $O(h)$ call-stack space
- Level-order traversal = $O(w)$ queue space
- A balanced binary tree = $O(\log n)$; a highly skewed tree = $O(n)$

General Trees
Binary Trees


types of binary tees; full, complete, degenerate, perfect

binary search tree; advantages, disadvantages

#### Types of Balanced Binary Search Trees

- AVL Trees
- Red Black Trees
- B Trees
- B+ Trees
- Splay Trees
- Priority Search Trees



### AVL Trees

An **AVL Tree** (named after its inventors Adelson-Velsky and Landis) is a **self-balancing Binary Search Tree (BST)** in which the height difference between the left and right subtrees of every node is at most 1.

#### Balance Factor

For any node $x$:

$$\text{Balance Factor}(x) = \text{height}(\text{left subtree}) - \text{height}(\text{right subtree})$$

- A node is **balanced** if its balance factor is **$-1$, $0$, or $+1$**.
- If the balance factor becomes **$\le -2$** or **$\ge +2$** after an insertion or deletion, the tree is **unbalanced** and must be rebalanced using **rotations**.
- Keeping the tree balanced guarantees a height of $O(\log n)$, preventing the tree from degenerating into a linked list like a regular BST.

#### Rotations in AVL Trees

There are **4 rotations** in AVL trees, categorized into **2 Single** and **2 Double** rotations:

1. **LL Rotation (Single Right Rotation):**
   - Triggered when a node is inserted into the **left subtree of the left child** ($BF = +2$ at root, left child $BF \ge 0$).

```mermaid
flowchart LR
    subgraph Before["Before (Unbalanced LL)"]
        direction TB
        Z1(("30 (BF=+2)")) --> Y1(("20 (BF=+1)"))
        Y1 --> X1(("10 (BF=0)"))
    end
    subgraph After["After Right Rotation"]
        direction TB
        Y2(("20 (BF=0)")) --> X2(("10 (BF=0)"))
        Y2 --> Z2(("30 (BF=0)"))
    end
    Before --> After
```

2. **RR Rotation (Single Left Rotation):**
   - Triggered when a node is inserted into the **right subtree of the right child** ($BF = -2$ at root, right child $BF \le 0$).

```mermaid
flowchart LR
    subgraph Before["Before (Unbalanced RR)"]
        direction TB
        Z1(("10 (BF=-2)")) --> Y1(("20 (BF=-1)"))
        Y1 --> X1(("30 (BF=0)"))
    end
    subgraph After["After Left Rotation"]
        direction TB
        Y2(("20 (BF=0)")) --> Z2(("10 (BF=0)"))
        Y2 --> X2(("30 (BF=0)"))
    end
    Before --> After
```

3. **LR Rotation (Double Rotation: Left on left child, then Right on root):**
   - Triggered when a node is inserted into the **right subtree of the left child** ($BF = +2$ at root, left child $BF < 0$).

```mermaid
flowchart LR
    subgraph Before["Before (Unbalanced LR)"]
        direction TB
        Z1(("30 (BF=+2)")) --> Y1(("10 (BF=-1)"))
        Y1 --> X1(("20 (BF=0)"))
    end
    subgraph Mid["1. Left Rotate on 10"]
        direction TB
        Z2(("30")) --> X2(("20"))
        X2 --> Y2(("10"))
    end
    subgraph After["2. Right Rotate on 30"]
        direction TB
        X3(("20 (BF=0)")) --> Y3(("10 (BF=0)"))
        X3 --> Z3(("30 (BF=0)"))
    end
    Before --> Mid --> After
```

4. **RL Rotation (Double Rotation: Right on right child, then Left on root):**
   - Triggered when a node is inserted into the **left subtree of the right child** ($BF = -2$ at root, right child $BF > 0$).

```mermaid
flowchart LR
    subgraph Before["Before (Unbalanced RL)"]
        direction TB
        Z1(("10 (BF=-2)")) --> Y1(("30 (BF=+1)"))
        Y1 --> X1(("20 (BF=0)"))
    end
    subgraph Mid["1. Right Rotate on 30"]
        direction TB
        Z2(("10")) --> X2(("20"))
        X2 --> Y2(("30"))
    end
    subgraph After["2. Left Rotate on 10"]
        direction TB
        X3(("20 (BF=0)")) --> Z3(("10 (BF=0)"))
        X3 --> Y3(("30 (BF=0)"))
    end
    Before --> Mid --> After
```

- [ ] Practice

#### Insertion Operation in AVL Tree

1. Perform standard **BST insertion** for the new key.
2. Walk back up from the inserted node to the root, updating each ancestor's **height** and **balance factor**.
3. At the first unbalanced ancestor ($|BF| > 1$), apply the appropriate rotation (**LL, RR, LR, or RL**) to restore balance.

**Examples:** Draw the AVL tree that results from inserting the following keys in that order into an initially empty AVL tree.
a. `7, 2, 3, 8, 16, 25`
b. `13, 39, 43, 44, 78, 80, 91, 100`

#### Complexity of AVL Trees

- **Time complexity:** Search $O(\log n)$, Insertion $O(\log n)$, Deletion $O(\log n)$, Traversal $O(n)$ (visiting each node is $O(1)$ per node).
- **Space complexity:** $O(n)$.

#### Deletion in AVL Trees

1. Perform standard **BST deletion** (leaf node, one child, or replace with inorder successor/predecessor for two children).
2. Walk back up from the deleted node's parent to the root, updating heights and checking balance factors.
3. If any ancestor becomes unbalanced ($|BF| > 1$), perform the appropriate rotation (**LL, RR, LR, or RL**). Unlike insertion, deletion may require **multiple rotations** all the way up to the root.


#### Advantages of AVL Trees

- $O(\log N)$
- All the operations have better time complexity than BSTs.
- Self-balancing properties.
- Not skewed.
- Better searching operations than Red-Black Trees.
- Better search time complexity.

#### Disadvantages of AVL Trees

- Complex implementation
- Additional memory
- Rotation overhead
- Slower updates
- Strict balancing requirements

#### Applications of AVL Trees

- Database indexing
- Dictionary and symbol table implementation
- Memory management
- File and directory management
- Searching and sorting applications
- Real-time and performance-sensitive applications


### M-Way Search Trees

#### Disk Storage Background

- Data on disk (secondary memory) is stored in **blocks**.
- A **block** is the smallest amount of data that can be accessed on a disk.
- Each block has a fixed size — typically **512, 1024, 2048, 4096, or 8192 bytes** — and can hold many data records.
- Multi-way trees store multiple keys per node so that each node maps cleanly to a disk block, keeping tree height shallow and **reducing the number of disk accesses** needed to locate data.

#### Definition & Node Structure

In a binary search tree, AVL tree, or Red-Black tree, every node stores only **1 key** and has at most **2 children**. In an **M-Way (multi-way) search tree of order $m$**, a node can store **more than one key** and have **more than two children**:

- Each node has **at most $m$ subtrees (children)**, where subtrees may be empty.
- Each node contains **at least $1$** and **at most $m - 1$ distinct keys**.
- The keys within each node are kept in **sorted (ascending) order**.
- A **binary search tree** is a special case of an M-way tree where $m = 2$.
- Corresponding to each key is a **data reference** pointing to the data record in secondary memory (typically omitted in diagrams).

The keys and subtrees of a non-leaf node are ordered as:

$$T_0, k_1, T_1, k_2, T_2, \dots, k_{m-1}, T_{m-1}$$

such that:
- All keys in subtree $T_0$ are **less than $k_1$**.
- All keys in subtree $T_i$ ($1 \le i \le m - 2$) are **greater than $k_i$ and less than $k_{i+1}$**.
- All keys in subtree $T_{m-1}$ are **greater than $k_{m-1}$**.

**Example of a 4-Way Search Tree ($m = 4$):**

```mermaid
flowchart TD
    R["20 | 40 | 60"] -- "< 20" --> C1["10"]
    R -- "20 < k < 40" --> C2["30"]
    R -- "40 < k < 60" --> C3["50"]
    R -- "> 60" --> C4["70"]
```

**Notes on M-Way Trees:**
- Leaf nodes **do not** need to be at the same level.
- A non-leaf node with $n$ keys may contain **fewer than $n + 1$** non-empty subtrees.
- Because plain M-way search trees are not self-balancing, they can still become skewed — which is why **B-Trees** enforce strict balance constraints.

### B Trees

A **B-Tree** is a self-balancing M-way search tree designed to maintain a **shallower height** and minimize disk accesses for large datasets stored in secondary memory.

#### Properties of a B-Tree of Order $m$

1. A non-leaf node with $m$ children must have $m - 1$ keys.
2. **All leaf nodes must be at the same level** (every path from root to leaf has the same length), so the tree is perfectly balanced.
3. All non-leaf nodes must have **at most $m$ children**.
4. All non-leaf nodes (except the root) must have **at least $\lceil m/2 \rceil$ children**.
5. All nodes (except the root) must have **at least $\lceil m/2 \rceil - 1$ keys** and **at most $m - 1$ keys**.
6. The **root** has **at least 2 children** if it is not a leaf.
7. All key values within a node are in **ascending order**.
8. Insertion of a key in a B-Tree happens **only at a leaf node**.

**Summary for a non-empty B-tree of order $m$:**

| Property | Root node | Non-root node |
| --- | --- | --- |
| **Minimum number of keys** | $1$ *(may be $0$ if empty)* | $\lceil m/2 \rceil - 1$ |
| **Minimum non-empty subtrees** | $2$ *($0$ if leaf)* | $\lceil m/2 \rceil$ *($0$ if leaf)* |
| **Maximum number of keys** | $m - 1$ | $m - 1$ |
| **Maximum non-empty subtrees** | $m$ | $m$ |


#### B-Tree Examples

**Example: A B-tree of order 4**

```mermaid
flowchart TD
    R["22 | 36 | 48"] --> C1["6 | 12 | 18"]
    R --> C2["26 | 32"]
    R --> C3["42"]
    R --> C4["54"]
```

**Example: A B-tree of order 5**

```mermaid
flowchart TD
    R["F | J | M | T"] --> C1["A | B | C | E"]
    R --> C2["G | I"]
    R --> C3["K | L"]
    R --> C4["N | S"]
    R --> C5["U | X"]
```

**Note:**
- The data references are not shown.
- The leaf references are to empty subtrees.

#### Insertion in B-Tree

In a B-tree, the new element must be added only at a leaf node. That means the new key value is always attached to a leaf node only. The insertion operation is performed as follows:

- **Step 1:** Check whether the tree is empty.
- **Step 2:** If the tree is empty, create a new node with the new key value and insert it into the tree as a root node.
- **Step 3:** If the tree is not empty, find a leaf node to which the new key value can be added using **Binary Search Tree** logic.
- **Step 4:** If that leaf node has an empty position, add the new key value to that leaf node by maintaining ascending order of key values within the node.
- **Step 5:** If that leaf node is already full, split that leaf node by sending the middle value to its parent node. Repeat the same until the sent value is fixed into a node.
- **Step 6:** If splitting occurs at the root node, the middle value becomes the new root node for the tree and the height of the tree is increased by one.

**Overflow Condition & Algorithm:**
- **Overflow condition:** A root node or a non-root node of a B-tree of order $m$ overflows if, after a key insertion, it contains $m$ keys.
- **Insertion algorithm:** If a node overflows, split it into two and propagate the "middle" key to the parent of the node. If the parent overflows, the process propagates upward. If the node has no parent, create a new root node.
- **Note:** Insertion of a key always **starts** at a leaf node.

**Insertion in a B-tree of odd order (Example):**
Insert the keys `78, 52, 81, 40, 33, 90, 85, 20, 38` in this order into an initially empty B-tree of order 3:

```mermaid
flowchart TB
    subgraph S1["1. insert 78"]
        N1["78"]
    end
    subgraph S2["2. insert 52"]
        N2["52 | 78"]
    end
    subgraph S3["3. insert 81 (split)"]
        N3R["78"] --> N3L["52"]
        N3R --> N3RR["81"]
    end
    subgraph S4["4. insert 40"]
        N4R["78"] --> N4L["40 | 52"]
        N4R --> N4RR["81"]
    end
    subgraph S5["5. insert 33 (split)"]
        N5R["40 | 78"] --> N5C1["33"]
        N5R --> N5C2["52"]
        N5R --> N5C3["81"]
    end
    subgraph S6["6. insert 90"]
        N6R["40 | 78"] --> N6C1["33"]
        N6R --> N6C2["52"]
        N6R --> N6C3["81 | 90"]
    end
    subgraph S7["7. insert 85 (split up to root)"]
        N7R["78"] --> N7L["40"]
        N7R --> N7RR["85"]
        N7L --> N7C1["33"]
        N7L --> N7C2["52"]
        N7RR --> N7C3["81"]
        N7RR --> N7C4["90"]
    end
    subgraph S8["8. insert 20"]
        N8R["78"] --> N8L["40"]
        N8R --> N8RR["85"]
        N8L --> N8C1["20 | 33"]
        N8L --> N8C2["52"]
        N8RR --> N8C3["81"]
        N8RR --> N8C4["90"]
    end
    subgraph S9["9. insert 38 (split)"]
        N9R["78"] --> N9L["33 | 40"]
        N9R --> N9RR["85"]
        N9L --> N9C1["20"]
        N9L --> N9C2["38"]
        N9L --> N9C3["52"]
        N9RR --> N9C4["81"]
        N9RR --> N9C5["90"]
    end
```

**Insertion in a B-tree of even order (Right-bias vs Left-bias):**

When $m$ is even, an overflowing node has $m$ keys (no single exact middle key), so splitting can be done in two ways:
- **Right-bias:** The node is split so the **right** sibling gets more keys than the left sibling (right has $m/2$, left has $(m-1)/2$ using integer division).
- **Left-bias:** The node is split so the **left** sibling gets more keys than the right sibling (left has $m/2$, right has $(m-1)/2$).

*Example: Insert key `5` into a B-tree of order 4 (`[30]` with children `[10 | 20 | 25]` and `[50 | 70]`):*

```mermaid
flowchart TB
    subgraph Before["Before inserting 5"]
        R0["30"] --> L0["10 | 20 | 25"]
        R0 --> RR0["50 | 70"]
    end
    subgraph RightBias["Right-bias insertion (promote 10)"]
        R1["10 | 30"] --> C1["5"]
        R1 --> C2["20 | 25"]
        R1 --> C3["50 | 70"]
    end
    subgraph LeftBias["Left-bias insertion (promote 20)"]
        R2["20 | 30"] --> D1["5 | 10"]
        R2 --> D2["25"]
        R2 --> D3["50 | 70"]
    end
    Before --> RightBias
    Before --> LeftBias
```

**B-Tree Insertion Algorithm (Pseudocode):**

```text
insertKey(x):
    if (key x is already in the tree):
        throw an appropriate exception

    currentNode = leaf node where x belongs
    insert x in its proper sorted location within currentNode

    if (currentNode does not overflow):
        return

    done = false
    do:
        if (m is odd):
            split currentNode into left sibling ls (m/2 left-most keys)
            and right sibling rs (m/2 right-most keys)
            w = middle key of the split node
        else:  // m is even
            split currentNode using either:
              - right-bias: rs has m/2 right-most keys, ls has (m-1)/2 left-most keys
              - left-bias:  ls has m/2 left-most keys, rs has (m-1)/2 right-most keys
            w = chosen "middle" key of the split node

        if (currentNode is not the root node):
            insert w in its proper location in parent p of currentNode
            if (p does not overflow):
                done = true
            else:
                currentNode = p
    while (!done && currentNode is not the root node)

    if (!done):
        create a new root node with w as its only key
        newRoot.left = ls
        newRoot.right = rs
    return
```

**Still on insertion (3 Common Cases):**
The condition that all leaves must be on the same level forces a characteristic behavior of B-trees: B-trees are not allowed to grow at their leaves; instead they are forced to grow at the root.

When inserting into a B-tree, a value is inserted directly into a leaf. This leads to three common situations:

1. **Case 1: A key is placed into a leaf that still has room.**
   Simply insert the key into its sorted position in the leaf. *(Example: insert `7` into `[5 | 8]`)*

```mermaid
flowchart LR
    subgraph Before["Before"]
        direction TB
        R1["12"] --> L1["5 | 8"]
        R1 --> RR1["13 | 15"]
    end
    subgraph After["After inserting 7"]
        direction TB
        R2["12"] --> L2["5 | 7 | 8"]
        R2 --> RR2["13 | 15"]
    end
    Before --> After
```

2. **Case 2: The leaf in which a key is to be placed is full.**
   Split the leaf and promote the middle key to the parent. *(Example: insert `6` into `[2 | 5 | 7 | 8]`)*

```mermaid
flowchart LR
    subgraph Before["Before"]
        direction TB
        R1["12"] --> L1["2 | 5 | 7 | 8"]
        R1 --> RR1["13 | 15"]
    end
    subgraph After["After inserting 6"]
        direction TB
        R2["6 | 12"] --> C1["2 | 5"]
        R2 --> C2["7 | 8"]
        R2 --> C3["13 | 15"]
    end
    Before --> After
```

3. **Case 3: The root of the B-tree is full.**
   Splitting propagates up to the full root, which splits and creates a new root, increasing the tree height by 1. *(Example: insert `13` when root `[6 | 12 | 20 | 30]` and leaf `[14 | 15 | 18 | 19]` are both full — `15` becomes the new root)*

```mermaid
flowchart TD
    R["15"] --> I1["6 | 12"]
    R --> I2["20 | 30"]
    I1 --> L1["2 | 3 | 4 | 5"]
    I1 --> L2["7 | 8 | 10 | 11"]
    I1 --> L3["13 | 14"]
    I2 --> L4["18 | 19"]
    I2 --> L5["21 | 23 | 25 | 28"]
    I2 --> L6["31 | 33 | 34 | 35"]
```

#### Take Home (B-Trees)

1. Construct a B-tree of order 3 by inserting numbers from 1 to 10.
2. Construct a B-tree of degree 4 by inserting the following numbers: `12, 22, 42, 53, 64, 75, 80, 28, 41, 1, 21`.
3. Construct a B-tree of degree 4 by inserting the following numbers: `10, 20, 40, 50, 60, 70, 80, 30, 35`.

#### Why B-Trees?

- Large databases have historically been kept on disk drives. The time to read a record on a disk drive far exceeds the time needed to compare keys once the record is available.
- A disk access is very expensive compared to a typical computer instruction (mechanical limitations) — one disk access is worth about 200,000 instructions. Thus, when data is too large to fit in main memory, the number of disk accesses becomes important.
- Many algorithms and data structures that are efficient for manipulating data in primary memory are not efficient for manipulating large data in secondary memory because they do not minimize the number of disk accesses.
- For example, AVL trees are not suitable for representing huge tables residing in secondary memory.
- The height of an AVL tree increases, and hence the number of disk accesses required to access a particular record increases, as the number of records increases.

#### Characteristics
1. Balanced
2. Self-balancing
3. Multiple keys per node
4. Ordered
5. Efficient for large datasets

#### Advantages
- Keys in sorted order
- Hierarchical index
- Faster insertions and deletions
- Balanced index with a recursive algorithm

#### Disadvantages
- More complex to implement and maintain than binary search trees (splitting, merging, and borrowing keys on insert/delete).
- Extra space overhead (internal fragmentation) since nodes can be as little as half full.
- Less efficient for **range queries / sequential scans** than B+ trees because data pointers are stored in both internal and leaf nodes, requiring tree traversal rather than a simple leaf scan.
- Lower branching factor than B+ trees (since internal nodes also hold data pointers), which can slightly increase tree height.

#### Applications
- DBMS
- File systems
- Data storage systems
- Caching and memory management
- Multilevel indexing


#### More on Why B-Trees

B-trees are suitable for representing huge tables residing in secondary memory because:
1. With a large branching factor $m$, the height of a B-tree is low, resulting in fewer disk accesses.
   - **Note:** As $m$ increases, the amount of computation at each node increases; however, this cost is negligible compared to hard-drive accesses.
2. The branching factor can be chosen such that a node corresponds to a block of secondary memory.
3. The most common data structure used for database indices is the B-tree. An **index** is any data structure that takes as input a property (e.g. a value for a specific field), called the search key, and *quickly* finds all records with that property.

### B+ Trees

A **B+ Tree** eliminates the drawback of using a B-tree for indexing by **storing data pointers (satellite data) only at the leaf nodes** of the tree. Thus, the structure of leaf nodes is different from internal nodes:
- **Internal nodes** only hold keys and child pointers, acting as **routers** to the correct leaf node (which allows more keys per internal node and a shallower tree).
- **Leaf nodes** store **all key values along with their corresponding data pointers** (to the record or disk block) and are **linked together in a doubly-linked list** for fast sequential and range scans.

Notice that some keys appear duplicated (like `2`, `4`, and `5` below). This is because internal nodes cannot hold satellite data, so every key/value pair must still exist in the leaf level.

```mermaid
flowchart TD
    R["5"] --> I1["3"]
    R --> I2["7"]
    I1 --> I3["2"]
    I1 --> I4["4"]
    I2 --> I5["6"]
    I2 --> I6["8 | 9"]
    I3 --> L1["1*"]
    I3 --> L2["2*"]
    I4 --> L3["3*"]
    I4 --> L4["4*"]
    I5 --> L5["5*"]
    I5 --> L6["6*"]
    I6 --> L7["7*"]
    I6 --> L8["8*"]
    I6 --> L9["9* | 10*"]
    L1 <--> L2 <--> L3 <--> L4 <--> L5 <--> L6 <--> L7 <--> L8 <--> L9
```

#### Insertion in a B+ Tree (Degree 3 Example)

Key rule:
- **Splitting a leaf node:** **Copy-up** the first key of the new right leaf into the parent (so the key remains in the leaf with its data pointer).
- **Splitting an internal node:** **Push-up (promote)** the middle key into the parent (do *not* keep a duplicate in the split internal nodes).

Inserting `1, 2, 3, 4, 5` into an empty B+ tree of degree 3:

```mermaid
flowchart TB
    subgraph S1["1. Insert 1 and 2"]
        A1["1* | 2*"]
    end
    subgraph S2["2. Insert 3 (leaf split, copy-up 2)"]
        B1["2"] --> B2["1*"]
        B1 --> B3["2* | 3*"]
        B2 <--> B3
    end
    subgraph S3["3. Insert 4 (leaf split, copy-up 3)"]
        C1["2 | 3"] --> C2["1*"]
        C1 --> C3["2*"]
        C1 --> C4["3* | 4*"]
        C2 <--> C3 <--> C4
    end
    subgraph S4["4. Insert 5 (leaf split copy-up 4, then internal split promote 3)"]
        D1["3"] --> D2["2"]
        D1 --> D3["4"]
        D2 --> D4["1*"]
        D2 --> D5["2*"]
        D3 --> D6["3*"]
        D3 --> D7["4* | 5*"]
        D4 <--> D5 <--> D6 <--> D7
    end
```

Continuing with keys `6` through `10` produces the full B+ tree shown above.

#### B-Tree vs B+ Tree (Comparison)

| Feature | B-Tree | B+ Tree |
| --- | --- | --- |
| **Data storage** | Stored in both internal and leaf nodes. | Stored **only in leaf nodes**; internal nodes store routing keys only. |
| **Duplicate keys** | No duplicate keys. | Internal routing keys are duplicated in the leaves. |
| **Leaf linkage** | Leaves are not linked. | Leaves are linked in a **doubly-linked list**. |
| **Search time** | Can finish early at an internal node (variable path length). | Always ends at a leaf node (consistent path length). |
| **Range queries / sequential access** | Slower (requires traversing back up and down the tree). | Very fast (find start leaf, then follow leaf links). |
| **Branching factor / height** | Smaller branching factor (internal nodes hold data pointers). | Higher branching factor (more keys fit in each internal node $\Rightarrow$ shorter tree). |
| **Deletion** | More complex when deleting from an internal node. | Simpler because all actual records reside in leaves. |

- **B+ Tree advantages over B-Tree:** Faster range queries and full scans, higher fan-out (fewer disk I/Os), simpler deletion.
- **B-Tree advantages over B+ Tree:** No key duplication (slightly less key storage), and a point lookup can terminate early if the key is found near the root.

#### Indexing in Databases

```mermaid
flowchart LR
    subgraph Root["Root Node"]
        R["Search Key | Pointer<br/>Alice | 1102<br/>Bob | 1103<br/>Christie | 1104"]
    end
    subgraph Intermediate["Intermediate Nodes"]
        I1["1102<br/>Search Key | Pointer<br/>Alice | 1202<br/>Ben | 1203<br/>Bethany | 1204"]
        I2["1103<br/>Search Key | Pointer<br/>Billie | 1500<br/>Bob | 1501<br/>Charlie | 1502"]
    end
    subgraph Leaves["Leaf Nodes"]
        L1["1202<br/>Search Key | Attr<br/>Alice | ...<br/>Adrian | ..."]
        L2["1203<br/>Search Key | Attr<br/>Ben | ...<br/>Benjamin | ..."]
        L3["1204<br/>Search Key | Attr<br/>Bethany | ...<br/>Betty | ..."]
    end
    R -- "1102" --> I1
    R -- "1103" --> I2
    I1 -- "1202" --> L1
    I1 -- "1203" --> L2
    I1 -- "1204" --> L3
```
%%Lecture 5%%
## Heaps

A **Binary Heap** is a specialized tree-based data structure that satisfies two fundamental properties:
1. **Shape Property (Complete Binary Tree):** Every level is completely filled except possibly the last level, which is filled from **left to right**. Because it is complete, its height is strictly:
   $$h = \lfloor \log_2 n \rfloor$$
2. **Heap Ordering Property:** Every parent node obeys a fixed ordering relationship with its children (either $\ge$ for a Max-Heap or $\le$ for a Min-Heap). Data does **not** need to be completely sorted to be useful for priority access.

```mermaid
flowchart LR
    subgraph Complete["Complete Binary Tree (Valid Heap Shape)"]
        direction TB
        C1((" ")) --- C2((" "))
        C1 --- C3((" "))
        C2 --- C4((" "))
        C2 --- C5((" "))
        C3 --- C6((" "))
    end
    subgraph Incomplete["Incomplete Binary Tree (Invalid: gap at left child)"]
        direction TB
        I1((" ")) --- I2((" "))
        I1 --- I3((" "))
        I2 --- I4((" "))
        I2 -.- IX(("X"))
        I3 --- I5((" "))
        I3 --- I6((" "))
    end
```

### Types of Heaps

#### Max-Heap
- Every parent node contains a value **greater than or equal to** its child nodes.
- The **root** always holds the **maximum** element.
- The last leaf node can be alone.

```mermaid
flowchart TD
    R(("100")) --> L(("70"))
    R --> RR(("80"))
    L --> LL(("20"))
    L --> LR(("30"))
    RR --> RL(("20"))
    RR --> RRR(("50"))
```

**Max-Heap Applications:**
- Selecting the highest-priority task.
- Retrieving the largest element efficiently.
- CPU scheduling based on numerical priority.
- Heap Sort in ascending order.

#### Min-Heap
- Every parent node contains a value **smaller than or equal to** its child nodes.
- The **root** always holds the **minimum** element.
- The last leaf node can be alone.

```mermaid
flowchart TD
    R(("10")) --> L(("14"))
    R --> RR(("17"))
    L --> LL(("20"))
    L --> LR(("30"))
    RR --> RL(("21"))
    RR --> RRR(("44"))
```

**Min-Heap Applications:**
- Dijkstra's shortest-path algorithm.
- Prim's minimum spanning tree algorithm.
- Event-driven simulations.
- Scheduling tasks according to the earliest deadline.
- Retrieving the smallest element efficiently.

### Heap vs Binary Search Tree (BST)

| Feature | Binary Search Tree | Binary Heap |
| --- | --- | --- |
| **Must be complete** | No | Yes |
| **Ordering** | Left and right subtrees ($L < \text{root} < R$) | Parent-child relationship only |
| **Root element** | Not necessarily extreme | Maximum (Max-Heap) or minimum (Min-Heap) |
| **Searching for an arbitrary key** | $O(h)$, where $h$ is tree height | $O(n)$ worst case |
| **Typical memory representation** | Linked nodes | Array |
| **Inorder traversal produces sorted data** | Yes | Not necessarily |
| **Primary purpose** | Searching and ordered data management | Priority management |
| **Balancing rotations** | Used in balanced BST variants (e.g. AVL) | Not required |

### Memory Representation (Array Representation)

Because a binary heap is a complete binary tree, it is stored compactly in an **array** in **level-order** (top-to-bottom, left-to-right), with no gaps.

```mermaid
flowchart TD
    A0(("90 [0]")) --- A1(("70 [1]"))
    A0 --- A2(("80 [2]"))
    A1 --- A3(("20 [3]"))
    A1 --- A4(("40 [4]"))
    A2 --- A5(("50 [5]"))
    A2 --- A6(("60 [6]"))
```

Array representation: `[90, 70, 80, 20, 40, 50, 60]` (indices `0` to `6`).

**Mathematical relationships (0-based indexing, node at index $i$, heap size $n$):**

| Relationship | Formula |
| --- | --- |
| **Root** | $0$ |
| **Left child** | $2i + 1$ |
| **Right child** | $2i + 2$ |
| **Parent** | $\lfloor (i - 1) / 2 \rfloor$ |
| **Last non-leaf node** | $\lfloor n / 2 \rfloor - 1$ |
| **Last node** | $n - 1$ |

**Advantages of Array Representation:**
- No memory overhead associated with pointers.
- Constant-time $O(1)$ access to parents and children through simple arithmetic.
- Better CPU cache performance (contiguous memory).

### Operations on a Heap

Core operations on a Max-Heap (Min-Heap is symmetric with comparisons reversed):
1. **Finding Maximum (Peek):** Return the root (`heap[0]`) in $O(1)$ time.
2. **Insertion (Heapify-Up / Sift-Up):**
   - **Step 1:** Insert the new node as the last leaf (from left to right, i.e., append to array).
   - **Step 2:** Compare the new node's value with its parent.
   - **Step 3:** If the new node is greater than its parent (Max-Heap; or smaller for Min-Heap), swap them.
   - **Step 4:** Repeat Steps 2–3 until the new node is less than or equal to its parent or reaches the root.

| Case (Insertion) | Complexity |
| --- | --- |
| **Best case** | $O(1)$ |
| **Worst case** | $O(\log n)$ |
| **Auxiliary space (iterative)** | $O(1)$ |

*Example: Insert `85` into Max-Heap `[90, 89, 70, 36, 75, 63, 65, 21, 18, 15]`*
- Append `85` as right child of `75` $\rightarrow$ `85 > 75`, swap $\rightarrow$ compare `85` with new parent `89` $\rightarrow$ `85 < 89`, stop.

```mermaid
flowchart TD
    R(("90")) --- L(("89"))
    R --- RR(("70"))
    L --- LL(("36"))
    L --- LR(("85"))
    RR --- RL(("63"))
    RR --- RRR(("65"))
    LL --- LLL(("21"))
    LL --- LLR(("18"))
    LR --- LRL(("15"))
    LR --- LRR(("75"))
```

3. **Deletion of Root (Extract Max / Heapify-Down / Sift-Down):**
   - Deleting the **last node** is trivial ($O(1)$) because it does not violate the heap property.
   - Deleting the **root node** disturbs the heap property and takes $O(\log n)$:
     - **Step 1:** Swap the root node with the last node in the heap.
     - **Step 2:** Delete the last node (the old root).
     - **Step 3:** Compare the new root with its left and right children.
     - **Step 4:** If the root is smaller than its **larger** child (Max-Heap; or larger than its **smaller** child in Min-Heap), swap the root with that child.
     - **Step 5:** Repeat down the tree until the node is larger than both children (or becomes a leaf).
   - **Why replace the root with the last element?** Removing the last element preserves the **complete binary tree** shape without leaving holes.
   - **Why swap with the larger child in a Max-Heap?** Promoting the larger child guarantees the new parent is $\ge$ both children, preserving the Max-Heap property.

### Heapification

- **Heapify-Up (Sift-Up):** Moves an element upward toward the root (used after **insertion**).
- **Heapify-Down (Sift-Down):** Moves an element downward toward the leaves (used after **root deletion** and in **bottom-up heap construction**).

**Pseudocode for `Max-Heapify-Down(A, n, i)`:**

```text
MaxHeapifyDown(A, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and A[left] > A[largest]:
        largest = left
    if right < n and A[right] > A[largest]:
        largest = right

    if largest != i:
        swap A[i] and A[largest]
        MaxHeapifyDown(A, n, largest)
```

### Building a Heap from an Unordered Array

- **Top-down approach (repeated insertion):** Insert elements one by one using Heapify-Up $\rightarrow O(n \log n)$.
- **Bottom-up approach (Floyd's algorithm):** Start from the last non-leaf node at index $\lfloor n / 2 \rfloor - 1$ and call `Heapify-Down` going backward down to index `0` $\rightarrow O(n)$ time.

*Example: Build a Max-Heap from `[10, 40, 30, 60, 90, 70, 20]` ($n = 7$):*
- Last non-leaf node: $\lfloor 7 / 2 \rfloor - 1 = 2$.
- Heapify index `2` (`30` swaps with `70`), then index `1` (`40` swaps with `90`), then index `0` (`10` swaps with `90`, then with `60`).
- Final array: `[90, 60, 70, 10, 40, 30, 20]`.

```mermaid
flowchart LR
    subgraph Before["Original: [10, 40, 30, 60, 90, 70, 20]"]
        direction TB
        B0(("10")) --- B1(("40"))
        B0 --- B2(("30"))
        B1 --- B3(("60"))
        B1 --- B4(("90"))
        B2 --- B5(("70"))
        B2 --- B6(("20"))
    end
    subgraph After["Max-Heap: [90, 60, 70, 10, 40, 30, 20]"]
        direction TB
        A0(("90")) --- A1(("60"))
        A0 --- A2(("70"))
        A1 --- A3(("10"))
        A1 --- A4(("40"))
        A2 --- A5(("30"))
        A2 --- A6(("20"))
    end
    Before --> After
```

**Python Implementation of a Max-Heap:**

```python
class MaxHeap:
    def __init__(self, items=None):
        self.heap = list(items) if items else []
        for i in range(len(self.heap) // 2 - 1, -1, -1):
            self._heapify_down(i)

    def peek(self):
        return self.heap[0] if self.heap else None

    def insert(self, value):
        self.heap.append(value)
        self._heapify_up(len(self.heap) - 1)

    def extract_max(self):
        if not self.heap:
            return None
        if len(self.heap) == 1:
            return self.heap.pop()
        max_val = self.heap[0]
        self.heap[0] = self.heap.pop()
        self._heapify_down(0)
        return max_val

    def _heapify_up(self, i):
        while i > 0:
            parent = (i - 1) // 2
            if self.heap[i] > self.heap[parent]:
                self.heap[i], self.heap[parent] = self.heap[parent], self.heap[i]
                i = parent
            else:
                break

    def _heapify_down(self, i):
        n = len(self.heap)
        while True:
            largest = i
            left = 2 * i + 1
            right = 2 * i + 2
            if left < n and self.heap[left] > self.heap[largest]:
                largest = left
            if right < n and self.heap[right] > self.heap[largest]:
                largest = right
            if largest != i:
                self.heap[i], self.heap[largest] = self.heap[largest], self.heap[i]
                i = largest
            else:
                break
```

### Priority Queue and Heap

In an ordinary FIFO queue, elements are processed strictly by arrival order ($A \rightarrow B \rightarrow C \rightarrow D \rightarrow E$). In a **Max-Priority Queue**, elements are processed by highest priority first (e.g., patients with priorities `A:2, B:5, C:1, D:10, E:7` are processed as $D \rightarrow E \rightarrow B \rightarrow A \rightarrow C$).

**Difference between a Priority Queue and a Heap:**

| Priority Queue | Heap |
| --- | --- |
| Abstract data type (ADT) | Concrete data structure |
| Defines priority-based processing | Maintains heap ordering |
| Can have different implementations | Commonly implemented with an array |
| Describes behavior | Describes organization |

**Why use a Heap to implement a Priority Queue?**

| Implementation | Insertion | Peek maximum | Extract maximum |
| --- | --- | --- | --- |
| Unsorted array | $O(1)$ | $O(n)$ | $O(n)$ |
| Sorted array | $O(n)$ | $O(1)$ | $O(1)$ |
| **Binary Max-Heap** | **$O(\log n)$** | **$O(1)$** | **$O(\log n)$** |

### Heap Sort

**Algorithm (Ascending Order using a Max-Heap):**
1. Convert the unordered array into a Max-Heap (bottom-up, $O(n)$).
2. Swap the root element (maximum) with the last element of the active heap.
3. Reduce the active heap size by 1.
4. Restore the heap property using `Heapify-Down` on the root.
5. Repeat Steps 2–4 until only 1 element remains in the active heap.
6. Each extraction places the largest remaining element into its final sorted position at the end of the array.

- **Time complexity:** $O(n \log n)$ in best, average, and worst cases.
- **Space complexity:** $O(1)$ auxiliary space (in-place).
- **Stability:** Not stable.
- *Practice example:* Sort `[4, 10, 3, 5, 1]` in ascending order $\rightarrow$ Build Max-Heap `[10, 5, 3, 4, 1]` $\rightarrow$ repeatedly extract max $\rightarrow$ `[1, 3, 4, 5, 10]`.

### Real-World Applications of Heaps

- Hospital emergency triage systems
- Operating systems and CPU scheduling
- GPS navigation and shortest-path algorithms (Dijkstra's)
- Computer networks (packet scheduling, routing)
- Financial technology and trading systems (order books)
- Finding the Top $K$ elements *(e.g., finding the top 10 scores out of 50,000 students in $O(n \log k)$ using a size-$k$ Min-Heap without sorting all 50,000)*
- Event-driven simulations

### Advantages and Disadvantages of Heaps

| Advantages | Disadvantages |
| --- | --- |
| Constant-time $O(1)$ access to the highest-priority element | Inefficient $O(n)$ searching for arbitrary elements |
| Efficient $O(\log n)$ insertion and extraction | Elements are not completely sorted |
| Compact array representation | Inefficient merging of ordinary binary heaps compared with specialized mergeable heaps |
| No need for balancing rotations | No direct efficient access to arbitrary ranks |
| Linear-time $O(n)$ bottom-up construction | Heap Sort is not stable |
| Excellent for priority queues | Equal-priority elements do not automatically preserve arrival order |

### Common Misconceptions About Heaps

1. **Every binary tree is a heap** — False; a heap must be *complete* and satisfy the *heap ordering property*.
2. **A heap is a sorted data structure** — False; it is only partially ordered (parent vs children).
3. **The root of every heap is the largest element** — False; only in a Max-Heap (in a Min-Heap it is the smallest).
4. **Heapify and Heap Sort are the same operation** — False; Heapify restores the heap property at a node, while Heap Sort repeatedly extracts the root to sort an array.
5. **Building a heap always takes $O(n \log n)$ time** — False; bottom-up construction takes $O(n)$ time.
6. **All elements in the left subtree must be smaller than those in the right subtree** — False; that is a BST property, not a heap property.
7. **A heap data structure is the same as heap memory** — False; heap memory is a region of RAM for dynamic allocation, unrelated to the binary heap data structure.

### Exercises (Heaps)

- [ ] Construct a Max-Heap by inserting sequentially: `35, 20, 50, 10, 60, 40, 70`.
- [ ] Construct a Min-Heap by inserting sequentially: `35, 20, 50, 10, 60, 40, 70`.
- [ ] Given the Max-Heap `[95, 80, 70, 60, 50, 40, 30]`, delete its root and show the resulting heap.
- [ ] How many leaf nodes are present in a binary heap containing 15 elements? *(Answer: $\lceil 15/2 \rceil = 8$)*

%%Lecture 6 (09/12/26)%%
## Graphs

A **Graph** is a **non-linear** data structure consisting of a finite set of **vertices (nodes)** and a set of **edges (links)** that connect pairs of vertices:

$$G = (V, E)$$

- $V$ is the set of vertices (nodes).
- $E$ is the set of edges connecting pairs of vertices $(u, v)$.
- Unlike **trees** (which are connected, acyclic graphs with a strict root-to-leaf hierarchy), graphs can have **cycles**, **multiple paths** between nodes, **self-loops**, and **disconnected** components.

### Core Terminology

- **Vertex (Node):** A fundamental entity in the graph.
- **Edge:** A connection between two vertices $(u, v)$.
- **Adjacent vertices:** Two vertices directly connected by an edge.
- **Loop (Self-loop):** A self-referential edge that connects a vertex to itself ($v \to v$).
- **Weight:** A numerical value (cost, distance, capacity) assigned to an edge. Weights can be **negative** — note that some algorithms (such as **Dijkstra's shortest-path algorithm**) do **not** work with negative weights, whereas others (such as **Bellman-Ford**) do.
- **Degree:** The number of edges incident to a vertex.
  - In an **undirected graph**, $\deg(v)$ is the total number of edges connected to $v$ (a self-loop contributes 2).
  - In a **directed graph**, each vertex has an **in-degree** (number of incoming edges) and an **out-degree** (number of outgoing edges).
- **Path:** A sequence of vertices and edges leading from one vertex to another ($v_0 \to v_1 \to \dots \to v_k$).
- **Simple Path:** A path in which **no vertex is repeated**.
- **Cycle:** A path where the **starting vertex is the same as the ending vertex** ($v_0 = v_k$).
- **Simple Cycle:** A cycle with **no repeated vertices** other than the starting and ending vertex.
- **Connected Graph:** An undirected graph in which there is a path between every pair of vertices (otherwise **disconnected**). For directed graphs, **strongly connected** means every vertex is reachable from every other vertex in both directions.

### Types of Graphs

```mermaid
flowchart LR
    subgraph Undirected["Undirected Graph"]
        U1(("A")) --- U2(("B"))
        U2 --- U3(("C"))
        U3 --- U1
    end
    subgraph Directed["Directed Graph (Digraph)"]
        D1(("A")) --> D2(("B"))
        D2 --> D3(("C"))
        D1 --> D3
    end
    subgraph Weighted["Weighted Graph"]
        W1(("A")) -- "4" --> W2(("B"))
        W2 -- "-2" --> W3(("C"))
        W1 -- "7" --> W3
    end
```

- **Undirected Graph:** Edges have no direction — $(u, v)$ is the same as $(v, u)$.
- **Directed Graph (Digraph):** Edges have a direction — $(u \to v)$ does not imply $(v \to u)$.
- **Weighted vs. Unweighted Graph:** Weighted graphs assign numerical values to edges; unweighted graphs treat all edges equally.
- **Complete Graph ($K_n$):** Every pair of distinct vertices is directly connected by an edge.
  - Undirected complete graph has $\frac{n(n - 1)}{2}$ edges.
  - Directed complete graph has $n(n - 1)$ edges.
- **Directed Acyclic Graph (DAG[^2]):** A directed graph with **no cycles**.
  - **Uses of DAGs:** Setting **precedence and dependencies** in algorithms — e.g., task scheduling, build systems, course prerequisites, compiler expression graphs, and version control histories.
- **Sparse vs. Dense Graph:**
  - **Sparse Graph:** Has relatively few edges compared to the maximum possible ($|E| \ll |V|^2$, often $|E| = O(|V|)$). Best represented with an **Adjacency List**.
  - **Dense Graph:** Has close to the maximum possible number of edges ($|E| \approx |V|^2$). Best represented with an **Adjacency Matrix**.

```mermaid
flowchart LR
    subgraph Complete["Complete Graph (K4)"]
        K1(("1")) --- K2(("2"))
        K1 --- K3(("3"))
        K1 --- K4(("4"))
        K2 --- K3
        K2 --- K4
        K3 --- K4
    end
    subgraph DAG["DAG (Precedence / Dependencies)"]
        T1["A"] --> T2["B"]
        T1 --> T3["C"]
        T2 --> T4["D"]
        T3 --> T4
    end
```

### Representation of Graphs

Consider this undirected graph with 4 vertices (`0, 1, 2, 3`):

```mermaid
flowchart LR
    V0(("0")) --- V1(("1"))
    V0 --- V2(("2"))
    V1 --- V2
    V2 --- V3(("3"))
```

#### 1. Adjacency Matrix (2D Array)

A $|V| \times |V|$ 2D array `M` where `M[u][v] = 1` (or edge weight) if an edge exists between `u` and `v`, and `0` (or `∞`) otherwise. For an undirected graph, the matrix is symmetric.

|   | **0** | **1** | **2** | **3** |
| - | ----- | ----- | ----- | ----- |
| **0** | 0 | 1 | 1 | 0 |
| **1** | 1 | 0 | 1 | 0 |
| **2** | 1 | 1 | 0 | 1 |
| **3** | 0 | 0 | 1 | 0 |

#### 2. Adjacency List

An array (or dictionary) of lists where each vertex stores a list of its adjacent neighbors (or `(neighbor, weight)` pairs for weighted graphs):

```text
0 -> [1, 2]
1 -> [0, 2]
2 -> [0, 1, 3]
3 -> [2]
```

#### Adjacency Matrix vs. Adjacency List

| Feature | Adjacency Matrix | Adjacency List |
| --- | --- | --- |
| **Space complexity** | $O(V^2)$ | $O(V + E)$ |
| **Check if edge $(u, v)$ exists** | $O(1)$ | $O(\deg(u))$ |
| **Find all neighbors of $u$** | $O(V)$ | $O(\deg(u))$ |
| **Add an edge** | $O(1)$ | $O(1)$ |
| **Remove an edge** | $O(1)$ | $O(\deg(u))$ |
| **Add a vertex** | $O(V^2)$ (resize matrix) | $O(1)$ |
| **Best suited for** | **Dense graphs**, fast edge lookups | **Sparse graphs**, graph traversals |

### Traversal of Graphs

Graph traversal visits all reachable vertices systematically while keeping track of a **`visited`** set so cycles do not cause infinite loops.

#### Breadth-First Search (BFS)

- Explores the graph **level by level** (all immediate neighbors first, then their neighbors).
- Uses a **Queue (FIFO)**.
- Guarantees the **shortest path** (fewest edges) in an **unweighted** graph.
- **Time complexity:** $O(V + E)$ with adjacency list ($O(V^2)$ with adjacency matrix).
- **Space complexity:** $O(V)$.

```python
from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order
```

#### Depth-First Search (DFS)

- Explores **as deep as possible** along each branch before backtracking.
- Uses a **Stack (LIFO)** or **Recursion** (call stack).
- Useful for cycle detection, connected components, pathfinding, and topological sorting.
- **Time complexity:** $O(V + E)$ with adjacency list ($O(V^2)$ with adjacency matrix).
- **Space complexity:** $O(V)$.

```python
def dfs(graph, start, visited=None, order=None):
    if visited is None:
        visited = set()
        order = []
    visited.add(start)
    order.append(start)

    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited, order)
    return order
```

#### BFS vs. DFS

| Feature | BFS | DFS |
| --- | --- | --- |
| **Data structure** | Queue (FIFO) | Stack (LIFO) / Recursion |
| **Traversal pattern** | Level-by-level (wide) | Branch-by-branch (deep) |
| **Shortest path (unweighted)** | Yes | No |
| **Time complexity** | $O(V + E)$ | $O(V + E)$ |
| **Space complexity** | $O(V)$ (proportional to max width) | $O(V)$ (proportional to max depth) |
| **Common uses** | Shortest path, peer-to-peer networks, broadcasting | Cycle detection, topological sort, backtracking, maze solving |

### Topological Sort

**Topological sorting** produces a linear ordering of all vertices in a **DAG** such that for every directed edge $u \to v$, vertex $u$ appears **before** vertex $v$ in the ordering.

- A topological ordering exists **if and only if** the graph is a **DAG** (no cycles).
- A DAG can have **more than one** valid topological order.

**Example (Task / Course Prerequisites):**

```mermaid
flowchart LR
    A["CSC 101"] --> B["CSC 201"]
    A --> C["CSC 202"]
    B --> D["CSC 301"]
    C --> D
    D --> E["CSC 511"]
```

Valid topological orders: `CSC 101 → CSC 201 → CSC 202 → CSC 301 → CSC 511` or `CSC 101 → CSC 202 → CSC 201 → CSC 301 → CSC 511`.

**Kahn's Algorithm (BFS / In-Degree Approach) — $O(V + E)$:**
1. Compute the **in-degree** of every vertex.
2. Enqueue all vertices with **in-degree = 0**.
3. While the queue is not empty:
   - Dequeue vertex $u$ and append it to the result.
   - For each neighbor $v$ of $u$, decrement `in_degree[v]`.
   - If `in_degree[v]` becomes `0`, enqueue $v$.
4. If the result contains fewer than $|V|$ vertices, the graph contains a **cycle** (no topological sort exists).

```python
from collections import deque

def topological_sort(graph):
    in_degree = {u: 0 for u in graph}
    for u in graph:
        for v in graph[u]:
            in_degree[v] = in_degree.get(v, 0) + 1

    queue = deque([u for u, deg in in_degree.items() if deg == 0])
    order = []

    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)

    if len(order) != len(in_degree):
        raise ValueError("Graph contains a cycle; topological sort is not possible.")
    return order
```

*(Topological sort can also be implemented with **DFS** by pushing each vertex onto a stack after all its descendants have been visited, then reversing the stack.)*

### Applications of Graphs

- **Maps, routes, and navigation:** Modeling road networks and finding shortest paths (GPS, Google Maps).
- **Social networks:** Representing users as vertices and friendships/follows as edges.
- **Computer networks & internet:** Modeling routers, network topologies, and packet routing.
- **Task scheduling & dependency resolution:** Using DAGs and topological sort for build tools, package managers, and course prerequisites.
- **Web crawling & search engines:** Modeling web pages and hyperlinks (e.g., PageRank).
- **Recommendation systems:** Modeling relationships between users and items.

### Advantages and Disadvantages of Graphs

| Advantages | Disadvantages |
| --- | --- |
| Models complex many-to-many relationships naturally | Higher memory overhead (especially adjacency matrices for sparse graphs) |
| Supports powerful algorithms (shortest paths, MST, topological sort, flows) | More complex to implement and debug than linear structures or trees |
| Flexible: can represent directed, undirected, weighted, and cyclic data | Cycles require explicit visited tracking to prevent infinite loops |

### Exercises (Graphs)

- [ ] Given a directed graph with 5 vertices, represent it using both an **Adjacency Matrix** and an **Adjacency List**, and compare the memory used.
- [ ] Trace **BFS** and **DFS** starting from vertex `0` on a graph of your choice and list the visitation order.
- [ ] Perform a **topological sort** (using Kahn's algorithm) on a DAG representing 5–6 prerequisite courses, and show what happens if you introduce a cycle.
- [ ] Explain why **Dijkstra's algorithm** fails on graphs with negative edge weights.

[^2]: Directed Acyclic Graph


[^1]: Stacks are Last In First Out (LIFO) Data structures, they have the following operations: push adds an element to the top of the stack, pop removes an element from  the top of the stack. An application of stacks include undo function in word processors.