---
tags:
  - 500L
  - school
start date: 2026-10-29
context: school
end date:
importance: important
status: in-progress
Folders:
  - 500L
  - School
  - 1st-semester
share_link: https://share.note.sx/l5sscwfn
share_updated: 2026-12-10T12:55:53+01:00
lecturers:
  - Dr. Alamu
  - Prof. Azeez
publish: true
---

# Csc 513 Compiler Construction Ii

## Review

Compiler construction I dealt with the fronted of compilers.

This course will be dealing with the backend

Frontend

- Scan
- Parse
- Semantic analysis
- IR Generation
- Code Optimization

Backend
- Instruction Selection
- Code optimization
- Code generation

- Runtime coordination: management of all the resources that makes the code run efficiently

In the frontend handles the language
Backend handles the generation of code for multiple architectures

Analysis Phase, Synthesis Phase

**Pass**: traversal of a compiler through the entire program
**Phase**: a distinguishable stage which takes input from the previous stage

- Lexical Analysis
- Syntax Analysis
- Semantic Analysis
- Intermediate Code Generation
- Code Optimization
- Code Generation
- Symbol Table


- Run-Time Support
- Activation Record
- Storage Allocation Strategies
- Parameters passing mechanics
- Heap Storage Management
- Garbage Collection strategies


%%LECTURE 1 (29/10/26)%%

## Run-time Support

It provides the interfaces between the program and computer system resources.

It's the collection of mechanisms, data structures, memory management techniques and library routines.

Programs need facilities to manage memory, call functions, return results, handle run time errors etc.

The run-time support system provides the facilities

Run-time storage organization


generated code assumes a subdivision of storage into different areas
- code: generated target code
- static data: global data objects whose size is determined at compile time
- stack
- heap: stores dynamic data or data with lifetime pattern that cannot be represented

The entities that needs to be managed at runtime
1. generated code for various procedures and programs
2. data objects
3. stack


 %%LECTURE 2 (12/11/2026)%%

Some memory locations are fixed, some increase in esoteric manner, some increase in a fixed manner

## Activation Record

Code is written in modules, a portion of memory is allocated to handle the business of that record.

When a procedure is called it is activated

has info local to it.
there is a need to manage the scope and extent of these record during its execution

These info are stored in form of a block of record.

It stores info required by a single call

It is a contiguous block of memory that stores info relevant to one activation of a routine.

It also called a stack frame when it is stored on the runtime stack

Frame is also known as an activation record

Not all compilers use all the fields.

Activation records can be stored in the following storage areas: Static data, Stack, Heap

Activation record may contain:
1. Parameters or references to parameters
2. A return address
3. Space for local variables
4. Temporary values
5. Saved registers
6. A control link or saved frame pointer
7. An access link where required by the language
8. Space for a return value, when required by calling convention.

```mermaid
flowchart TB
    subgraph AR["Fields in an Activation Record"]
        RV["returned value"]
        AP["actual parameters"]
        CL["optional control link"]
        AL["optional access link"]
        SMS["saved machine status"]
        LD["local data"]
        T["temporaries"]
        RV ~~~ AP ~~~ CL ~~~ AL ~~~ SMS ~~~ LD ~~~ T
    end
```

1. temp values: arise from evaluation of expressions, several can be created in a session
2. Local data
3. Saved machine status: state of the machine before a procedure is called.
4. access link: non local data held in other activation record
5. control link
6. actual parameters
7. returned value

### Importance
- keep track of function calls
- store function-specific local data
- preserve the return address
- supports nested calls
- support recursion
- restore the caller's execution state

It helps programs keep track of the local data for procedures when multiple are active at the same time.


### Function Calls and Recursion

**Steps in a function call**

Suppose a program executes:
```c
int result = add(3, 7);
```

The following sequence may occur:
1. The caller evaluates the arguments.
2. The arguments are placed in registers, stack locations, or other locations defined by the calling convention.
3. The return address is established.
4. Control transfers to the function.
5. The function uses its parameters and local data.
6. The function calculates its result.
7. The result is made available to the caller.
8. Control returns to the caller.
9. The caller continues execution.

*(Some of these steps can be combined, rearranged, or eliminated by compiler optimizations.)*

recursion occurs when a function calls itself directly or indirectly.

### Roles of Registers in Runtime Environment
- registers store, temp, local, and global variables
- special purpose registers keeps track of the execution of the machine
- special registers also keep track of procedure activations

#### How is an Activation Record Constructed?

**Calling sequence (at the site of call):**
1. Evaluate **actual parameters** and place their values on the activation record for the callee.
2. Store (push) the FP as the control link in the new AR.
3. Change FP so that it points to the beginning of the new AR.
4. Store the return address in the new AR (if necessary).
5. Perform a jump to the code of the procedure to be called.


