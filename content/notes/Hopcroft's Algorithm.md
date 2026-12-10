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

# Hopcroft's Algorithm (`DFA → Minimal DFA`)

> **Course note:** [[CSC 513 COMPILER CONSTRUCTION II#Automating Scanner construction]]
> **Pipeline:** [[Thompson's Construction Algorithm]] → [[Subset Construction Algorithm]] → **Hopcroft's Algorithm** *(alternative: [[Brzozowski's Algorithm]])*

## Core Idea (Partition Refinement)

Two DFA states are **equivalent** if, for every possible future string, both accept or both reject. **Hopcroft's Algorithm** finds all equivalence classes in **$O(|\Sigma| \cdot n \log n)$** time by starting **optimistic** and splitting blocks whenever states disagree:

1. Start with 2 groups: **Accepting states** $F$ and **Non-accepting states** $Q \setminus F$.
2. Maintain a **Worklist** $W$ of "splitter" sets.
3. Pop a set $S$ from $W$. For each input symbol $c \in \Sigma$:
   - Compute $X = \{ q \in Q \mid \delta(q, c) \in S \}$ (all states that transition into $S$ on symbol $c$).
   - For every block $Y$ currently in the partition $P$:
     - If $Y$ is **partially** inside $X$ (both $Y \cap X \neq \emptyset$ and $Y \setminus X \neq \emptyset$), then states in $Y \cap X$ and $Y \setminus X$ behave differently on $c$.
     - **Split** $Y$ into $Y_1 = Y \cap X$ and $Y_2 = Y \setminus X$.
     - Update $W$:
       - If $Y \in W$: replace $Y$ with **both** $Y_1$ and $Y_2$.
       - Else: add only the **smaller** of $Y_1$ and $Y_2$ to $W$ *(the "process the smaller half" trick that guarantees $O(n \log n)$ time)*.
4. When $W$ is empty, every remaining block in $P$ becomes **one state** in the Minimal DFA.

### Algorithm
```text
P = { F, Q - F }
W = { F, Q - F }

while W is not empty:
    S = pop(W)
    for each c in Σ:
        X = { q in Q | δ(q, c) in S }
        for each Y in P where (Y ∩ X != ∅) and (Y - X != ∅):
            replace Y in P with (Y ∩ X) and (Y - X)
            if Y in W:
                replace Y in W with (Y ∩ X) and (Y - X)
            else:
                add the smaller of (Y ∩ X) and (Y - X) to W
```

---

## Worked Examples

### Example 1: Minimizing the `(a|b)*abb` DFA (5 States → 4 States)

Starting from the 5-state DFA produced by [[Subset Construction Algorithm]] (`s0..s4`, accepting = `{s4}`):

```mermaid
flowchart LR
    start[Start] --> s0((s0))
    s0 -->|a| s1((s1))
    s0 -->|b| s2((s2))
    s2 ~~~ s3((s3))
    s3 -->|b| s4(((s4)))

    s1 -->|a| s1
    s1 -->|b| s3
    s2 -->|a| s1
    s2 -->|b| s2
    s3 -->|a| s1
    s4 -->|a| s1
    s4 -->|b| s2

    style start fill:none,stroke:none
```

#### Step-by-Step Partition Refinement Table

| Step | Current Partition $P$ | Worklist $W$ (bold = popped $S$) | Popped $S$ | Split on `a` ($X_a = \delta^{-1}(S, a)$) | Split on `b` ($X_b = \delta^{-1}(S, b)$) |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **p0** | $\{s_4\},\ \{s_0, s_1, s_2, s_3\}$ | **$\{s_4\}$**, $\{s_0..s_3\}$ | $\{s_4\}$ | $X_a = \emptyset$ → **none** | $X_b = \{s_3\}$ → splits $\{s_0..s_3\}$ into **$\{s_3\}$**, $\{s_0, s_1, s_2\}$ |
| **p1** | $\{s_4\},\ \{s_3\},\ \{s_0, s_1, s_2\}$ | **$\{s_3\}$**, $\{s_0, s_1, s_2\}$ | $\{s_3\}$ | $X_a = \emptyset$ → **none** | $X_b = \{s_1\}$ → splits $\{s_0, s_1, s_2\}$ into **$\{s_1\}$**, $\{s_0, s_2\}$ |
| **p2** | $\{s_4\},\ \{s_3\},\ \{s_1\},\ \{s_0, s_2\}$ | **$\{s_1\}$**, $\{s_0, s_2\}$ | $\{s_1\}$ | $X_a = \{s_0..s_4\}$ → **none** (all blocks fully inside) | $X_b = \emptyset$ → **none** |
| **p3** | $\{s_4\},\ \{s_3\},\ \{s_1\},\ \{s_0, s_2\}$ | **$\{s_0, s_2\}$** | $\{s_0, s_2\}$ | $X_a = \emptyset$ → **none** | $X_b = \{s_0, s_2, s_4\}$ → **none** (each block is all-in or all-out) |
| **Done** | $\{s_4\},\ \{s_3\},\ \{s_1\},\ \{s_0, s_2\}$ | $\emptyset$ (empty!) | — | — | — |

#### Partition Splitting Tree

```mermaid
flowchart TB
    All["All States: {s0, s1, s2, s3, s4}"] --> F["Accepting: {s4}"]
    All --> NF["Non-Accepting: {s0, s1, s2, s3}"]
    NF -->|"Split on b into {s4}"| S3["{s3}"]
    NF -->|"Split on b into {s4}"| R1["{s0, s1, s2}"]
    R1 -->|"Split on b into {s3}"| S1["{s1}"]
    R1 -->|"Split on b into {s3}"| S02["{s0, s2} — Merged!"]
```

#### Resulting 4-State Minimal DFA

```mermaid
flowchart LR
    start[Start] --> s02(("{s0, s2}"))
    s02 -->|a| s1((s1))
    s02 -->|b| s02
    s1 -->|a| s1
    s1 -->|b| s3((s3))
    s3 -->|a| s1
    s3 -->|b| s4(((s4)))
    s4 -->|a| s1
    s4 -->|b| s02

    style start fill:none,stroke:none
```

---

### Example 2: Collapsing a 6-State DFA → 3-State Minimal DFA

Consider this 6-state DFA over `{0, 1}` (accepting = `{C, D, E}`, language = $0^* 1 0^*$):

```mermaid
flowchart LR
    start[Start] --> A((A))
    A -->|0| B((B))
    B -->|0| A
    A -->|1| C(((C)))
    B -->|1| D(((D)))
    C -->|0| E(((E)))
    D -->|0| E
    E -->|0| E
    C -->|1| F((F))
    D -->|1| F
    E -->|1| F
    F -->|0, 1| F

    style start fill:none,stroke:none
```

#### Step-by-Step Hopcroft Trace

| Step | Current Partition $P$ | Worklist $W$ (bold = popped $S$) | Popped $S$ | Split on `0` ($X_0$) | Split on `1` ($X_1$) |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **p0** | $\{C, D, E\},\ \{A, B, F\}$ | **$\{C, D, E\}$**, $\{A, B, F\}$ | $\{C, D, E\}$ | $X_0 = \{C, D, E\}$ → **none** | $X_1 = \{A, B\}$ → splits $\{A, B, F\}$ into **$\{A, B\}$**, **$\{F\}$** |
| **p1** | $\{C, D, E\},\ \{A, B\},\ \{F\}$ | **$\{F\}$**, $\{A, B\}$ | $\{F\}$ | $X_0 = \{F\}$ → **none** | $X_1 = \{C, D, E, F\}$ → **none** |
| **p2** | $\{C, D, E\},\ \{A, B\},\ \{F\}$ | **$\{A, B\}$** | $\{A, B\}$ | $X_0 = \{A, B\}$ → **none** | $X_1 = \emptyset$ → **none** |
| **Done** | $\{A, B\},\ \{C, D, E\},\ \{F\}$ | $\emptyset$ (empty!) | — | — | — |

#### Resulting 3-State Minimal DFA

```mermaid
flowchart LR
    start[Start] --> AB(("{A, B}"))
    AB -->|0| AB
    AB -->|1| CDE((("{C, D, E}")))
    CDE -->|0| CDE
    CDE -->|1| F(("{F}"))
    F -->|0, 1| F

    style start fill:none,stroke:none
```

---

### See Also
- [[Brzozowski's Algorithm]] — an alternative minimization method that works directly on NFAs too.
