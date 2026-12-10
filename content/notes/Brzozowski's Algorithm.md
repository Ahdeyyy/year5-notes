---
tags:
  - 500L
  - school
  - csc513
start date: 2026-12-10
context: school
importance: important
status: complete
Folders:
  - 500L
  - School
  - 1st-semester
ai_generated: true
publish: true
---

# Brzozowski's Algorithm (`NFA or DFA → Minimal DFA`)

> **Course note:** [[CSC 513 COMPILER CONSTRUCTION II#Automating Scanner construction]]
> **Pipeline:** [[Thompson's Construction Algorithm]] → [[Subset Construction Algorithm]] → **Brzozowski's Algorithm** *(or directly from NFA! Alternative: [[Hopcroft's Algorithm]])*

## Core Idea

**Brzozowski's Algorithm** minimizes any DFA — or even an **NFA directly** — without partition refinement. It simply applies **Reverse + Subset Construction twice**:

$$\text{MinDFA}(M) = \text{Det}\Big(\text{Rev}\big(\text{Det}(\text{Rev}(M))\big)\Big)$$

where:
- **$\text{Rev}(M)$** reverses an automaton:
  1. Flip the direction of every transition arrow.
  2. Make all old **accepting** states the new **start** states.
  3. Make the old **start** state the new **accepting** state.
- **$\text{Det}(N)$** runs standard [[Subset Construction Algorithm]], keeping **only reachable** states.

```mermaid
flowchart LR
    M["Original NFA or DFA (M)"] -->|"1. Reverse"| MR["NFA for L^R"]
    MR -->|"2. Subset Construction (reachable only)"| D1["DFA for L^R"]
    D1 -->|"3. Reverse"| D1R["NFA for L"]
    D1R -->|"4. Subset Construction (reachable only)"| D2["Minimal DFA for L"]
```

### Why Does This Work?
- The first **Reverse + Determinize** merges all states with identical *future* behavior in $M$, producing a reachable DFA for the reversed language $L^R$.
- Reversing it again turns "all states reachable" into "all states pairwise distinguishable (no two states are equivalent)".
- The second **Determinize** (reachable only) produces a deterministic automaton where every state is both **reachable** and **pairwise distinguishable** — which by the **Myhill-Nerode Theorem** is guaranteed to be the **unique Minimal DFA**.

---

## Worked Examples

### Example 1: Minimizing a Redundant 4-State DFA for `(a|b)*b`

Consider this redundant 4-state DFA $M$ accepting all strings ending in `b` (`q0` is start; `q1` and `q3` are accepting):

```mermaid
flowchart LR
    start[Start] --> q0((q0))
    q0 -->|a| q2((q2))
    q2 -->|a| q0
    q0 -->|b| q1(((q1)))
    q2 -->|b| q3(((q3)))
    q1 -->|a| q2
    q3 -->|a| q0
    q1 -->|b| q3
    q3 -->|b| q1

    style start fill:none,stroke:none
```

#### Step 1: Reverse $M \to M^R$
- Flip all arrows; new **start states** = $\{q_1, q_3\}$; new **accepting state** = $\{q_0\}$.

```mermaid
flowchart LR
    s1[Start] --> q1((q1))
    s2[Start] --> q3((q3))
    q0(((q0))) -->|a| q2((q2))
    q2 -->|a| q0
    q1 -->|b| q0
    q3 -->|b| q2
    q2 -->|a| q1
    q0 -->|a| q3
    q3 -->|b| q1
    q1 -->|b| q3

    style s1 fill:none,stroke:none
    style s2 fill:none,stroke:none
```

#### Step 2: Determinize $M^R \to D_1$ (Reachable States Only)
- Start state $A = \{q_1, q_3\}$ (non-accepting, since $q_0 \notin A$):
  - On `a`: $\emptyset$
  - On `b`: $\{q_0, q_3\} \cup \{q_1, q_2\} = \{q_0, q_1, q_2, q_3\} = \mathbf{B}$ *(contains $q_0$ → Accepting!)*
- State $B = \{q_0, q_1, q_2, q_3\}$ (accepting):
  - On `a`: $\{q_0, q_1, q_2, q_3\} = \mathbf{B}$
  - On `b`: $\{q_0, q_1, q_2, q_3\} = \mathbf{B}$

```mermaid
flowchart LR
    start[Start] --> A(("A: {q1,q3}"))
    A -->|b| B((("B: {q0,q1,q2,q3}")))
    B -->|a, b| B

    style start fill:none,stroke:none
```
*(Notice $D_1$ accepts `b(a|b)*`, the exact reverse of `(a|b)*b`.)*

#### Step 3: Reverse $D_1 \to D_1^R$
- Flip all arrows; new **start state** = $\{B\}$; new **accepting state** = $\{A\}$.

```mermaid
flowchart LR
    start[Start] --> B((B))
    B -->|a, b| B
    B -->|b| A(((A)))

    style start fill:none,stroke:none
```

#### Step 4: Determinize $D_1^R \to D_2$ (Minimal DFA!)
- Start state $X = \{B\}$ (non-accepting):
  - On `a`: $\{B\} = X$
  - On `b`: $\{A, B\} = \mathbf{Y}$ *(contains $A$ → Accepting!)*
- State $Y = \{A, B\}$ (accepting):
  - On `a`: $\emptyset \cup \{B\} = \{B\} = \mathbf{X}$
  - On `b`: $\emptyset \cup \{A, B\} = \{A, B\} = \mathbf{Y}$

```mermaid
flowchart LR
    start[Start] --> X(("X: {B}"))
    X -->|a| X
    X -->|b| Y((("Y: {A, B}")))
    Y -->|a| X
    Y -->|b| Y

    style start fill:none,stroke:none
```

**Result:** The redundant 4-state DFA collapsed directly into the **2-state Minimal DFA** for `(a|b)*b`.

---

### Example 2: Running Brzozowski Directly on an NFA for `(a|b)*a`

Unlike [[Hopcroft's Algorithm]], Brzozowski can take an **NFA directly**!

**Original NFA $N$:**

```mermaid
flowchart LR
    start[Start] --> q0((q0))
    q0 -->|a, b| q0
    q0 -->|a| q1(((q1)))

    style start fill:none,stroke:none
```

1. **Reverse $N \to N^R$:** start = $\{q_1\}$, accept = $\{q_0\}$; transitions: `q1 --a--> q0`, `q0 --a,b--> q0`.
2. **Determinize $N^R \to D_1$:**
   - $A = \{q_1\}$ (non-accept): `a → {q0} = B`
   - $B = \{q_0\}$ (accept): `a → B`, `b → B`
3. **Reverse $D_1 \to D_1^R$:** start = $\{B\}$, accept = $\{A\}$; transitions: `B --a--> {A, B}`, `B --b--> {B}`.
4. **Determinize $D_1^R \to D_2$ (Minimal DFA!):**
   - $X = \{B\}$ (non-accept): `a → {A, B} = Y`, `b → {B} = X`
   - $Y = \{A, B\}$ (accept): `a → {A, B} = Y`, `b → {B} = X`

```mermaid
flowchart LR
    start[Start] --> X(("X: {B}"))
    X -->|b| X
    X -->|a| Y((("Y: {A, B}")))
    Y -->|b| X
    Y -->|a| Y

    style start fill:none,stroke:none
```

---

## Brzozowski vs. Hopcroft

| Feature | [[Brzozowski's Algorithm]] | [[Hopcroft's Algorithm]] |
| :--- | :--- | :--- |
| **Accepts NFA directly?** | **Yes** | No (must determinize first) |
| **Worst-case time** | $O(2^n)$ (exponential worst case) | $O(\|\Sigma\| \cdot n \log n)$ (provably optimal) |
| **Implementation effort** | **Very easy** (reuse Subset Construction + Reverse) | Moderate (partition & worklist bookkeeping) |
| **Best suited for** | Small-to-medium NFAs/DFAs or quick implementations | Large DFAs where worst-case speed matters |
