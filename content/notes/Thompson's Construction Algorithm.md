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

# Thompson's Construction Algorithm (`RE → NFA`)

> **Course note:** [[CSC 513 COMPILER CONSTRUCTION II#Automating Scanner construction]]
> **Next in pipeline:** [[Subset Construction Algorithm]] → [[Hopcroft's Algorithm]] / [[Brzozowski's Algorithm]]

## Overview

**Thompson's Construction** converts any **Regular Expression (RE)** into an equivalent **NFA with $\varepsilon$-transitions** by breaking the RE into its syntax tree and inductively gluing together **5 tiny building-block templates**.

```mermaid
flowchart LR
    RE["Regular Expression (RE)"] -->|"Thompson's Construction"| NFA["NFA (with ε-moves)"]
    NFA -. "Next: Subset Construction" .-> DFA["DFA"]
```

Every Thompson sub-NFA $N(r)$ obeys four strict **invariants**:
1. Exactly **one start state** $i$ (with no incoming transitions).
2. Exactly **one accepting state** $f$ (with no outgoing transitions).
3. Every state has at most **2 outgoing $\varepsilon$-transitions** (or 1 symbol transition).
4. Total states $\le 2|r|$ (**$O(|r|)$ linear** in the length of the regular expression).

---

## The 5 Building Blocks

### 1. Base Cases: Empty String ($\varepsilon$) and Single Symbol ($a$)

```mermaid
flowchart LR
    subgraph Eps["Base: ε"]
        e0((i)) -->|ε| e1(((f)))
    end
    subgraph Sym["Base: symbol a"]
        a0((i)) -->|a| a1(((f)))
    end
```

### 2. Union / Alternation ($r_1 \mid r_2$)
Create a new start state $i$ branching via $\varepsilon$ into $N(r_1)$ and $N(r_2)$, and a new accept state $f$ merging both via $\varepsilon$.

```mermaid
flowchart LR
    i((i)) -->|ε| s1["N(r1)"]
    i -->|ε| s2["N(r2)"]
    s1 -->|ε| f(((f)))
    s2 -->|ε| f
```

### 3. Concatenation ($r_1 r_2$)
Merge the accepting state of $N(r_1)$ with the start state of $N(r_2)$ (or connect them with $\varepsilon$).

```mermaid
flowchart LR
    i((i)) --> r1["N(r1)"] --> mid((m)) --> r2["N(r2)"] --> f(((f)))
```

### 4. Kleene Star ($r^*$)
Wrap $N(r)$ with a new start $i$ and accept $f$:
- `i --ε--> f` allows **0 repetitions**.
- `f_r --ε--> i_r` (loop back) allows **multiple repetitions**.

```mermaid
flowchart LR
    i((i)) -->|ε| ir((i_r))
    ir --> body["N(r)"] --> fr((f_r))
    fr -->|ε| f(((f)))
    fr -->|ε| ir
    i -->|ε| f
```

---

## Worked Examples

### Example 1: `(a|b)c`

1. Build $N(a)$ and $N(b)$.
2. Combine them with the **Union** template to get $N(a \mid b)$ (states `0..5`).
3. Attach $N(c)$ via **Concatenation** (state `5` becomes the start of $c$, transitioning to accepting state `6`).

```mermaid
flowchart LR
    start[Start] --> s0((0))
    s0 -->|ε| s1((1))
    s0 -->|ε| s3((3))
    s1 -->|a| s2((2))
    s3 -->|b| s4((4))
    s2 -->|ε| s5((5))
    s4 -->|ε| s5
    s5 -->|c| s6(((6)))

    style start fill:none,stroke:none
```

---

### Example 2: `(a|b)*abb` (Classic CSC 513 Example)

Decompose `(a|b)*abb` into three pieces:
1. **`a|b`** → union of `2 --a--> 3` and `4 --b--> 5`, wrapped by `1` and `6`.
2. **`(a|b)*`** → wrap `1..6` with `0` and `7`, adding bypass `0 --ε--> 7` and loopback `6 --ε--> 1`.
3. **`abb`** → concatenate `7 --a--> 8 --b--> 9 --b--> 10`.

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

> This produces an **11-state NFA** (`0..10`) with $\varepsilon$-transitions and nondeterminism. See [[Subset Construction Algorithm]] for how this exact NFA is converted into the 5-state DFA from Lecture 5.

---

### Example 3: `a(b|c)*`

1. Build `0 --a--> 1`.
2. Build `(b|c)*` from state `1` to `8`: outer bypass `1 --ε--> 8`, inner union `2 --ε--> 3 --b--> 4 --ε--> 7` and `2 --ε--> 5 --c--> 6 --ε--> 7`, loopback `7 --ε--> 2`, exit `7 --ε--> 8`.

```mermaid
flowchart LR
    start[Start] --> s0((0))
    s0 -->|a| s1((1))
    s1 -->|ε| s2((2))
    s1 -->|ε| s8(((8)))
    s2 -->|ε| s3((3))
    s2 -->|ε| s5((5))
    s3 -->|b| s4((4))
    s5 -->|c| s6((6))
    s4 -->|ε| s7((7))
    s6 -->|ε| s7
    s7 -->|ε| s2
    s7 -->|ε| s8

    style start fill:none,stroke:none
```