**Calling sequence (inside the called function):**
1. Allocate space on the stack for local variables and temporaries (adjust the stack pointer).
2. Save register values and other machine status information that the callee will change.

**Return sequence (when the function finishes):**
1. Place the return value where the caller can find it (next to the caller's activation record).
2. Restore saved registers using the information in the status field.
3. Copy Function Pointer to Stack Pointer, popping the callee's locals and temporaries.
4. Load the control link into Function Pointer, so it points back to the caller's activation record.
5. Jump to the return address.
6. Change Stack Pointer to pop the parameters; the caller copies the return value into its own activation record.

(See [[#Call and Return Sequence]] under Parameter Passing for how the caller and callee split this work.)


### Storage Allocation Strategies
There are three storage allocation strategies
- static allocation
- stack based allocation
- dynamic (or heap based) allocation

#### Static Allocation

size of data object needs  and alignment requirements are to be known at compile time

no recursive procedures

no dynamic memory allocation

Only one copy of the each procedure activation exists at time (t)

it lays out storage for data objects at compile time

```c
int i = 10;

int f(int j)
{
  int k;
  int m;
  ...
}

main()
{
  int k;
  f(k);
}
```

```mermaid
flowchart TB
    subgraph Runtime["Runtime Memory Layout"]
        CodeArea["Code Area (code for function 1, 2, ..., n)"]
        GSA["global / static area"]
        STK["stack"]
        FS["free space"]
        HP["heap"]
    end

    subgraph ProgCode["Program Code"]
        CM["code main()"]
        CF["code f()"]
        CM ~~~ CF
    end

    subgraph ProgStatic["Program Global / Static Area"]
        GI["i (int)"]
        subgraph MainAR["main() Activation Record"]
            M_HDR["bookkeeping / links"]
            M_K["k (int)"]
            M_HDR ~~~ M_K
        end
        subgraph FAR["f() Activation Record"]
            F_HDR["bookkeeping / links"]
            F_KM["k (int), m (int)"]
            F_HDR ~~~ F_KM
        end
        GI ~~~ MainAR ~~~ FAR
    end

    CodeArea --> ProgCode
    GSA --> ProgStatic
```

#### Stack Based Allocation

In stack-based allocation, the previous restrictions are lifted (Pascal, C, etc.):
- Procedures are allowed to be called recursively:
  - Need to hold multiple activation records for the same procedure.
  - Created as required and placed on the stack.
  - Each record maintains a pointer to the record that activated it.
  - On completion, the current record is deleted from the stack and control is passed to the calling record.
- Dynamic memory allocation is allowed.
- Pointers to data locations are allowed.

manages runtime storage as a stack

activation record is pushed on as a function is entered
activation record is popped off as  a function is exited


restrictions: values of locals can't be retained when an activation ends, a called activation cannot outlive its callers

```pascal
PROGRAM sort(input,output);
  VAR a : array[0..10] of Integer;
  PROCEDURE readarray;
    VAR i : Integer;
    BEGIN
      for i:= 1 to 9 do read(a[i]);
    END;
  FUNCTION partition(y,z : Integer): Integer;
    VAR i,j,x,v : Integer;
    BEGIN
      ...
    END;
  PROCEDURE quicksort(m,n : Integer);
    VAR i : Integer;
    BEGIN
      if (n > m) then BEGIN
        i := partition(m,n);
        quicksort(m, i-1);
        quicksort(i+1,n)
      END
    END;
  BEGIN /* of main */
    a[0] := -9999; a[10] := 9999;
    readarray;
    quicksort(1,9)
  END.
```

```mermaid
flowchart TB
    subgraph Tree["Position in Activation Tree"]
        S["s (sort)"]
        R["r (readarray)"]
        Q19["q(1,9)"]
        P19["p(1,9)"]
        Q13["q(1,3)"]
        Sub1["..."]
        Sub2["..."]

        S -. "completed" .-> R
        S --> Q19
        Q19 -. "completed" .-> P19
        Q19 --> Q13
        Q13 -.-> Sub1
        Q13 -.-> Sub2
    end

    subgraph Stack["Activation Records on Stack"]
        subgraph F1["s"]
            F1_D["a (array)"]
        end
        subgraph F2["q(1,9)"]
            F2_D["i (integer)"]
        end
        subgraph F3["q(1,3)"]
            F3_D["i (integer)"]
        end
        F1 ~~~ F2 ~~~ F3
    end
```
*(Dashed branches `r` and `p(1,9)` have already returned and been popped; the solid path `s → q(1,9) → q(1,3)` represents the activation records currently live on the stack.)*


#### Heap Allocation

- **Heap Allocation** allocates and deallocates storage as needed at run-time from a data area known as a heap.
  - Most flexible
  - Most inefficient


%%LECTURE 3 (19/11/26)%%

## Parameter Passing

Functions and procedures are used to divide a large program into smaller, manageable sections.

They are designed to perform a specific task.

Functions often need information from other parts of the program to perform its tasks effectively.

**Parameter passing** is a method through which a calling program or function transfers data to another function or procedure.

calling function - functions that calls the other function
called function - function called and activated

### Importance of Parameter Passing

1. Communication between function: It allows functions to share information amongst themselves.
2. Code reusability: A function can be written once and reused with different input values.
3. Modularity: It allows larger programs to be divided into smaller component(functions). Each function uses the information it needs without knowledge on other parts of the program.
4. Efficient memory usage: Some parameter passing methods allows program to avoid copying large amount of data.
5. Data modification: Some parameter passing mechanisms allows a called function to modify the data passed into it.

### Procedure

A procedure definition is a declaration that associates an identifier with a statement.

- The identifier is the procedure's **name**.
- The statement is the procedure's **body**.

When a procedure name appears within an executable statement, the **procedure is said to be called at that point**.

### Formal and Actual Parameters

**Formal parameters** are variables declared in the definition or declaration of a function, procedure, or method to receive values from the program or function that calls it.

In simple terms, they are the variables listed in a function's definition that act as **placeholders for the actual values** that will be supplied when the function is called.

They allow a function to receive data from another part of a program and use that data to perform a particular task.

**Actual parameters** (arguments) are the values or expressions supplied by the caller at the point of call.

```c
#include <stdio.h>

int add(int a, int b)   // a and b are formal parameters
{
    int sum;
    sum = a + b;
    return sum;
}

int main()
{
    int result;
    result = add(10, 20);   // 10 and 20 are actual parameters
    printf("%d", result);
    return 0;
}
```

- `a` and `b` are called formal parameters because they are variables declared in the function definition to receive values.
- When the function is called, the values 10 and 20 are supplied to the function. Therefore:
	- 10 is passed to formal parameter `a`
	- 20 is passed to formal parameter `b`

### Parameter Passing Preamble

- The **communication medium among procedures** when they are activated is known as **parameter passing**.
- The values of the variables from a calling procedure are transferred to the called procedure by **some mechanism**.
- Each execution of a procedure is referred to as an **activation of the procedure**.
- If the procedure is recursive, several of its activations may be alive at the same time.
- Lifetimes of procedures are either **non-overlapping** or **nested**. That is, if `a` and `b` are procedure activations and while executing `a` you enter `b`, then control must leave `b` before it leaves `a`.
- A procedure is **recursive** if a new activation can begin before an earlier activation of the same procedure has ended.
- A program that uses recursive procedures or functions uses an **unbounded number of variables**. Each recursive invocation of the function has its own set of variables, and there is no bound on the **recursion depth**.
- A **declaration** in a language is a syntactic construct associating information with a name.

### Types of Declarations

1. **Explicit declaration**: the type is stated by the programmer, e.g. Pascal (Algol class of languages): `var i : integer;`
2. **Implicit declaration**: the type is assumed by a rule of the language, e.g. in Fortran the variable `i` is assumed to be integer unless declared.

### Name Binding

- **Environment**: a function that maps a **name to a storage location**.
- **State**: a function that maps a **storage location to the value held there**.
- So an environment maps a name to an **l-value**, and a state maps the l-value to an **r-value**.
- Names are bound to data objects (**address** and **value**).

```
          environment            state
name  ───────────────►  storage ───────►  value
```

e.g. given `a : integer` and `A = x + y`, the environment binds `A` to a storage location, and the state gives the value stored there (the result of `x + y`).

### Some terms

**r-value**
- The value of an expression is called its r-value.
- The value contained in a single variable also becomes an r-value if it appears on the right-hand side of the assignment operator.
- r-values can always be assigned to some other variable.

**l-value**
- The location (memory address) where an expression is stored is known as the l-value of that expression.
- It always appears on the left-hand side of an assignment operator.

```
A  =  2 + 4
↑      ↑
l-value r-value
```

### Call and return Sequence

```mermaid
flowchart TB
    subgraph CallerAR["Caller's Activation Record"]
        C_PR["Parameter and Return value"]
        C_CL["Control link"]
        C_LS["Links and saved values (Caller's responsibility)"]
        C_TL["Space for temporaries and local data (Caller's responsibility)"]
        C_PR ~~~ C_CL ~~~ C_LS ~~~ C_TL
    end

    subgraph CalleeAR["Callee's Activation Record"]
        E_PR["Parameter and Return value (Caller's responsibility)"]
        E_CL["Control link (Caller's responsibility)"]
        E_LS["Links and saved values (Callee's responsibility)"]
        E_TL["Space for temporaries and local data (Callee's responsibility)"]
        E_PR ~~~ E_CL ~~~ E_LS ~~~ E_TL
    end

    CallerAR -->|"stack grows downward"| CalleeAR
    CalleeAR --> Grow["next activation record"]

    style C_LS fill:#d4f4e2,stroke:#1b7a46,color:#111
    style C_TL fill:#d4f4e2,stroke:#1b7a46,color:#111
    style E_PR fill:#d4f4e2,stroke:#1b7a46,color:#111
    style E_CL fill:#d4f4e2,stroke:#1b7a46,color:#111
    style E_LS fill:#dbeafe,stroke:#1d4ed8,color:#111
    style E_TL fill:#dbeafe,stroke:#1d4ed8,color:#111
```

The work of building and removing activation records is split between the caller and the callee. The caller is responsible for the parameter/return-value fields and the control link + saved values of the callee's record; the callee is responsible for its own temporaries and local data.

**Call sequence**
1. Caller evaluates the actual parameters.
2. Caller stores the return address and other values (control link) into the callee's activation record.
3. Callee saves register values and other status information.

**Return sequence**
1. Callee places a return value next to the activation record of the caller.
2. Restores registers using information in the status field.
3. Branch to the return address.
4. Caller copies the return value into its own activation record.

#### Position of the Activation Record
- In the runtime stack, the activation record of the caller is just below that of the callee.
- The fields for parameters and a potential return value are placed next to the activation record of the caller.
- The caller can then access these fields using offsets from the end of its own activation record.
- The caller copies the return value into its own activation record. In particular, there is no reason for the caller to know about the local data or temporaries of the callee.

### Parameter Passing Mechanisms

#### 1. Call by Value
- The simplest possible method of passing parameters.
- The actual parameters are evaluated and their **r-values** are passed to the called procedure.
- Used in C, and Pascal parameters are usually passed this way.

Implementation:
1. A formal parameter is treated just like a local name, so the storage for the formals is in the activation record of the called procedure.
2. The caller evaluates the actual parameters and places their r-values in the storage for the formals.

**Distinguishing feature:** operations on the formal parameters do **not** affect values in the activation record of the caller.

```c
void inc(int x) { x = x + 1; }
int n = 5; inc(n);   // n is still 5
```

#### 2. Call by Reference (Call by Address / Call by Location)
- The caller passes to the called procedure a **pointer to the storage address of each actual parameter**.
	1. If an actual parameter is a name or an expression having an l-value, then that l-value itself is passed.
	2. If the actual parameter is an expression like `a + b` or `2` that has no l-value, then the expression is evaluated in a new location, and the address of that location is passed.
- A reference to a formal parameter in the called procedure becomes, in the target code, an **indirect reference** through the pointer passed to the called procedure.
- So changes to the formal **do** affect the caller's variable.

```c
void inc(int *x) { *x = *x + 1; }
int n = 5; inc(&n);  // n is now 6
```

#### 3. Copy-restore (Copy-in Copy-out / Call by Value-result)
A hybrid form between call-by-value and call-by-reference.
1. Before control flows to the called procedure, the actual parameters are evaluated. The r-values of the actuals are passed to the called procedure as in call-by-value (**copy-in**). In addition, the l-values of those actual parameters having l-values are determined before the call.
2. When control returns, the current r-values of the formal parameters are copied back into the l-values of the actuals, using the l-values computed before the call (**copy-out**). Only the actuals having l-values are copied.

The caller's variable is updated, but only at return, not during the call.

#### 4. Call by name (Used in Algol)
Defined by the **copy-rule** as used in Algol.
1. The procedure is treated as if it were a macro; its body is substituted for the call in the caller, with the actual parameters literally substituted for the formals. Such a literal substitution is called **macro-expansion** or **inline expansion**.
2. The local names of the called procedure are kept distinct from the names of the calling procedure. Think of each local of the called procedure being systematically renamed into a distinct new name before macro-expansion is done.
3. The actual parameters are surrounded by parentheses if necessary to preserve their integrity.

So an actual parameter is reevaluated every time the formal is used in the body, e.g. passing `a[i]` for `x` means each use of `x` evaluates `a[i]` with the current value of `i`.

#### Summary

| Mechanism         | What is passed                            | Effect on caller's actuals        |
| ----------------- | ----------------------------------------- | --------------------------------- |
| Call by value     | r-value                                   | None                              |
| Call by reference | l-value (address)                         | Immediate, via indirect reference |
| Copy-restore      | r-value in, copied back to l-value        | Only on return                    |
| Call by name      | Unevaluated expression (text substituted) | Re-evaluated at each use          |
|                   |                                           |                                   |

%%LECTURE 4 (26/11/26)%%

## Heap Management

Heap provides memory for objects and data structure whose sizes or lifetimes can't be conveniently be determined using the normal stack allocation mechanism.

It is the process of tracking, allocation, organizing, and releasing dynamically allocated memory during execution.

Limitations of static allocation: Fixed memory size, Memory wastage, Unknown data requirement.

Stack is suitable for function calls, local variables, parameter, return addressees.
limitation e.g. returning a pointer to a stack allocated object

The heap allows:
1. Memory to be requested when needed.
2. Objects to have different sizes.
3. Objects to remain alive beyond the execution of the function that created them.
4. Memory to be released when objects are no longer needed.
5. Data structures to grow and shrink dynamically.

### Characteristics

1. dynamic allocation
2. variable sized allocation
3. flexible object lifetime
4. shared access
5. reuse of released memory

### How it Works

1. A program requests a particular amount of memory.
2. The memory allocator examines the available memory.
3. It searches for a sufficiently large free block.
4. It selects an appropriate block.
5. It marks the block as allocated.
6. It returns a reference or pointer to the allocated memory.

- Space allocated in the program heap:
  - Is very dynamic in nature: unknown size and unknown time.
  - **Requires additional runtime support for managing the heap space.**
- Information stored in the heap is therefore not necessarily tied to any particular function invocation.

```mermaid
flowchart LR
    subgraph Heap["Heap Memory (Variable-Sized Objects & Shared Pointers)"]
        subgraph Obj1["Object 1 (3 cells)"]
            O1_1["1"] --- O1_2["data"] --- O1_3["ptr"]
        end
        subgraph Obj2["Object 2 (2 cells)"]
            O2_1["2"] --- O2_2["data"]
        end
        subgraph Obj3["Object 3 (3 cells)"]
            O3_1["3"] --- O3_2["ptr"] --- O3_3["data"]
        end
        O1_3 --> O2_1
        O3_2 --> O2_1
    end

    style Heap stroke-dasharray: 5 5
```

- **Areas of memory used by a program:** Program Code, Static Data, Stack, Heap.
- Heap is a flexible storage allocation mechanism: any number of data objects can be **allocated** and **freed** in a memory pool called a *heap*.

### Heap Allocator & Heap Allocation

- Data stored in the heap is controlled by a **heap allocator** (e.g. `malloc`):
  - Manages the memory in the heap space.
  - Takes as input an integer representing the size needed for the allocation.
  - Finds unallocated space in the heap large enough to accommodate the request.
  - Returns a pointer to the newly allocated space.
- A request for heap space may be **explicit or implicit**:
  - An explicit request involves a call to a routine like `new` or `malloc`, and an explicit pointer to the newly allocated space is returned.
  - Some languages allow the creation of data objects of **unknown size**.

### Free Space List & search Strategies

- Things get more involved when previously allocated heap objects are **deallocated and reused**.
- Deallocated objects are stored for future reuse on a **free space list**.
- When a request for *n* bytes of heap space is received, the heap allocator must search the free space list for a block of sufficient size.

Common search strategies:
- **Best Fit:**
  - The free space list is searched for the free block that matches **most closely** the requested size.
  - **Minimizes wasted heap space**, but the search may be quite **slow**.
- **First Fit:**
  - The first free heap block of sufficient size is used.
  - Unused space within the block is split off and linked as a smaller free space block.
  - Fast, but may "clutter" the beginning of the free space list with blocks too small to satisfy most requests.
- **Next Fit:**
  - A variant of first fit in which succeeding searches of the free space list begin at the position where the last search ended.
  - Cycles through the entire free space list rather than always revisiting free blocks at the head of the list.
- **Segregated Free Space Lists:**
  - Instead of having only *one* free space list, maintain several lists indexed by the size of the free blocks they contain.

### Fragmentation in Heap Management

Fragmentation is one of the major problems associated with dynamic memory allocation. It occurs when memory becomes divided into pieces in a way that makes efficient allocation difficult.

#### Internal Fragmentation
- Occurs when an allocated memory block **contains more space** than the program actually requires.
- Example:
  - A program requests 18 bytes.
  - The allocator provides a 24-byte allocation unit.
  - The remaining 6 bytes within that allocated unit are unused by the program (internal fragmentation).

#### External Fragmentation
- Occurs when free memory is divided into small, separate blocks.
- The total amount of free memory may be sufficient for a request, but **no single contiguous free block is large enough to satisfy it**.
- Example:

| Free block | Size |
| --- | --- |
| Block A | 50 KB |
| Block B | 40 KB |
| Block C | 60 KB |

- Total free memory is 150 KB, but a program requesting one contiguous block of 120 KB cannot obtain it from these three separate blocks.

#### Internal vs. External Fragmentation

| Internal fragmentation | External fragmentation |
| --- | --- |
| Wasted space within allocated blocks | Free space divided into separate blocks |
| Allocated block is larger than the requested usable size | Free memory exists but is not suitably contiguous |
| Associated with allocation unit size and overhead | Associated with allocation and deallocation patterns |
| May be reduced by improving size classes | May be reduced through coalescing or compaction |

### Deallocation Mechanisms

Allocating heap space is fairly easy, but deallocating heap memory no longer in use is harder.
- Sometimes we may never need to deallocate: if heap objects are allocated infrequently or are very long-lived, we simply fill heap space with "in use" objects.
- Deallocation can be **manual** or **automatic**.

#### Manual Deallocation (User-controlled Deallocation)
- Involves explicit programmer-initiated calls to routines like `free(p)` or `delete(p)`.
- The object is then added to a free space list for subsequent reallocation.
- It is the programmer's responsibility to free unneeded heap space by executing deallocation commands.
- The **heap manager** merely keeps track of freed space and makes it available for later reuse.
- The hard decision — when space should be freed — is shifted to the programmer, possibly leading to catastrophic **dangling pointer errors**:

```c
q = p = malloc(1000);
free(p);
/* code containing more mallocs */
q[100] = 1234;
```

- After `p` is freed, `q` is a **dangling pointer** pointing to heap space that is no longer considered allocated.
- Calls to `malloc` may reassign the space pointed to by `q`.
- Assignment through `q` is illegal, but this error is rarely detected.
- Such an assignment may change data that is now part of another heap object (leading to subtle errors), or even overwrite a header field or free-space link, causing the heap allocator itself to fail.

### Automatic Garbage Collection

- The alternative to manual deallocation of heap space is **garbage collection**, where **compiler-generated code tracks pointer usage**.
- **When a heap object is no longer pointed to, it is *garbage*** and is automatically collected for subsequent reuse.

#### 1. Reference counting
- One of the oldest and simplest garbage collection techniques.
- A **reference count** field is added to each heap object, counting how many references to the object exist.
- Updated whenever a reference is created, copied, or destroyed.
- When an object's reference count reaches zero, it is garbage and may be collected; all pointers in the collected object are also followed and their corresponding reference counts decremented.

#### 2. Mark-sweep Collection
- Does nothing until heap space is nearly exhausted, then executes a **marking phase** that identifies all live heap objects.
- Starting with global pointers and pointers in stack frames, **it marks reachable heap objects**.
- Pointers in marked heap objects are also followed until all live heap objects are marked.
- After the marking phase, **any object not marked is garbage** and may be freed.
- In the **sweep phase**, we sweep through the heap collecting all unmarked objects, and clear all marks from live heap objects still in use.
- Illustration: Objects 1 and 3 are marked because they are pointed to by global pointers; Object 5 is marked because it is pointed to by Object 3 (which is marked). Shaded objects are unmarked and added to the free space list.
- It is vital to mark *all* accessible heap objects — if we miss a pointer, **we may fail to mark a live heap object and later incorrectly free it**.

```mermaid
flowchart LR
    GP1["Global pointer"]
    GP2["Global pointer"]

    subgraph Heap["Heap (After Marking Phase)"]
        O1["Object 1 (Marked)"] --- O2["Object 2 (Unmarked / Garbage)"] --- O3["Object 3 (Marked)"] --- O4["Object 4 (Unmarked / Garbage)"] --- O5["Object 5 (Marked)"]
    end

    GP1 --> O1
    GP2 --> O3
    O3 -->|"Internal pointer"| O5

    style O2 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style O4 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
```

#### 3. Compaction
- After the sweep phase, live heap objects are distributed throughout the heap space, which **can lead to poor locality** (increased **paging overhead** and degraded cache locality).
- Compaction merges freed objects into one large block of free heap space so **fragments are no longer a problem**.
- Heap allocation is greatly simplified: using an "end of heap" pointer, each request simply adjusts the pointer, making heap allocation no more complex than stack allocation.

```mermaid
flowchart LR
    GP1["Global pointer"]
    GP2["Adjusted Global pointer"]

    subgraph Heap["Heap (After Compaction)"]
        O1["Object 1"] --- O3["Object 3"] --- O5["Object 5"] --- FREE["Merged Free Heap Space"]
    end

    GP1 --> O1
    GP2 --> O3
    O3 -->|"Adjusted internal pointer"| O5

    style FREE fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
```

- Because pointers must be adjusted, compaction may not be suitable for languages like *C* and *C++*, where it is difficult to unambiguously identify pointers.

#### 4. Copying Collectors
- Compaction provides valuable benefits: simple and efficient heap allocation, no fragmentation, and improved paging/cache behavior since live objects are adjacent.
- **Copying collectors** integrate compaction/copying with recognition of live heap objects and are widely used.
- **Semispace copying collector:**
  - The heap is divided into two halves — the **"from" space** and **"to" space**.
  - Initially, allocations come from the "from space" using a simple "end of heap" pointer.
  - When "from space" is exhausted, garbage collection runs.
  - We don't actually collect garbage — we collect **live heap objects** (garbage is never touched).
  - Trace through global and local pointers to find live objects; move each found object from "from space" to the next available position in "to space", update the pointer, and leave a **forwarding pointer** in the old location in case multiple pointers reference the same object.

```mermaid
flowchart LR
    subgraph FromSpace["From Space"]
        F1["Old Object 1 (Forwarded)"] --- F2["Unreferenced"] --- F3["Old Object 3 (Forwarded)"] --- F4["Unreferenced"] --- F5["Object 5 (Not yet copied)"]
    end

    subgraph ToSpace["To Space"]
        T1["Object 1"] --- T2["Object 3"] --- T3["Free"] --- T4["Free"] --- T5["Free"]
    end

    GP1["Global pointer"]
    GP2["Global pointer"]

    F1 -. "forwarding ptr" .-> T1
    F3 -. "forwarding ptr" .-> T2
    T2 -->|"Internal pointer"| F5
    GP1 --> T1
    GP2 --> T2

    style F1 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style F2 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style F3 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style F4 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style T3 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style T4 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
    style T5 fill:#d9d9d9,stroke:#666,stroke-dasharray: 5 5,color:#333
```

  - Dashed arrows represent forwarding pointers. All copied heap objects are traversed so any objects referenced by internal pointers are also copied and their internal pointers updated.
  - Finally, the "to" and "from" spaces **are interchanged**, and heap allocation resumes just beyond the last copied object.
- **Space-time trade-off:**
  - At most half of the heap space is used at any time, because any compacting collector needs a target area as large as the heap in case *all* objects are live.
  - Reserving a **to** space as large as the **from** space avoids copying objects more than once — making copying collectors very fast at the expense of space.

#### 5. Generational Techniques
- Copying collectors do no work for short-lived objects that are born and die between collections, but handle **long-lived objects** poorly (repeatedly tracing and moving them between semispaces).
- **Generational garbage collection** handles **objects with varying lifetimes** by dividing the heap into two or more *generations*, each with its own to and from space:
  - **New objects are allocated in the youngest generation**, which is collected most frequently.
  - Objects surviving one or more collections are "promoted" to the next older generation, collected less often.
  - Very long-lived objects eventually reach the oldest generation, collected very infrequently (or never), filtering them out and reducing repeated processing cost.
- **Complication (inter-generational pointers):**
  - Even though older generations are collected infrequently, we must still trace their pointers in case they reference an object in a younger generation (otherwise a live object could be mistaken for dead).
  - When an object is promoted to an older generation, check if it contains a pointer into a younger generation and record its address.
  - We must also detect when an existing pointer inside an older object is modified — either via **"dirty bits"** on heap pages (tracing all objects on dirty pages) or by recording the address whenever an existing pointer is assigned to.

#### 6. Conservative Garbage Collection
- All techniques above require accurately identifying pointers to heap objects.
- In strongly typed languages (e.g., Java, ML), this is straightforward: table global pointer addresses, use a frame code/return address to know which frame offsets hold pointers, and store a **type code** in each heap object's header for internal pointers.
- Weakly typed languages like *C* and *C++* make pointer identification much harder:
  - Pointers may be type-cast to integers and back.
  - Pointer arithmetic allows pointers into the middle of an object.
  - Pointers in frames and heap objects need not be initialized and may contain random values.
  - Pointers may overlay integers in unions, making the current type a dynamic property.
- Despite the reputation that C/C++ are incompatible with garbage collection, **conservative garbage collection** allows C and C++ programs to be garbage collected.

%%LECTURE 5 (10/12/26)%%
## Automating Scanner construction

> Deep-dive notes: [[Thompson's Construction Algorithm]] · [[Subset Construction Algorithm]] · [[Hopcroft's Algorithm]] · [[Brzozowski's Algorithm]]

RE -> NFA ([[Thompson's Construction Algorithm|Thompson's construction]]), NFA -> DFA ([[Subset Construction Algorithm|subset construction]]), DFA -> MINIMAL DFA ([[Brzozowski's Algorithm|Brzozowski's]] and [[Hopcroft's Algorithm|Hopcroft's algorithm]]), DFA -> RE (Not really part of scanner construction, Union together paths form $s_{0}$ to a final state) (the cycle of construction )

- [ ] Draw the cycle of construction

It's done to improve the time and space complexity of the Scanner

- [ ] DFA Minimization (Hopcroft's Algorithm), complete the example below

```
W <- {F, s-F}; P
```

Example of Minimization
- [ ] Current Position {$S_{4}$} {$S_{0}, S_{1}, S_{2}, S_{3}$} Work list {$S_{4}$} {$S_{0}, S_{1}, S_{2}, S_{3}$}
```mermaid
flowchart LR
    start[Start] --> s0((s0))
    s0 -->|a| s1((s1))
    s1 -->|b| s2((s2))
    s2 ~~~ s3((s3))
    s3 -->|b| s4(((s4)))

    s1 -->|a| s1
    s1 -->|b| s3
    s2 -->|a| s1
    s2 -->|b| s2
    s3 -->|a| s1
    s4 -->|b| s2
    s4 -->|a| s1

    style start fill:none,stroke:none
```

|         | Current Partition                                  | Worklist                                          | $s$        | Split on $a$ | Split on $b$                                |
| ------- | -------------------------------------------------- | ------------------------------------------------- | ---------- | ------------ | ------------------------------------------- |
| $p_{0}$ | $\{s_{4}\}\ \{s_{0}, s_{1}, s_{2}, s_{3}\}$        | $\mathbf{\{s_{4}\}}\ \{s_{0}, s_{1}, s_{2}, s_{3}\}$ | $\{s_{4}\}$ | none         | $\mathbf{\{s_{3}\}}\ \{s_{0}, s_{1}, s_{2}\}$ |
| $p_{1}$ | $\{s_{4}\}\ \{s_{3}\}\ \{s_{0}, s_{1}, s_{2}\}$    | $\mathbf{\{s_{3}\}}\ \{s_{0}, s_{1}, s_{2}\}$     | $\{s_{3}\}$ | none         | $\{s_{1}\}\ \{s_{0}, s_{2}\}$               |
| $p_{2}$ | $\{s_{4}\}\ \{s_{3}\}\ \{s_{1}\}\ \{s_{0}, s_{2}\}$ | $\{s_{1}\}\ \{s_{0}, s_{2}\}$                     | $\{s_{1}\}$ | none         | none                                        |
| $p_{2}$ | $\{s_{4}\}\ \{s_{3}\}\ \{s_{1}\}\ \{s_{0}, s_{2}\}$ | $\{s_{1}\}\ \{s_{0}, s_{2}\}$                     | none       | none         | none                                        |

If there are more than one split consider it as none, when the worklist is empty consider it done.

Minimal DFA

```mermaid
flowchart LR
    start[Start] --> s0,s2((s0,s2))
    s0,s2 -->|a| s1((s1))
    s1 -->|b| s0,s2((s0,s2))
    s0,s2 ~~~ s3((s3))
    s3 -->|b| s4(((s4)))

    s1 -->|a| s1
    s1 -->|b| s3
    s0,s2 -->|a| s1
    s0,s2 -->|b| s0,s2
    s3 -->|a| s1
    s4 -->|b| s0,s2
    s4 -->|a| s1

    style start fill:none,stroke:none
```

### Difference between NFA and DFA
- NFA requires more space
- NFA has one start state
- NFA requires more time
- The number of states in NFA is more than those in DFA
- You can have null move ($\lambda, \varepsilon$) in NFA 

- [ ] Differences between **NFA** and **DFA**

### Obtaining a minimal DFA using Brzozowski's Algorithm

Formula: Minimal DFA = subset(reverse(subset(reverse(NFA))))

#### Example
convert to minimal DFA with Brzozowski's Algorithm

(a|b)* cd

1. convert RE to NFA using Thompson
2. Reverse the NFA

Perform analysis of after reduction Number of NFA States, Number of DFA States 
percentage reduction 

O($nlogn$) Hopcroft
O($2^{n}$)

### Obtaining a minimal DFA using Hopcroft Algorithm




## Misc
- [x] Assignment (Tuesday 11 am) - Write matric no, name, signature at the top and bottom of the scanned book save the file as matric.
	  1. Highlight the advantages and disadvantages of all the parameter passing mechanisms.
	  2. Examine the function of the activation record in parameter passing.
	  *(Due Tuesday next week at 1100hrs)*
- [x] discuss the structure of the heap with the aid of diagrams
