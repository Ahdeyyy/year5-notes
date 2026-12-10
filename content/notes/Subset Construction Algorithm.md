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

# Subset Construction Algorithm (`NFA → DFA`)

> **Course note:** [[CSC 513 COMPILER CONSTRUCTION II#Automating Scanner construction]]
> **Pipeline:** [[Thompson's Construction Algorithm]] → **Subset Construction** → [[Hopcroft's Algorithm]] / [[Brzozowski's Algorithm]]

## Core Idea

In an NFA, after reading a prefix of input, the machine could be in **a set of possible states** at once. **Subset Construction** (also called the *powerset construction*) removes all nondeterminism and $\varepsilon$-transitions by turning **each reachable set of NFA states** into a **single DFA state**.

```mermaid
flowchart LR
    NFA["NFA (n states, with ε-moves)"] -->|"Subset Construction"| DFA["DFA (up to 2^n states, deterministic)"]
```

### Two Core Operations
- **$\varepsilon\text{-closure}(T)$**: all NFA states reachable from any state in set $T$ using **zero or more** $\varepsilon$-transitions.
- **$\text{move}(T, a)$**: all NFA states reachable from some state in $T$ by taking **one** transition labeled $a$.

### Algorithm
```text
D0 = ε-closure({nfa_start})
Dstates = {D0}
Worklist = [D0]

while Worklist is not empty:
    T = pop(Worklist)
    for each input symbol a in Σ:
        U = ε-closure(move(T, a))
        if U is not empty and U not in Dstates:
            add U to Dstates
            push U onto Worklist
        Dtran[T, a] = U

Accepting DFA states = { T in Dstates | T contains at least one NFA accepting state }
```

- **Worst-case complexity:** $O(2^n)$ DFA states for an $n$-state NFA (in practice for real programming-language tokens, usually close to $O(n)$).

---

## Worked Examples

### Example 1: Converting the `(a|b)*abb` Thompson NFA → DFA

Starting from the 11-state Thompson NFA for `(a|b)*abb` (see [[Thompson's Construction Algorithm#Example 2: `(a|b)*abb` (Classic CSC 513 Example)]], start = `0`, accepting = `10`):

```mermaid
flowchart LR
    start[Start] --> s0((0))
    s0 -->|ε| s1((1))
    s0 -->|ε| s7((7))
    s1 -->|ε| s2((2))
    s1 -->|ε| s4((4))
    s2 -->|a| s3((3))
    s4 -->|b| s5((5))
    s3 -->|ε| s6((6))
    s5 -->|ε| s6
    s6 -->|ε| s1
    s6 -->|ε| s7
    s7 -->|a| s8((8))
    s8 -->|b| s9((9))
    s9 -->|b| s10(((10)))

    style start fill:none,stroke:none
```

#### Step-by-Step Trace
1. **Start state $s_0$:**
   $$s_0 = \varepsilon\text{-closure}(\{0\}) = \{0, 1, 2, 4, 7\}$$
   - On `a`: $\text{move}(s_0, a) = \{3, 8\} \implies \varepsilon\text{-closure}(\{3, 8\}) = \{1, 2, 3, 4, 6, 7, 8\} = \mathbf{s_1}$
   - On `b`: $\text{move}(s_0, b) = \{5\} \implies \varepsilon\text{-closure}(\{5\}) = \{1, 2, 4, 5, 6, 7\} = \mathbf{s_2}$
2. **From $s_1 = \{1, 2, 3, 4, 6, 7, 8\}$:**
   - On `a`: $\text{move}(s_1, a) = \{3, 8\} \implies \varepsilon\text{-closure}(\{3, 8\}) = \mathbf{s_1}$
   - On `b`: $\text{move}(s_1, b) = \{5, 9\} \implies \varepsilon\text{-closure}(\{5, 9\}) = \{1, 2, 4, 5, 6, 7, 9\} = \mathbf{s_3}$
3. **From $s_2 = \{1, 2, 4, 5, 6, 7\}$:**
   - On `a`: $\text{move}(s_2, a) = \{3, 8\} \implies \mathbf{s_1}$
   - On `b`: $\text{move}(s_2, b) = \{5\} \implies \mathbf{s_2}$
4. **From $s_3 = \{1, 2, 4, 5, 6, 7, 9\}$:**
   - On `a`: $\text{move}(s_3, a) = \{3, 8\} \implies \mathbf{s_1}$
   - On `b`: $\text{move}(s_3, b) = \{5, 10\} \implies \varepsilon\text{-closure}(\{5, 10\}) = \{1, 2, 4, 5, 6, 7, 10\} = \mathbf{s_4}$ *(contains `10` → Accepting!)*
5. **From $s_4 = \{1, 2, 4, 5, 6, 7, 10\}$:**
   - On `a`: $\text{move}(s_4, a) = \{3, 8\} \implies \mathbf{s_1}$
   - On `b`: $\text{move}(s_4, b) = \{5\} \implies \mathbf{s_2}$

#### Transition Table

| DFA State | NFA State Subset | On `a` | On `b` | Accepting? |
| :---: | :--- | :---: | :---: | :---: |
| **$s_0$** | $\{0, 1, 2, 4, 7\}$ | $s_1$ | $s_2$ | No |
| **$s_1$** | $\{1, 2, 3, 4, 6, 7, 8\}$ | $s_1$ | $s_3$ | No |
| **$s_2$** | $\{1, 2, 4, 5, 6, 7\}$ | $s_1$ | $s_2$ | No |
| **$s_3$** | $\{1, 2, 4, 5, 6, 7, 9\}$ | $s_1$ | $s_4$ | No |
| **$s_4$** | $\{1, 2, 4, 5, 6, 7, 10\}$ | $s_1$ | $s_2$ | **Yes** |

#### Resulting 5-State DFA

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

> Notice $s_0$ and $s_2$ behave identically (`a → s1`, `b → s2`) and are both non-accepting. Subset construction does **not** guarantee a minimal DFA — see [[Hopcroft's Algorithm]] to minimize this exact 5-state DFA down to 4 states!

---

### Example 2: NFA Without $\varepsilon$-Moves (Strings Whose 2nd-to-Last Bit Is `1`)

Consider this compact 3-state NFA over `{0, 1}`:

```mermaid
flowchart LR
    start[Start] --> q0((q0))
    q0 -->|0, 1| q0
    q0 -->|1| q1((q1))
    q1 -->|0, 1| q2(((q2)))

    style start fill:none,stroke:none
```

Since there are no $\varepsilon$-transitions, $\varepsilon\text{-closure}(T) = T$:

| DFA State | NFA Subset | On `0` | On `1` | Accepting? (contains `q2`?) |
| :---: | :--- | :---: | :---: | :---: |
| **A** | $\{q_0\}$ | $\{q_0\} = A$ | $\{q_0, q_1\} = B$ | No |
| **B** | $\{q_0, q_1\}$ | $\{q_0, q_2\} = C$ | $\{q_0, q_1, q_2\} = D$ | No |
| **C** | $\{q_0, q_2\}$ | $\{q_0\} = A$ | $\{q_0, q_1\} = B$ | **Yes** |
| **D** | $\{q_0, q_1, q_2\}$ | $\{q_0, q_2\} = C$ | $\{q_0, q_1, q_2\} = D$ | **Yes** |

#### Resulting 4-State DFA

```mermaid
flowchart LR
    start[Start] --> A(("A: {q0}"))
    A -->|0| A
    A -->|1| B(("B: {q0,q1}"))
    B -->|0| C((("C: {q0,q2}")))
    B -->|1| D((("D: {q0,q1,q2}")))
    C -->|0| A
    C -->|1| B
    D -->|0| C
    D -->|1| D

    style start fill:none,stroke:none
```

*(In general, strings with `1` at the $k$-th position from the end require only $k+1$ NFA states but $2^k$ DFA states — a classic demonstration of subset-construction blow-up.)*
