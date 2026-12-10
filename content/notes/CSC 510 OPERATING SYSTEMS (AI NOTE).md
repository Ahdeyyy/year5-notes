---
tags:
  - school
  - 500L
  - csc510
  - operating-systems
  - distributed-systems
  - concurrency
  - ai-generated
context: school
author: Antigravity (AI Assistant)
ai_generated: true
course: CSC 510 - Operating Systems II
lecturers:
  - Prof. (Mrs.) Florence A. Oladeji
  - Dr. S. Akinboro
related:
  - "[[CSC 510 OPERATING SYSTEMS II]]"
created: 2026-12-09
status: complete
Folders:
  - 1st-semester
  - 500L
  - School
publish: true
---

# CSC 510: Operating Systems II — Comprehensive Study Guide

> [!note] AI-Generated Note
> This comprehensive study guide was written by **Antigravity (AI Assistant)** for **CSC 510 (Operating Systems II)**, Department of Computer Science, University of Lagos (Prof. F. A. Oladeji & Dr. S. Akinboro). It covers the full **CSC 314 (Operating Systems I) revision** alongside all **CSC 510 core topics and subtopics**, extended with textbook-level depth (Silberschatz et al., Stallings, Bacon & Harris, Nutt, Uwadia/Oladeji/Williams) for undergraduate exam mastery. Review, verify, and express ideas in your own words before any academic submissions.

---

## Course Architecture & Master Map

CSC 510 builds directly on **CSC 314 (Operating Systems I)** foundations—processes, scheduling, memory, I/O, and file systems—and extends into **concurrent, multiprocessor, virtualized, distributed, fault-tolerant, and secure operating systems**.

```mermaid
flowchart TB
    subgraph F["Part I: CSC 314 Revision (OS I Foundations)"]
        M1["Mod 1: OS Fundamentals, Structures & Platforms"]
        M2["Mod 2: Processes, Control Tables, Threads & Scheduling"]
        M3["Mod 3: Memory Management & Virtual Memory"]
        M4["Mod 4: I/O Subsystem, Interrupts, Storage & File Systems"]
    end

    subgraph C["Part II: Concurrency & Synchronization"]
        M5["Mod 5: Multiprocessing, Mutual Exclusion & Deadlocks"]
    end

    subgraph D["Part III: Distributed Operating Systems & Reliability"]
        M6["Mod 6: Distributed Architecture, NOS/DOS & Clocks"]
        M7["Mod 7: Distributed Coordination, Deadlocks & Consensus"]
        M8["Mod 8: Distributed Resources & Load Balancing"]
        M9["Mod 9: Fault Tolerance & Recovery"]
    end

    subgraph S["Part IV: Security & Practical Systems"]
        M10["Mod 10: Protection, Malware Defense & Audit Trails"]
        M11["Mod 11: CLI Editors, Batch Scripting & C/Linux Systems"]
    end

    F --> C
    C --> D
    C --> S
    D --> S
```

### Course Topic Index

| Part | Module & Core Topics | Key Subtopics |
| :--- | :--- | :--- |
| **Part I: CSC 314 Revision** | [[#Module 1: Operating System Fundamentals, Structures & Taxonomy\|Module 1: OS Fundamentals & Platforms]] | Booting, OS Placement & Services, 6 Resource Modules, Kernel Structures, Single-User vs. Multi-User, Windows/Linux/macOS, Embedded & Mobile OS, Virtualization & Containers |
| **Part I: CSC 314 Revision** | [[#Module 2: Process Management, Threads, Task Manager & CPU Scheduling\|Module 2: Processes, Threads & Scheduling]] | OS Control Tables, PCB, 5-State & 7-State Models, Process Interleaving, Creation/Suspension, Threads, Task Manager Internals, CPU Scheduling Algorithms |
| **Part I: CSC 314 Revision** | [[#Module 3: Memory Management & Virtual Memory\|Module 3: Memory & Virtual Memory]] | Base/Limit Protection, Contiguous Allocation (First/Best/Worst Fit), Fragmentation & Compaction, Paging & TLB, x86 Segmentation with Paging, Demand Paging, Page Replacement & Thrashing |
| **Part I: CSC 314 Revision** | [[#Module 4: I/O Subsystem, Interrupts, Mass Storage & File Systems\|Module 4: I/O, Interrupts, Disk & Files]] | Multi-Bus & External Device Architecture, I/O Channels, Buffering & Error Detection, Programmed/Interrupt/DMA I/O, IVT/IDT, Disk Geometry/Scheduling, RAID, FAT & Directory Systems |
| **Part II: Concurrency** | [[#Module 5: Concurrent Operating Systems, Synchronization & Deadlocks\|Module 5: Concurrent OS & Synchronization]] | Multiprocessing Classes, Superscalar ILP & Hazards, Cooperation & Resource Types, Race Conditions, Critical Section, Deadlocks & Banker's Algorithm, Semaphores, Monitors, Message Passing, Classical Problems, Multi-Platform ME |
| **Part III: Distributed OS** | [[#Module 6: Distributed Systems — Architecture & Theoretical Foundations\|Module 6: Distributed Architecture & Clocks]] | DOS vs. NOS vs. Middleware, Transparency, Physical Clocks (Cristian/Berkeley/NTP), Lamport & Vector Clocks, Chandy-Lamport Snapshots, CAP & FLP |
| **Part III: Distributed OS** | [[#Module 7: Distributed Coordination, Deadlocks & Agreement Protocols\|Module 7: Coordination & Consensus]] | Distributed Mutual Exclusion (Ricart-Agrawala, Maekawa, Token Ring, Suzuki-Kasami), Distributed Deadlocks (Wait-Die/Wound-Wait, Edge-Chasing), Elections (Bully/Ring), Byzantine Generals, 2PC/3PC, Paxos & Raft |
| **Part III: Distributed OS** | [[#Module 8: Distributed Resource Management & Load Balancing\|Module 8: Distributed Resources & Load Balancing]] | Distributed File Systems (NFS, AFS, GFS/HDFS), Distributed Shared Memory & Consistency Models, SMP & Distributed Load Balancing, Process Migration |
| **Part III: Distributed OS** | [[#Module 9: Fault Tolerance & Recovery\|Module 9: Fault Tolerance & Recovery]] | Dependability, Failure Models, Redundancy/TMR, Checkpointing & Domino Effect, Coordinated Checkpointing, Message Logging & WAL |
| **Part IV: Security & Systems** | [[#Module 10: Protection, Security, Malware Defense & Audit Trails\|Module 10: Security, Malware & Audits]] | CIA & AAA, Privilege Rings & Reference Monitor, Access Matrix/ACL/Capabilities/DAC/MAC/RBAC, File Protections (Windows/Linux/macOS), Virus & Malware Defenses, OS Audit Trails |
| **Part IV: Security & Systems** | [[#Module 11: Command-Line Editors, Batch Scripting & C/Linux Systems Programming\|Module 11: CLI, Scripting & C/Linux]] | Windows vs. Linux CLI Editors, Batch Files & Shell Scripts, UNIX/Linux Commands, POSIX C System Calls & CPU Scheduler Implementation |
| **Exam Prep** | [[#Module 12: High-Yield Exam Revision Cheat Sheet\|Module 12: Exam Revision Cheat Sheet]] | Core Formulas, High-Yield Distinctions & Practice Exam Questions |

---

> [!tip] Part I: CSC 314 Revision (Operating Systems I Foundations)
> Modules 1 through 4 provide a complete, self-contained revision of **Operating Systems I (CSC 314)**—covering OS placement and services, OS control tables, process states and interleaving, CPU scheduling, memory hierarchy and virtual memory, I/O hardware/DMA/interrupts, and file allocation—serving as the prerequisite foundation for CSC 510.

# Module 1: Operating System Fundamentals, Structures & Taxonomy

## 1.1 What Makes an OS Indispensable?

An **Operating System (OS)** is an indispensable suite of system programs that acts as an **intermediary** between users/application programs and raw computer hardware, serving simultaneously as an **extended machine** (abstracting hardware complexity) and a **resource manager** (allocating CPU, RAM, I/O, files, and communication channels fairly and efficiently).

### Bootstrapping Sequence
1. **Power-On & Firmware (BIOS / UEFI):** Runs Power-On Self-Test (POST), initializes hardware, and locates the bootable medium (MBR/GPT).
2. **Bootloader (e.g., GRUB, Windows Boot Manager):** Loads the OS kernel image from secondary storage into main memory (RAM).
3. **Kernel Initialization:** Partitions RAM, initializes the Interrupt Vector/Descriptor Table, mounts the root filesystem, loads resident OS modules/drivers, and executes startup scripts (`init`/`systemd` or Windows `smss.exe`/`wininit.exe`).
4. **Handoff to User Space:** Starts login shell / desktop environment so users can launch applications.

### Core Objectives (Goals) of an OS
1. **Convenience:** Makes the computer easier to use by shielding humans from bare-metal hardware details.
2. **Efficiency:** Maximizes utilization of hardware resources (CPU, RAM, I/O bandwidth) under contention.
3. **Ability to Evolve:** Modular design allowing hardware upgrades, OS patches, and new services to be introduced without breaking existing functionality.

---

## 1.2 OS as a Resource Manager: The Six Core Modules

```mermaid
flowchart TB
    subgraph K["Operating System Kernel (Resource Manager)"]
        PMM["Process Management (Creation, PCB, States, Scheduling, Interrupts)"]
        MMM["Memory Management (Loading, Swapping, Address Resolution, Coalescing)"]
        DMM["Device / I-O Management (Drivers, System Bus, Buffering, DMA, Spooling)"]
        FMS["File Management System (Creation, Directories, Access, Deletion/ZAP)"]
        NDM["Network / Distributed Module (Protocols, NIC Config, Remote Transfer)"]
        CMS["Concurrency Management (IPC, Synchronization, Deadlock Prevention)"]
    end

    U["Users & Application Programs"] --> UI["System Calls / CLI / GUI / APIs"]
    UI --> K
    K --> HW["Hardware: CPU(s), Main Memory (RAM), Disks, I/O Controllers, NIC"]
```

### OS Placement & Layered View of Operating System Services

In a computer system, the OS sits directly above the bare hardware and mediates every request from system utilities, compilers, applications, and users:

```mermaid
flowchart TB
    subgraph Svc["Operating System Services"]
        USvc["User-Facing Services: Program Execution, I/O Ops, File Systems, IPC, Error Detection"]
        SSvc["System-Efficiency Services: Resource Allocation, Accounting, Protection & Security"]
    end

    Users["Users (Interactive / Batch / Remote)"] --> Apps["Application Programs (Browsers, Compilers, Databases, Editors)"]
    Apps --> UI["User Interfaces (GUI / CLI / Batch) & System Call Interface"]
    UI --> Svc
    Svc --> HW["Computer Hardware (CPU, RAM, Storage, I/O Devices, Network)"]
```

### Dual View of OS Services
- **User-Facing Services:** User Interface (CLI/GUI/Batch), Program Execution, I/O Operations, File-System Manipulation, Inter-Process Communication (shared memory & message passing), and Error Detection & Debugging (monitoring CPU/RAM hardware, I/O devices, and user programs to take corrective action).
- **System-Efficiency Services:**
  - **Resource Allocation:** Special allocation code for CPU cycles, main memory, and file storage; general request/release code for I/O devices when multiple users or jobs run concurrently.
  - **Accounting:** Tracking *who* uses *what* resource, *how much*, and *for how long* (billing, quota enforcement, performance tuning).
  - **Protection & Security:** *Protection* controls internal access of concurrent processes/users to system resources; *Security* defends the system from external threats via user authentication and perimeter/I/O defense. (*"A chain is only as strong as its weakest link."*)

---

## 1.3 OS Architectural Structures

| Architecture    | Design Principle                                                                                                                    | Advantages                                                       | Disadvantages                                                                 | Examples                                               |
| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------- | :---------------------------------------------------------------------------- | :----------------------------------------------------- |
| **Monolithic**  | Entire OS runs in a single kernel address space (Ring 0).                                                                           | High performance (direct function calls, no IPC overhead).       | Tightly coupled; a single buggy driver can crash the entire OS.               | Traditional UNIX, Linux (with Loadable Kernel Modules) |
| **Layered**     | OS divided into hierarchical layers ($L_0$ hardware to $L_n$ UI); layer $i$ only calls layer $i-1$.                                 | Clean modularity, easier debugging and verification.             | Hard to strictly define layers; extra overhead crossing boundaries.           | THE system, MULTICS                                    |
| **Microkernel** | Only minimal essentials (IPC, basic scheduling, low-level address spaces) run in kernel mode; drivers/FS run as user-space servers. | High reliability, fault isolation, easy extensibility, security. | Higher performance overhead from frequent user/kernel context switches & IPC. | Mach, QNX, L4, MINIX 3                                 |
| **Hybrid**      | Combines microkernel modularity with monolithic speed by placing critical services/drivers inside kernel space.                     | Balanced performance and structured modularity.                  | Less strict fault isolation than pure microkernels.                           | Windows NT, macOS (XNU)                                |
| **Exokernel**   | Kernel only multiplexes raw hardware securely; library OSes (`libOS`) implement abstractions in user space.                         | Extreme application-specific performance.                        | Complex library OS development.                                               | MIT Exokernel, Unikernels                              |

---

## 1.4 Single-User OS vs. Multi-User OS

| Dimension | Single-User, Single-Task | Single-User, Multi-Tasking | Multi-User, Multi-Tasking |
| :--- | :--- | :--- | :--- |
| **Concurrent Users** | 1 user at a time | 1 interactive user at a time | Many simultaneous users (local or remote SSH/RDP) |
| **Concurrency** | One process runs to completion | Multiple processes interleaved/parallel for one user | Multiple users each running multiple processes |
| **Memory Protection** | None or minimal | Process isolation (virtual memory) | Strict user & process isolation + per-user quotas |
| **Authentication & ACLs** | Not required | Basic user login | Mandatory authentication, UID/GID/SID, fine-grained ACLs |
| **Resource Accounting** | Minimal | Basic telemetry | Full per-user CPU, disk quota, and audit accounting |
| **Scheduler Goal** | N/A | Low interactive latency | Fairness across users (e.g., Fair-Share / CFS group scheduling) |
| **Examples** | MS-DOS, Palm OS | Classic Mac OS, Windows 95/98 | Linux, UNIX, Windows Server, z/OS |

---

## 1.5 Modern Desktop & Server OS Architectures (Windows, Linux, macOS)

| Feature | Windows OS | Linux OS | macOS |
| :--- | :--- | :--- | :--- |
| **Kernel Type** | **Hybrid** (Windows NT Kernel + HAL + Executive) | **Monolithic Modular** (Loadable Kernel Modules `.ko`) | **Hybrid — XNU** (*X is Not Unix*: Mach microkernel + BSD subsystem + I/O Kit) |
| **Standards / Lineage** | Win32 / WinRT APIs (+ WSL2 for Linux compatibility) | POSIX-compliant, open-source GNU/Linux (GPLv2) | Certified **UNIX 03** (Darwin open-source base) |
| **Primary File System** | **NTFS** (journaling, ACLs, EFS, ADS), ReFS | **ext4**, XFS, Btrfs, ZFS (unified via VFS) | **APFS** (Apple File System: CoW, snapshots, native encryption) |
| **Configuration Store** | Hierarchical binary **Windows Registry** (`HKLM`, `HKCU`) | Plain-text files in `/etc` & virtual `/proc`, `/sys` | Property Lists (`.plist`) & `defaults` / Open Directory |
| **Scheduling** | Priority-driven preemptive thread scheduler (32 priority levels, priority boosting) | **CFS** (Completely Fair Scheduler using RB-tree) / **EEVDF** (modern Linux 6.6+) | Mach thread scheduler with QoS classes & Grand Central Dispatch (GCD) |
| **Key Security Pillars** | UAC, Windows Defender, BitLocker, HVCI/VBS, Active Directory, NTFS ACLs | Discretionary `rwx`, POSIX ACLs, **SELinux/AppArmor**, namespaces/cgroups, `seccomp` | **SIP** (System Integrity Protection), Gatekeeper, XProtect, FileVault, TCC, Signed System Volume |
| **Standout Strengths** | Enterprise dominance (AD), broad hardware/gaming support, backwards compatibility | Server/cloud/supercomputer dominance, total customizability, containers, zero licensing cost | Hardware-software vertical integration (Apple Silicon), polished Quartz/Metal UI, native UNIX toolchain |

---

## 1.6 Embedded OS & Mobile Operating Systems

### Embedded Operating Systems
An **Embedded OS** is a specialized OS engineered for dedicated hardware performing constrained, domain-specific functions (automotive ECUs, medical pacemakers, industrial PLCs, routers, IoT sensors).
- **Core Characteristics:**
  - **Deterministic Real-Time Behavior (RTOS):** Correctness depends not only on logical results but also on **meeting deadlines**.
    - *Hard Real-Time:* Missing a deadline causes catastrophic failure (airbag deployment, flight control). Uses **Rate-Monotonic Scheduling (RMS)** (static priority $\propto 1/\text{period}$) or **Earliest Deadline First (EDF)** (dynamic priority).
    - *Soft Real-Time:* Missing occasional deadlines degrades quality without failure (audio/video streaming).
  - **Minimal Footprint:** Small ROM/Flash and RAM usage (often kilobytes); executes in place (XIP).
  - **Low Power & High Reliability:** Watchdog timers, deep-sleep states, no human operator intervention.
  - **Examples:** FreeRTOS, VxWorks, QNX Neutrino, Zephyr, Embedded Linux (Yocto).

### Mobile Operating Systems
Mobile OSes bridge desktop power with embedded constraints (battery, thermal envelope, touch UI, intermittent wireless connectivity, rich sensors).

```mermaid
flowchart LR
    subgraph Android["Android Architecture"]
        A1["Apps (Kotlin/Java)"] --> A2["Java API Framework"]
        A2 --> A3["ART Runtime & Native C/C++ Libs"]
        A3 --> A4["Hardware Abstraction Layer (HAL)"]
        A4 --> A5["Modified Linux Kernel (Binder IPC, WakeLocks, SELinux)"]
    end

    subgraph iOS["iOS Architecture"]
        I1["Apps (Swift/Obj-C)"] --> I2["Cocoa Touch (UIKit / SwiftUI)"]
        I2 --> I3["Media & Core Services"]
        I3 --> I4["Core OS (Darwin / XNU Kernel & Secure Enclave)"]
    end
```

- **Distinctive OS Mechanisms in Mobile:**
  - **Aggressive Lifecycle & Power Management:** Apps are frozen/terminated in the background (Android *Doze* & *Low Memory Killer*, iOS background execution limits) rather than swapping to flash storage (to avoid flash wear and battery drain).
  - **App-Level Sandboxing:** Every app runs under its own unique UID (Android) or strict sandbox profile (iOS), enforcing runtime permissions for camera, GPS, microphone, and contacts.

---

## 1.7 Creation of Virtual Systems (Virtualization & Containers)

**Virtualization** creates an abstraction layer that decouples logical computing resources from physical hardware, enabling multiple isolated guest environments to share a single host machine.

```mermaid
flowchart TB
    subgraph T1["Type-1: Bare-Metal Hypervisor"]
        T1A["Guest OS + Apps"] --> T1H["Hypervisor (ESXi / KVM / Xen / Hyper-V)"]
        T1B["Guest OS + Apps"] --> T1H
        T1H --> T1HW["Physical Hardware"]
    end

    subgraph T2["Type-2: Hosted Hypervisor"]
        T2A["Guest OS + Apps"] --> T2H["Hypervisor (VirtualBox / VMware Workstation)"]
        T2H --> T2OS["Host OS"]
        T2OS --> T2HW["Physical Hardware"]
    end

    subgraph CT["OS-Level Virtualization (Containers)"]
        C1["App A + Bins/Libs"] --> CE["Container Engine (Docker / containerd)"]
        C2["App B + Bins/Libs"] --> CE
        CE --> COS["Shared Host OS Kernel (Namespaces + cgroups)"]
        COS --> CHW["Physical Hardware"]
    end
```

### Virtualization Techniques (Popek & Goldberg Requirements)
1. **Trap-and-Emulate:** Guest OS runs in unprivileged user mode; privileged instructions trap to the hypervisor (VMM), which emulates them.
2. **Binary Translation (Full Virtualization):** Used when an ISA has *sensitive non-privileged instructions* (classic x86) that fail silently instead of trapping; the VMM rewrites unsafe basic blocks dynamically at runtime.
3. **Paravirtualization:** Guest OS source code is modified to replace privileged instructions with explicit **hypercalls** to the VMM (e.g., Xen PV).
4. **Hardware-Assisted Virtualization:** Modern CPUs (**Intel VT-x**, **AMD-V**) introduce an extra privilege mode (*VMX Root* for VMM, *VMX Non-Root* for Guest) plus **EPT/NPT** (Extended/Nested Page Tables) for near-native memory translation speed.
5. **OS-Level Virtualization (Containers):** No guest kernel! Uses Linux **namespaces** (isolating PID, network, mount, UTS, IPC, user views) and **cgroups** (enforcing CPU/RAM/I/O quotas) for millisecond startup and minimal overhead.

---

# Module 2: Process Management, Threads, Task Manager & CPU Scheduling

## 2.1 Process Concept, OS Control Tables & Process Control Block (PCB)

A **process** is a *program in execution*—an active entity (unlike a passive program stored on disk) that can be assigned to and executed on a processor. Its two essential elements are **program code** and a **set of data** associated with that code, laid out in memory across four segments:
1. **Text section:** Executable program code.
2. **Data section:** Global and static variables.
3. **Heap:** Dynamically allocated memory (`malloc`/`new`).
4. **Stack:** Temporary function call frames, parameters, local variables, return addresses.

### Resources vs. OS Resource Control Tables
To manage all physical and logical resources concurrently, the OS maintains **four interconnected kernel control tables** (Stallings):

```mermaid
flowchart LR
    PT["Process Tables (PCBs): PID, State, Context, Priority"] --> MT["Memory Tables: RAM/Virtual Frames, Protection, Sharing"]
    PT --> IOT["I/O Tables: Device Availability, Transfer Status, Buffers"]
    PT --> FT["File Tables: File Location, Open Status, Access Rights"]
```

- **Memory Tables:** Track allocation of main (real) and secondary (virtual) memory to processes, protection attributes, and shared memory regions.
- **I/O Tables:** Track whether an I/O device is available or assigned, the status of in-progress I/O transfers, and the source/destination RAM buffers.
- **File Tables:** Track file existence, disk location, current file pointer, status (open/closed), and access permissions.
- **Process Tables:** Anchor every process via its **Process Control Block (PCB)**, cross-referencing entries in the Memory, I/O, and File tables.

### Process Control Block (PCB) Structure
The **PCB** (e.g., `struct task_struct` in Linux, `EPROCESS` in Windows) describes the complete state and resource ownership of a process:

| PCB Component | Contents & Purpose |
| :--- | :--- |
| **Process Identifier (PID)** | Unique ID distinguishing the process (plus Parent PID `PPID`, User ID `UID`). |
| **Process State** | Current lifecycle state (`New`, `Ready`, `Running`, `Blocked`, `Exit`, `Suspended`). |
| **Priority** | Scheduling priority level and scheduling queue pointers. |
| **Program Counter (PC)** | Address of the next machine instruction to execute. |
| **CPU Context / Registers** | Saved general-purpose registers, stack pointer (SP), status flags (PSW) for context switching. |
| **Memory Pointers** | Base/limit registers, page table pointer (`CR3`), segment tables, shared memory descriptors. |
| **I/O Status Information** | Open file descriptor table, allocated I/O devices, pending I/O requests. |
| **Accounting Information** | CPU time consumed, wall-clock time, time limits, page fault counts. |

> [!tip] Context Switching Overhead
> Switching the CPU from process $P_1$ to $P_2$ requires saving $P_1$'s state into $PCB_1$, loading $P_2$'s state from $PCB_2$, and flushing/reloading memory mappings (TLB). Context switching is **pure overhead**—no useful user work happens during the switch.

---

## 2.2 Process State Models (5-State & 7-State Extension) & Process Interleaving

Modern OSes extend the classical **5-State Model** (*New, Ready, Running, Blocked, Exit*) into the **7-State (Two-Suspend) Model** to handle **swapping** when main memory is oversubscribed or processes are explicitly suspended:

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Ready : Admit (RAM available)
    New --> ReadySuspend : Admit (RAM full)

    Ready --> Running : Dispatch (Short-term Scheduler)
    Running --> Ready : Time Quantum Expired / Preemption
    Running --> Blocked : Event Wait (I/O, Semaphore, Message)
    Running --> Exit : Halt / Abort / Completion

    Blocked --> Ready : Event Occurs (I/O Complete)

    Ready --> ReadySuspend : Swap Out (Suspend)
    ReadySuspend --> Ready : Swap In (Activate)

    Blocked --> BlockedSuspend : Swap Out (Free RAM)
    BlockedSuspend --> Blocked : Swap In (Activate)
    BlockedSuspend --> ReadySuspend : Event Occurs (while on disk)

    Exit --> [*]
```

### Flow of a Created Process, Blocking & Single-CPU Interleaving
When a process is created, the OS allocates a **PCB**, loads/buffers its image into RAM, and places it in the **Ready Queue**. On a **uniprocessor**, concurrency is an illusion created by the **Dispatcher** rapidly **interleaving** processes whenever a running process's time quantum expires or it blocks on an I/O request:

```mermaid
sequenceDiagram
    participant D as OS Dispatcher
    participant A as Process A
    participant B as Process B
    participant C as Process C

    D->>A: Dispatch A (Running)
    Note over A: Executes instructions until Time-Out
    A-->>D: Timer Interrupt (A moves to Ready Queue)
    D->>B: Dispatch B (Running)
    Note over B: Issues Disk I/O Request
    B-->>D: Trap to OS (B moves to Blocked Queue)
    D->>C: Dispatch C (Running)
    Note over C: Executes while B waits on I/O
    C-->>D: Timer Interrupt (C moves to Ready Queue)
    D->>A: Resume A from saved PCB context
```

### Reasons for Process Creation & Process Suspension

| Reasons for Process Creation (Spawning) | Reasons for Process Suspension (Swapping Out) |
| :--- | :--- |
| **New Batch Job:** OS reads next job from batch control stream and admits it. | **Swapping:** OS needs to release sufficient RAM to bring in a ready process. |
| **Interactive Logon:** User logs into a terminal or desktop session (shell spawned). | **Other OS Reason:** OS suspects a process is malfunctioning or causing a problem. |
| **Created by OS for a Service:** OS spawns a background daemon (e.g., print spooler) so users aren't blocked. | **Interactive User Request:** User pauses execution for debugging or resource control (`Ctrl+Z`). |
| **Spawned by Existing Process:** Parent explicitly creates a child process for modularity/parallelism (`fork()` / `CreateProcess()`). | **Timing:** Process executes periodically (e.g., accounting/monitor daemon) and is suspended between runs. |
| | **Parent Process Request:** Parent suspends a child to examine/modify it or coordinate descendant activity. |

- **Core Operations on a Process:** Creation (spawning), Scheduling/Dispatching, Swapping (RAM $\leftrightarrow$ Virtual RAM), Blocking/Suspension, Resuming/Waking up, Priority or Address-Space modification, Process Migration, and Termination/Deletion (`kill`).

---

## 2.3 Threads & Multithreading Models

A **Thread** (lightweight process) is the basic unit of CPU utilization within a process.
- **Shared among sibling threads of a process:** Code section, data section, heap, open files, signals.
- **Private to each thread:** Thread ID (TID), Program Counter (PC), Register set, and Execution Stack.

| Multithreading Model | Mapping (User : Kernel) | Characteristics |
| :--- | :---: | :--- |
| **Many-to-One** | $N : 1$ | Fast user-level thread switching, but one blocking system call blocks the entire process; no true multicore parallelism. |
| **One-to-One** | $1 : 1$ | True multicore parallelism; blocking one thread does not block others. Higher kernel overhead. Used by **Linux (`pthreads`)** and **Windows**. |
| **Many-to-Many** | $M : N$ | Multiplexes $M$ user threads onto $N \le M$ kernel threads. Balances concurrency and overhead (e.g., Go goroutine runtime, Erlang BEAM). |

---

## 2.4 Task Manager Module Internals

The **Task Manager** (Windows `taskmgr.exe`; Linux equivalents: `top`, `htop`, `ps`, `systemd-cgtop`, GNOME System Monitor; macOS: *Activity Monitor*) is the user-facing diagnostic window into the OS's **Process Management**, **Memory Management**, **I/O**, and **Accounting** modules.

### Internal Mechanism
Rather than inventing its own metrics, Task Manager queries kernel telemetry APIs (Windows: `NtQuerySystemInformation`, Performance Counters, WMI/ETW; Linux: virtual pseudo-filesystem `/proc/<pid>/stat`, `/proc/meminfo`) to read live **PCB / EPROCESS**, page-table, and I/O counters.

### Functional Modules of Windows Task Manager
1. **Processes Tab:** Categorizes running programs into *Apps*, *Background Processes*, and *Windows Processes*; displays real-time CPU %, RAM, Disk I/O, Network, GPU, and Power Usage; allows **End Task** (graceful `WM_CLOSE` or forced termination).
2. **Performance Tab:** Real-time telemetry graphs for CPU (utilization, base/boost clock, logical processors, context switches/threads/handles, uptime), Memory (Committed, Cached, Paged/Non-paged pool), Disk (active time, read/write latency), Ethernet/Wi-Fi, and GPU engines.
3. **App History Tab:** Accounting records of cumulative CPU time and network data consumed by UWP/modern apps over time.
4. **Startup Apps Tab:** Manages auto-exec entries (Registry `Run` keys & Startup folders) and estimates **BIOS/Boot Impact** (High/Medium/Low).
5. **Users Tab:** Multi-user session breakdown showing aggregate resource consumption per logged-in user account (with ability to disconnect or sign off sessions).
6. **Details Tab:** Raw process-level view exposing exact **PID**, **Status** (`Running`, `Suspended`), **User Name**, **Base Priority** (Real-time, High, Above Normal, Normal, Below Normal, Low), **CPU Affinity** (pinning a process to specific cores), **Analyze Wait Chain** (deadlock inspection!), and **Dump File Creation**.
7. **Services Tab:** Controls background OS daemons/services managed by the Service Control Manager (SCM) (`Running` / `Stopped`).

---

## 2.5 CPU Scheduling: Queues, Objectives & Algorithms

```mermaid
flowchart LR
    JobPool["Job Pool (Disk)"] -->|"Long-Term Scheduler (Admit)"| ReadyQ["Ready Queue (RAM)"]
    ReadyQ -->|"Short-Term Scheduler (Dispatch)"| CPU["CPU Execution"]
    CPU -->|"Exit"| Done["Terminated"]
    CPU -->|"Time Quantum Expired"| ReadyQ
    CPU -->|"I/O or Event Request"| IOQ["I/O & Wait Queues"]
    IOQ -->|"I/O Complete"| ReadyQ
    ReadyQ -->|"Medium-Term (Swap Out)"| Swap["Swap Space (Disk)"]
    Swap -->|"Medium-Term (Swap In)"| ReadyQ
```

### Scheduling Performance Metrics (Exam Formulas)
- **CPU Utilization:** Percentage of time CPU is busy (maximize, ideally 40%–90%).
- **Throughput:** Number of processes completed per unit time (maximize).
- **Turnaround Time ($TAT$):** Total time from arrival to completion:
  $$TAT = \text{Completion Time} - \text{Arrival Time}$$
- **Waiting Time ($WT$):** Total time spent waiting in the ready queue:
  $$WT = TAT - \text{Burst Time}$$
- **Response Time ($RT$):** Time from arrival until the *first* CPU response (critical for interactive/time-sharing systems):
  $$RT = \text{First Start Time} - \text{Arrival Time}$$
- **Graceful Degradation:** Under heavy load, performance degrades smoothly rather than collapsing (thrashing).

### Classical CPU Scheduling Algorithms

| Algorithm | Preemptive? | Selection Criterion | Key Strengths | Key Weaknesses |
| :--- | :---: | :--- | :--- | :--- |
| **FCFS / FIFO** | No | Earliest arrival time | Simple, zero starvation | **Convoy Effect** (short I/O-bound jobs stuck behind long CPU-bound job); poor response time for time-sharing |
| **SJF (Shortest Job First)** | No | Smallest next CPU burst | **Provably optimal** minimum average waiting time (non-preemptive) | Cannot know future burst length exactly (estimated via exponential averaging $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$); **starvation** of long jobs |
| **SRTF (Shortest Remaining Time First)** | Yes | Smallest remaining CPU burst | Optimal minimum average waiting time overall | Higher context-switch overhead; starvation of long jobs |
| **Round Robin (RR)** | Yes | FIFO with fixed time quantum $q$ | Excellent interactive **response time**; fair, no starvation | If $q$ too large $\rightarrow$ degrades to FIFO; if $q$ too small $\rightarrow$ excessive context-switch overhead |
| **Priority Scheduling** | Static (No) or Rate-based (Yes) | Highest priority number/rank | Supports critical real-time/OS tasks | **Indefinite blocking (Starvation)** of low-priority jobs — solved by **Aging** (gradually raising priority of waiting processes) |
| **MLFQ (Multilevel Feedback Queue)** | Yes | Multiple priority queues; processes demoted if they consume full quantum, promoted via aging | Adapts dynamically to separate interactive I/O-bound jobs from CPU-bound jobs | Complex to tune (queue count, quanta, promotion thresholds) |

### Worked Exam Example (FCFS vs. SJF vs. RR with $q=4$)

Given processes arriving at $t=0$: $P_1$ (Burst = 8), $P_2$ (Burst = 4), $P_3$ (Burst = 2):

1. **FCFS (`P1 -> P2 -> P3`):**
   - Completion: $P_1=8,\; P_2=12,\; P_3=14$
   - Waiting Times: $P_1=0,\; P_2=8,\; P_3=12 \implies \text{Avg } WT = \frac{0+8+12}{3} = \mathbf{6.67}$
2. **SJF (`P3 -> P2 -> P1`):**
   - Completion: $P_3=2,\; P_2=6,\; P_1=14$
   - Waiting Times: $P_3=0,\; P_2=2,\; P_1=6 \implies \text{Avg } WT = \frac{0+2+6}{3} = \mathbf{2.67}$ (Optimal!)
3. **Round Robin ($q=4$) (`P1(4) -> P2(4) -> P3(2) -> P1(4)`):**
   - Completion: $P_2=8,\; P_3=10,\; P_1=14$
   - Waiting Times: $P_1 = 14-8 = 6,\; P_2 = 8-4 = 4,\; P_3 = 10-2 = 8 \implies \text{Avg } WT = \frac{6+4+8}{3} = \mathbf{6.00}$, while average **Response Time** drops dramatically to $\frac{0+4+8}{3} = 4.00$ (vs. $6.67$ in FCFS).

---

# Module 3: Memory Management & Virtual Memory

## 3.1 Memory Hardware, Hierarchy & Address Protection

Only **CPU registers** (1 clock cycle) and **Main Memory / RAM** (tens to hundreds of cycles, causing stalls mitigated by L1/L2/L3 **Cache**) can be accessed directly by the CPU.

### Logical vs. Physical Address Space & Hardware Protection
- **Logical (Virtual) Address:** Generated by the CPU.
- **Physical Address:** Seen by the memory unit (RAM) after translation by the **Memory Management Unit (MMU)**.
- **Base and Limit Registers:** Define the legal contiguous address space for a process. Every user-mode memory access $a$ is hardware-checked:
  $$\text{Base} \le a < \text{Base} + \text{Limit}$$
  Violating this triggers a hardware trap (segmentation fault / addressing error) into the OS.

### Contiguous Allocation & Dynamic Storage Allocation
RAM is partitioned into **Resident OS** (low memory with Interrupt Vector Table) and **User Processes** (high memory). To allocate a process of size $n$ into a list of free memory holes:
- **First-Fit:** Allocate the *first* hole large enough. Fast and generally good utilization.
- **Best-Fit:** Allocate the *smallest* hole large enough (searches full list unless size-sorted). Produces tiny unusable leftover holes.
- **Worst-Fit:** Allocate the *largest* hole. Produces the largest leftover hole, often worse in both speed and utilization than First-Fit and Best-Fit.

### Fragmentation & Coalescing / Compaction
- **External Fragmentation:** Total free memory is sufficient to satisfy a request, but it is scattered into non-contiguous holes. (*50-percent rule:* under First-Fit, given $N$ allocated blocks, roughly $0.5N$ blocks are lost to fragmentation.)
  - *Remedies:* **Coalescing** adjacent free holes on deallocation, **Compaction** (shuffling allocated blocks together — requires **dynamic execution-time relocation**), or non-contiguous allocation (**Paging / Segmentation**).
- **Internal Fragmentation:** Allocated memory partition/page is slightly larger than requested; the unused space *inside* the allocated unit is wasted (e.g., last page of a process).

---

## 3.2 Paging, TLB, Segmentation & Intel x86 Architecture

### Paging (Eliminates External Fragmentation)
- Physical memory is divided into fixed-size **Frames**; logical memory is divided into same-size **Pages** (typically $4\text{ KB}$).
- A logical address splits into **Page Number ($p$)** and **Page Offset ($d$)**:
  - For a logical address space of $2^m$ bytes and page size $2^n$ bytes: $p$ uses $(m - n)$ bits, $d$ uses $n$ bits.
- **Translation Lookaside Buffer (TLB):** Fast associative hardware cache storing recent $(p \to f)$ translations to avoid double memory accesses.

```mermaid
flowchart LR
    CPU["CPU Logical Address (p, d)"] --> TLB{"TLB Lookup"}
    TLB -->|"TLB Hit (alpha)"| Frame["Frame f + Offset d"]
    TLB -->|"TLB Miss (1 - alpha)"| PT["Page Table in RAM (CR3 + p)"]
    PT -->|"Update TLB"| Frame
    Frame --> RAM["Physical Memory (RAM)"]
```

- **Effective Access Time (EAT) Formula:** Let $\alpha$ = TLB hit ratio, $\epsilon$ = TLB lookup time, $m$ = memory access time:
  $$\text{EAT} = \alpha(\epsilon + m) + (1 - \alpha)(\epsilon + 2m) = \epsilon + (2 - \alpha)m$$

### Segmentation & Intel Pentium (x86) Segmentation with Paging
- **Pure Segmentation:** Divides logical memory into variable-sized programmer-visible units (Code, Stack, Heap, Data). Logical address = $\langle s, d \rangle$. Checked against `Segment Table` (Base + Limit). Suffers from *external fragmentation*.
- **Intel x86 / Pentium (Segmentation with Paging):** Combines both!
  1. Logical address $\langle \text{Selector}, \text{Offset} \rangle$ indexes the **LDT/GDT** (Segment Descriptor Table) to produce a **32-bit Linear Address**.
  2. The Linear Address splits into `Page Directory (10 bits) | Page Table (10 bits) | Offset (12 bits)` (2-level paging) to produce the **Physical Address**.

```mermaid
flowchart LR
    LA["Logical Address (Selector, Offset)"] --> Seg["Segment Unit (GDT / LDT)"]
    Seg -->|"Offset within Limit"| Lin["Linear Address (Dir, Table, Offset)"]
    Lin --> PD["Page Directory (CR3)"]
    PD --> PT["Page Table"]
    PT --> PA["Physical Address (Frame, Offset)"]
```

---

## 3.3 Virtual Memory, Demand Paging & Page Replacement

**Virtual Memory** separates logical memory from physical memory, enabling execution of processes larger than physical RAM via **Demand Paging** (loading pages only when referenced).

### Page Fault Handling & Effective Access Time
When a referenced page has its valid-invalid bit set to `invalid` (on disk):
1. Hardware traps to OS (**Page Fault**).
2. OS checks internal table (valid address or illegal access $\rightarrow$ terminate).
3. OS finds a free frame (or runs a **Page Replacement Algorithm** if RAM is full, writing back *dirty* victims to swap).
4. Disk I/O loads the required page into the frame.
5. Page table updated (`valid`), TLB refreshed, and the trapped instruction is **restarted**.

$$\text{EAT}_{\text{VM}} = (1 - p) \times m + p \times (\text{Page Fault Service Time})$$
*(Because disk service time is $\sim 10^5\times$ slower than RAM, even a page fault rate $p = 0.001$ can degrade performance by $40\times$!)*

### Page Replacement Algorithms
| Algorithm | Victim Choice | Belady's Anomaly? | Notes |
| :--- | :--- | :---: | :--- |
| **FIFO** | Oldest loaded page in memory | **Yes** (more frames can cause *more* faults!) | Simple queue; ignores locality of reference |
| **OPT (Optimal / Belady's)** | Page not used for the longest time in the *future* | No (stack algorithm) | Lowest possible fault rate; theoretical benchmark only |
| **LRU (Least Recently Used)** | Page unused for the longest time in the *past* | No (stack algorithm) | Exploits temporal locality; expensive in pure hardware |
| **Clock / Second-Chance** | Circular list; clears `Reference (R)` bit = 1 and advances, evicts first page with `R = 0` | No | Practical OS approximation of LRU (Enhanced Clock also uses `Modify (M)` bit) |

### Thrashing & Working Set Model
- **Thrashing:** Occurs when a system spends more time paging (swapping pages in/out of disk) than executing useful instructions because total active memory demand exceeds physical RAM. CPU utilization plummets.
- **Working Set $W(t, \Delta)$:** The set of pages referenced by a process during the last $\Delta$ memory references. If $\sum |W_i| > \text{Total Frames}$, the medium-term scheduler must **suspend** one or more processes to stop thrashing.

---

# Module 4: I/O Subsystem, Interrupts, Mass Storage & File Systems

## 4.1 I/O Architecture, Device Categories & Module Functions

The **I/O subsystem** is one of the four pillars of computation (Processor, Main Memory, I/O, File Systems) and the primary bottleneck due to the **speed mismatch** between nanosecond CPUs and millisecond/microsecond peripherals.

### External Device Categories
1. **Human-Readable:** Communicate with users (displays, keyboards, mice, printers).
2. **Machine-Readable:** Communicate with electronic equipment (HDDs, SSDs, USB drives, sensors, actuators, controllers).
3. **Communication:** Communicate with remote devices (NICs, modems, digital line drivers).

### Multi-Bus Organization & External Device Architecture
- **Multi-Bus Hierarchy:** Separates high-speed components (CPU $\leftrightarrow$ Cache $\leftrightarrow$ Main Memory on the *Local/System Bus*) from medium-speed PCIe/High-Speed I/O buses and slow legacy/peripheral buses (USB, SATA, Serial), joined via bridges and controllers so slow devices never stall memory traffic.

```mermaid
flowchart TB
    CPU["Processor (CPU)"] <--> Cache["Cache / Bridge Controller"]
    Cache <--> RAM["Main Memory (RAM)"]
    Cache <--> HSB["High-Speed System Bus (PCIe)"]
    HSB <--> NIC["Network Interface (NIC)"]
    HSB <--> Disk["NVMe / Disk Controller"]
    HSB <--> Exp["Expansion Bus Interface"]
    Exp <--> PB["Peripheral Bus (USB / Serial / Parallel)"]
    PB <--> KB["Keyboard / Printer / Modem"]
```

- **Internal Block Diagram of an External Device:** Every peripheral interfaces with its I/O module over three signal groups—**Control** (commands from I/O module), **Status** (`READY`/`BUSY`/error back to I/O module), and **Data** (bits transferred)—mediated internally by **Control Logic**, a temporary **Buffer**, and a **Transducer** (converting between electrical bits and physical media like magnetic flux, light, or ink):

```mermaid
flowchart LR
    IOM["I/O Module / Controller"] -->|"Control Signals"| CL["Control Logic"]
    CL -->|"Status Signals"| IOM
    IOM -->|"Write Data"| Buf["Device Data Buffer"]
    Buf -->|"Read Data"| IOM
    CL <--> Buf
    Buf <--> Trans["Transducer"]
    Trans <--> Env["Physical Environment (Disk Platter / Screen / Paper / Sensor)"]
```

- **I/O Controller vs. I/O Channel:**
  - An **I/O Module / Controller** contains *Data Registers* (buffers), *Status/Control Registers*, and *Device Logic* interfacing the system bus with peripheral links.
  - An **I/O Channel (I/O Processor)** is an intelligent specialized processor that executes its own I/O instruction programs independently, offloading almost all I/O processing burden from the CPU.

### Five Major Functions of an I/O Module
1. **Control and Timing:** Coordinates bus access and internal transfer timing between CPU, RAM, and peripherals.
2. **Processor Communication:** *Command decoding* (`READ SECTOR`, `SEEK`), *Data exchange*, *Status reporting* (`BUSY`, `READY`, error flags), and *Address recognition* (unique I/O port / IRQ address per peripheral).
3. **Device Communication:** Sends commands, status queries, and data across device-specific links.
4. **Data Buffering:** Absorbs the **speed mismatch**—data leaves RAM in rapid bursts into the controller buffer and trickles out at device speed (and vice versa) so RAM/bus are not tied up.
5. **Error Detection:** Detects mechanical/electrical faults (paper jam, bad disk sector) and transmission errors using **Parity Bits** (even/odd parity on 7-bit IRA/ASCII bytes), Checksums, or **Cyclic Redundancy Checks (CRC)**.

### Assessment Factors for I/O Devices
- **Data Rate:** Bits transferred per second (orders of magnitude span: Keyboard $\sim 10^2\text{ B/s}$ vs. NVMe/10GbE $\sim 10^9\text{ B/s}$).
- **Device Application:** Shapes OS software/policies (e.g., disk needs a file system; network printer needs spooling, queue management, synchronization, and an IP address; modem needs modulation/demodulation protocols).
- **Complexity of Control:** Simple (printer) vs. complex (magnetic disk requiring head positioning over tracks/cylinders/sectors).

---

## 4.2 I/O Management Techniques: Programmed vs. Interrupt-Driven vs. DMA

| Feature | Programmed I/O (Polling) | Interrupt-Driven I/O | Direct Memory Access (DMA) |
| :--- | :--- | :--- | :--- |
| **CPU Waiting?** | **Yes** — CPU busy-waits polling status register (`BUSY`/`READY`) | **No** — CPU executes other processes until interrupted | **No** — CPU only sets up transfer & handles 1 completion interrupt |
| **Data Movement** | CPU transfers every word between I/O and RAM | CPU still transfers every word upon each interrupt | **DMA Controller** moves entire blocks directly between I/O & RAM |
| **Interrupt Frequency** | None | Once per byte/word | Once per **entire block** |
| **Bus Sharing** | CPU owns bus | CPU owns bus | **Cycle Stealing** (DMA temporarily borrows memory bus cycles) |
| **Best For** | Simple embedded/microcontrollers | Low-rate devices (keyboard, mouse) | High-speed bulk transfers (Disks, NICs, GPUs) |

```mermaid
sequenceDiagram
    participant CPU
    participant DMA as DMA Controller
    participant RAM as Main Memory
    participant Dev as Disk / Peripheral

    CPU->>DMA: 1. Setup (Device, RAM Addr, Byte Count, READ)
    Note over CPU: CPU switches to run other processes!
    DMA->>Dev: 2. Request data transfer
    loop For each word/burst (Cycle Stealing)
        Dev-->>DMA: 3. Data word
        DMA->>RAM: 4. Write directly to RAM (no CPU!)
    end
    DMA->>CPU: 5. Send single Interrupt (Transfer Complete)
    CPU->>CPU: 6. Run ISR & wake blocked process
```

---

## 4.3 Interrupt Vector Table (IVT / IDT)

An **interrupt** is a hardware or software signal that temporarily suspends the CPU's current instruction stream so the OS can service a high-priority event.

### Types of Interrupts
- **Hardware Interrupts (Asynchronous):** Generated by external devices via **IRQ (Interrupt Request)** lines through a Programmable Interrupt Controller (**PIC 8259A** or modern **APIC**). Maskable (e.g., timer, keyboard, NIC) vs. Non-Maskable (**NMI**, e.g., hardware parity failure).
- **Software Interrupts / Traps (Synchronous):** Deliberately triggered by instructions (`INT 0x80`, `SYSCALL`) to invoke OS system calls.
- **Exceptions / Faults:** Synchronous CPU errors (Division by zero, Page Fault, General Protection Fault).

### Structure of IVT (Real Mode) vs. IDT (Protected / 64-bit Long Mode)
- **IVT (x86 16-bit Real Mode):** Fixed at physical address `0x00000`–`0x003FF` ($1\text{ KB}$). Contains **256 entries**, each 4 bytes (`Segment:Offset` far pointer) pointing to an **Interrupt Service Routine (ISR)**.
- **IDT (x86-32 / x86-64 Protected & Long Mode):** Located anywhere in memory (pointed to by the **`IDTR`** register). Contains up to **256 Gate Descriptors** (8 bytes in 32-bit, 16 bytes in 64-bit) specifying the ISR address, privilege level (`DPL` Ring 0–3), and gate type (Interrupt Gate, Trap Gate, Task Gate).

```mermaid
sequenceDiagram
    participant Dev as External Device
    participant APIC as PIC / APIC
    participant CPU as CPU Core
    participant IDT as IVT / IDT Table
    participant ISR as Kernel ISR Handler

    Dev->>APIC: Assert IRQ line
    APIC->>CPU: Send Interrupt Vector Number (n)
    CPU->>CPU: Finish current instruction, push Flags, CS, IP/RIP onto kernel stack
    CPU->>IDT: Lookup entry n (Base + n * EntrySize)
    IDT-->>CPU: Return ISR starting address
    CPU->>ISR: Jump to ISR (Switch to Ring 0)
    ISR->>ISR: Save registers, service device, send EOI to APIC
    ISR->>CPU: Execute IRET / IRETQ (Restore context & resume interrupted process)
```

---

## 4.4 Mass Storage, Disk Geometry, Disk Scheduling & RAID

### Magnetic Disk Geometry
- **Platter:** Circular magnetic surface (double-sided).
- **Track (A):** Concentric circular ring on one platter surface.
- **Cylinder (B):** Vertical stack of tracks at the exact same radius across all platter surfaces (accessible without moving the arm).
- **Sector (C):** Smallest physical angular slice of a track (traditionally $512\text{ B}$ or $4\text{ KB}$).
- **Block / Cluster (D):** OS logical allocation unit consisting of one or more contiguous sectors.

$$\text{Total Disk Access Time} = \text{Seek Time (arm to track)} + \text{Rotational Latency (sector under head)} + \text{Transfer Time}$$

### Disk Scheduling Algorithms (Minimizing Seek Time)
Assume disk head starts at cylinder `53` (moving toward higher cylinders), queue = `[98, 183, 37, 122, 14, 124, 65, 67]`, cylinders `0–199`:

| Algorithm | Movement Strategy | Pros / Cons |
| :--- | :--- | :--- |
| **FCFS** | Serve requests in strict arrival order. | Fair, zero starvation; wild head swings (high seek time). |
| **SSTF (Shortest Seek Time First)** | Always move to the closest pending cylinder. | Much lower seek time; can **starve** distant tracks. |
| **SCAN (Elevator)** | Sweep to one end (`199`), reverse, sweep back (`0`). | Uniform, no starvation; wastes time traveling to empty disk extremes. |
| **C-SCAN (Circular SCAN)** | Sweep to `199`, jump directly back to `0` without serving on return, sweep up again. | More uniform wait time than SCAN. |
| **LOOK / C-LOOK** | Like SCAN / C-SCAN, but reverses immediately at the *last requested* cylinder (`183`/`14`) instead of physical ends (`199`/`0`). | Eliminates wasted end-of-disk travel; widely used in practice. |

### RAID Levels (Redundant Array of Independent Disks)
- **RAID 0 (Striping):** Splits data across $N$ disks. High speed, **zero fault tolerance** (1 disk fails $\rightarrow$ total loss).
- **RAID 1 (Mirroring):** Exact duplicates on paired disks. High read speed, 50% capacity overhead, survives 1 disk failure per mirror.
- **RAID 5 (Striping + Distributed Parity):** Uses XOR parity across $N \ge 3$ disks. Survives **1 disk failure**; usable capacity = $(N-1)/N$.
- **RAID 6 (Dual Distributed Parity):** Survives **2 simultaneous disk failures**; usable capacity = $(N-2)/N$.
- **RAID 10 (1+0):** Striped mirrors ($N \ge 4$). Combines RAID 1 resilience with RAID 0 speed (high cost, 50% usable).

---

## 4.5 File Allocation Table (FAT) & Directory Systems

### File Allocation Methods

```mermaid
flowchart LR
    subgraph Cont["1. Contiguous Allocation"]
        CDir["Dir: start=2, len=3"] --> CB2["Blk 2"] --> CB3["Blk 3"] --> CB4["Blk 4"]
    end

    subgraph FAT["2. FAT (Linked Allocation via Table)"]
        FDir["Dir: start=2"] --> FT2["FAT 2 links to 5"] --> FT5["FAT 5 links to 9"] --> FT9["FAT 9 is EOF"]
    end

    subgraph Inode["3. Indexed Allocation (UNIX Inode)"]
        IDir["Dir: Inode 42"] --> IN["Inode 42 (Metadata, Direct Ptrs, Single/Double/Triple Indirect)"]
        IN --> IB1["Data Blk 11"]
        IN --> IB2["Data Blk 27"]
        IN --> IInd["Indirect Block (Data Blks...)"]
    end
```

| Method | Access Speed | Fragmentation | Growth Flexibility | Real-World Use |
| :--- | :--- | :--- | :--- | :--- |
| **Contiguous** | Fast sequential & direct ($O(1)$) | Severe **external** fragmentation | Hard to grow without relocation | CD-ROM / ISO9660 |
| **Linked List** | Sequential only ($O(n)$ random access) | Zero external | Easy growth | Early embedded systems |
| **FAT (File Allocation Table)** | Cached table in RAM makes random seek fast | Zero external (only internal in last cluster) | Dynamic growth via cluster chaining | **FAT12 / FAT16 / FAT32 / exFAT** (USB drives, SD cards, EFI System Partition) |
| **Indexed (Inode)** | Fast direct & sequential | Zero external | Huge file sizes via multi-level indirect blocks | **UNIX / Linux ext4**, NTFS MFT |

#### Deep Dive: FAT Variants
- **FAT Architecture:** Disk volume = `Boot Sector | FAT #1 | FAT #2 (backup) | Root Directory | Data Clusters`. Each FAT entry holds the *next cluster number*, `0` (free), `BAD` (damaged cluster), or `EOF` (`0xFFF`/`0xFFFF`/`0x0FFFFFFF`).
- **FAT12** (12-bit entries, floppies $\le 32\text{ MB}$), **FAT16** ($\le 2\text{ GB}$), **FAT32** (28 usable bits, max file size **$4\text{ GB} - 1$**, max volume $2\text{ TB}$), **exFAT** (64-bit, breaks the 4 GB limit for modern flash drives).

### Directory System Structures
1. **Single-Level Directory:** One directory for all users. *Problem:* Name collisions & no grouping.
2. **Two-Level Directory:** Master File Directory (MFD) pointing to per-user User File Directories (UFDs). Solves naming collisions, isolates users, but no sub-grouping.
3. **Tree-Structured Directory:** Hierarchical root (`/`) with arbitrary subdirectories and absolute/relative paths. Standard backbone of modern OSes.
4. **Acyclic-Graph Directory:** Allows **shared files/subdirectories** via links without cycles:
   - *Hard Link:* Directory entry pointing directly to the same **inode** (file deleted only when link count hits 0; cannot span filesystems).
   - *Symbolic (Soft) Link:* Special file storing the *path string* of the target (can span filesystems, can become dangling if target is deleted).
5. **General Graph Directory:** Permits cycles; requires **garbage collection** and cycle detection during traversal to prevent infinite loops.

---

> [!tip] Part II: Concurrent Operating Systems & Synchronization

# Module 5: Concurrent Operating Systems, Synchronization & Deadlocks

## 5.1 Multiprocessing Environments & Hardware Taxonomy

Modern motherboards host multiple processors/cores generating simultaneous control signals, enabling true **overlapping** of fetch and execute cycles (unlike uniprocessor *interleaving*). Memory is treated as an independent unit accessed by multiple Processing Units (PU = Control Unit + Registers + ALU).

```mermaid
flowchart TD
    MP["Multiprocessor Systems"] --> LC["Loosely Coupled: Autonomous nodes, own RAM & I/O (Distributed & Network Systems)"]
    MP --> FS["Functionally Specialized: Master CPU + Slaves (I/O Channels, GPUs, Math/NIC)"]
    MP --> TC["Tightly Coupled SMP: Shared Main Memory, Single Integrated OS (Multicore)"]
```

### Superscalar Organization & Parallelism Concepts
- **Instruction-Level Parallelism (ILP):** Exists when independent instructions or threads can execute simultaneously without altering program semantics.
- **Machine Parallelism:** A hardware measure of the processor's ability to exploit ILP—determined by how many instructions can be fetched/issued simultaneously and the number of execution units/processors available.

### Four (+1) Fundamental Limitations to Parallelism (Hazards)
1. **True Data Dependency (RAW — Read After Write):** Instruction $I_2$ reads a memory location/register written by $I_1$. Cannot execute in parallel.
2. **Procedural Dependency (Control Hazard):** Presence of branches (`if`, loops, method calls); CPU doesn't know which instruction to fetch next until branch resolves.
3. **Resource Conflicts (Structural Hazard):** Two parallel instructions compete for the same physical hardware unit (e.g., single ALU, single memory port, or same I/O channel).
4. **Output Dependency (WAW — Write After Write):** Two instructions write to the same memory location; final value depends on maintaining program order.
5. *(Bonus Textbook Hazard)* **Anti-Dependency (WAR — Write After Read):** $I_2$ writes to a location that $I_1$ still needs to read (solvable in hardware via *Register Renaming*).

---

## 5.2 Process Cooperation, Resources & Concurrency Hazards

### Three Levels of Process Cooperation
| Type | Relationship | Example | OS Synchronization Need |
| :--- | :--- | :--- | :--- |
| **1. Fully Independent** | Processes share no logical data; unaware of each other | Students compiling separate programs on a lab server | Implicit competition for CPU/RAM/printers (mutual exclusion managed by OS) |
| **2. Independent but Related** | Share common data indirectly via files/DB | Order-entry clerks running separate instances updating one shared database / airline booking system | **File/Record Locking** & transactional mutual exclusion |
| **3. Concurrency-Aware** | Explicitly designed to cooperate & communicate via threads/IPC | Real-time control systems, OS kernels, distributed databases (Java, Concurrent C, Go, Erlang) | Semaphores, Monitors, Condition Variables, Message Passing |

### Reusable vs. Consumable Resources
- **Reusable Resource:** Not destroyed upon use; acquired, used, and released for another process (CPU, RAM, secondary storage, files).
  - **Serially Reusable Resource:** Can be used by **only one process at a time** (e.g., Printer, magnetic tape, database write lock) $\implies$ demands **Mutual Exclusion**.
- **Consumable Resource:** Transient item/signal created (produced) by one process and destroyed (consumed) upon receipt by another (e.g., IPC messages, interrupts, signals, buffer items).

### Four Core OS Responsibilities in Concurrent Environments
1. Keep track of all active processes via **PCBs**.
2. Allocate and de-allocate resources (CPU, RAM, files, I/O) equitably among competing processes.
3. Protect each process's data and physical resources from unintended interference.
4. **Speed Independence:** Guarantee that a process's functional output is completely independent of its relative execution speed compared to other concurrent processes.

---

## 5.3 Race Conditions & The Critical Section Problem

### Definitions
- **Critical Section (CS):** A segment of code in which a process reads or modifies shared variables, tables, or files.
- **Race Condition:** A flaw where multiple concurrent processes/threads access shared data simultaneously and the final outcome depends non-deterministically on the exact order of execution interleaving.
  - *Classic Echo Example:* Two processes $P_1$ and $P_2$ share `static char a;` inside `void echo() { cin >> a; cout << a; }`. If $P_1$ reads `'X'` into `a`, gets preempted, and $P_2$ runs `echo()` reading `'Y'` and printing `'Y'`, then when $P_1$ resumes it prints `'Y'` instead of `'X'`!
- **Mutual Exclusion (ME):** Synchronization discipline ensuring at most one process executes inside its critical section for a given shared resource at any instant.
- **Deadlock:** Permanent mutual blocking of processes waiting for events that will never occur.
- **Starvation (Indefinite Postponement):** A runnable process is perpetually denied a required resource due to scheduling/allocation bias.
- **Livelock:** Processes actively change state in response to each other without making any actual progress (e.g., two people stepping side-to-side in a hallway).

### General Structure & Validity Requirements of a CS Solution

```text
repeat
    entry section       // Request permission to enter CS
    CRITICAL SECTION    // Access shared data exclusively
    exit section        // Release lock / signal waiting processes
    remainder section   // Non-critical independent computation
forever
```

**Three Formal Criteria (Silberschatz) & Six Operational Requirements (Stallings):**
1. **Mutual Exclusion:** At most one process can be in its CS at a time.
2. **Progress (No Deadlock):**
   - When no process is in the CS, a requesting process must enter without delay.
   - Only processes *outside* their Remainder Section participate in deciding who enters next, and the decision cannot be postponed indefinitely.
   - A process halting in its Remainder Section must not block other processes.
3. **Bounded Waiting (No Starvation):** Once a process requests CS entry, there is a finite upper bound on how many times other processes may enter before it is granted access.
4. **No Speed/Processor Assumptions:** Must hold regardless of relative CPU speeds or number of processors.
5. **Finite CS Residence:** A process remains inside its CS for a finite duration only.

---

## 5.4 Deadlocks: Conditions, Prevention, Avoidance & Detection

A **deadlock** occurs when a set of processes is permanently blocked because each process holds a resource and waits for another resource held by another process in the set.

```mermaid
flowchart LR
    P1(("Process P1")) -->|"Requests (Waiting for)"| R2["Resource R2 (File F)"]
    R2 -->|"Allocated to"| P2(("Process P2"))
    P2 -->|"Requests (Waiting for)"| R1["Resource R1 (Printer)"]
    R1 -->|"Allocated to"| P1
```
*(In a **Resource Allocation Graph (RAG)**: if every resource type has a **single instance**, a cycle is both **necessary and sufficient** for deadlock. For **multi-instance** resources, a cycle is **necessary** but **not sufficient**.)*

### The Four Necessary & Sufficient Conditions (Coffman Conditions)
1. **Mutual Exclusion:** At least one resource is held in a non-shareable (serially reusable) mode.
2. **Hold and Wait (Resource Holding Right):** A process holds at least one resource while waiting to acquire additional resources held by others.
3. **No Preemption:** Resources cannot be forcibly reclaimed; they are released only voluntarily upon completion.
4. **Circular Wait:** A closed chain $\{P_0, P_1, \dots, P_n\}$ exists where $P_i$ waits for a resource held by $P_{(i+1) \bmod (n+1)}$.

### Four Strategies for Handling Deadlock

#### 1. Deadlock Prevention (Structurally Break $\ge 1$ Coffman Condition)
| Condition Targeted | Prevention Technique | Practicality / Trade-off |
| :--- | :--- | :--- |
| **Mutual Exclusion** | Make resources shareable (e.g., read-only files, printer spooling). | Impossible for inherently non-shareable resources (write locks, tape drives). |
| **Hold and Wait** | **All-at-once allocation:** Request all resources before starting, OR release all held resources before requesting new ones. | Low resource utilization; risk of **starvation** for processes needing many popular resources. |
| **No Preemption** | If a requesting process is blocked, forcibly release its currently held resources (or preempt from a lower-priority holder). | Practical only for easily saved/restored resources (CPU registers, RAM pages), **not** printers/mutexes. |
| **Circular Wait** | **Total Resource Ordering:** Impose a strict numeric order $F(\text{Printer}) < F(\text{Tape}) < F(\text{Disk})$; processes may only request resources in strictly increasing order. | **Most practical** prevention method in real OS kernels (lock hierarchy). |

#### 2. Deadlock Avoidance: Safe States & Banker's Algorithm (Dijkstra)
The OS requires *a priori* knowledge of each process's **Maximum** resource claim. Before granting a request, the OS runs the **Banker's Algorithm** to check whether the resulting state is **Safe** (there exists a *Safe Sequence* $\langle P_1, \dots, P_n \rangle$ such that every $P_i$ can finish using `Available` + resources held by earlier finished processes).

- **Data Structures** ($n$ processes, $m$ resource types):
  - `Available[m]`: Free instances of each resource.
  - `Max[n][m]`: Maximum demand of each process.
  - `Allocation[n][m]`: Currently allocated instances.
  - `Need[n][m] = Max[n][m] - Allocation[n][m]`.
- **Safety Algorithm ($O(m \cdot n^2)$):**
  1. Set `Work = Available`, `Finish[i] = false` for all $i$.
  2. Find an index $i$ where `Finish[i] == false` and `Need[i] <= Work`.
  3. If found: `Work = Work + Allocation[i]`, `Finish[i] = true`, repeat Step 2.
  4. If all `Finish[i] == true`, the state is **SAFE**; otherwise **UNSAFE** (deny/defer request!).

> [!example] Worked Banker's Algorithm Mini-Trace
> Suppose 3 resource types $(A, B, C)$ with `Available = (3, 3, 2)`:
> | Process | Allocation | Max | Need (`Max - Alloc`) |
> | :---: | :---: | :---: | :---: |
> | $P_0$ | `(0,1,0)` | `(7,5,3)` | `(7,4,3)` |
> | $P_1$ | `(2,0,0)` | `(3,2,2)` | `(1,2,2)` |
> | $P_2$ | `(3,0,2)` | `(9,0,2)` | `(6,0,0)` |
> | $P_3$ | `(2,1,1)` | `(2,2,2)` | `(0,1,1)` |
> | $P_4$ | `(0,0,2)` | `(4,3,3)` | `(4,3,1)` |
>
> **Execution:**
> 1. `Work = (3,3,2)` $\ge$ `Need[P1] (1,2,2)` $\rightarrow$ run **$P_1$**, `Work = (5,3,2)`.
> 2. `Work = (5,3,2)` $\ge$ `Need[P3] (0,1,1)` $\rightarrow$ run **$P_3$**, `Work = (7,4,3)`.
> 3. `Work = (7,4,3)` $\ge$ `Need[P4] (4,3,1)` $\rightarrow$ run **$P_4$**, `Work = (7,4,5)`.
> 4. `Work = (7,4,5)` $\ge$ `Need[P0] (7,4,3)` $\rightarrow$ run **$P_0$**, `Work = (7,5,5)`.
> 5. `Work = (7,5,5)` $\ge$ `Need[P2] (6,0,0)` $\rightarrow$ run **$P_2$**, `Work = (10,5,7)`.
>
> **Result:** Safe sequence $\langle P_1, P_3, P_4, P_0, P_2 \rangle$ exists $\implies$ **System is SAFE!**

#### 3. Deadlock Detection & Recovery
Allow deadlocks to occur, periodically run cycle detection on a Wait-For Graph (single-instance) or matrix reduction (multi-instance), and recover by:
- **Process Termination:** Abort all deadlocked processes, or abort one at a time (lowest priority / least progress) until cycle breaks.
- **Resource Preemption:** Select a victim, **rollback** to a safe checkpoint, and guard against starvation (limit how many times the same process is picked as victim).

#### 4. Ignoring Deadlocks (The Ostrich Algorithm)
Assume deadlocks are rare enough that prevention overhead isn't worth it; let the user/admin reboot or kill hung apps. (Used by general-purpose Windows/Linux/macOS for user-space processes!)

---

## 5.5 Solutions for Mutual Exclusion

```mermaid
flowchart TB
    ME["Mutual Exclusion Solutions"] --> SW["Software (Busy-Waiting): Dekker's, Peterson's, Lamport's Bakery"]
    ME --> HW["Hardware (Atomic CPU Ops): Disable Interrupts, Test-and-Set (TSL), Compare-and-Swap (CAS)"]
    ME --> OS["OS & Language (Blocking): Semaphores, Monitors, Message Passing"]
```

### 1. Software Solutions (2-Process Peterson's Algorithm)
Uses shared `boolean flag[2] = {false, false};` and `int turn;`. For process $P_i$ (with peer $P_j = 1 - i$):
```c
// Entry section
flag[i] = true;          // Express intent to enter CS
turn = j;                // Politely yield turn to other process
while (flag[j] && turn == j)
    ;                    // Busy wait (spin)

/* --- CRITICAL SECTION --- */

// Exit section
flag[i] = false;
```
- **Satisfies:** Mutual Exclusion, Progress, and Bounded Waiting.
- **Drawbacks:** Wastes CPU via busy waiting; requires **memory barriers** on modern out-of-order/weakly-ordered CPUs. *(For $n$ processes, **Lamport's Bakery Algorithm** assigns increasing ticket numbers.)*

### 2. Hardware Solutions (Spinlocks)
- **Disabling Interrupts:** Simple on **uniprocessors**, but **fails on multiprocessors** (disabling interrupts on Core 0 doesn't stop Core 1) and dangerous to expose to user programs.
- **Atomic `TestAndSet(&lock)` (`TSL`):** Reads old value and sets `lock = true` in a **single uninterruptible hardware bus cycle**:
  ```c
  while (TestAndSet(&lock)) ;  // Spin until old lock == false
  /* CRITICAL SECTION */
  lock = false;
  ```
- **Atomic `CompareAndSwap(&val, expected, new_val)` (`CAS`):** Foundation of modern lock-free data structures and mutexes.
- *Drawback of spinlocks:* **Busy waiting** wastes CPU cycles and can trigger **Priority Inversion** (a high-priority spinning thread starves the low-priority lock-holder!).

### 3. OS Solution I: Semaphores (Dijkstra)
A **Semaphore** $S$ is a kernel-managed record containing an integer `count` and a **blocked FIFO `queue`**—eliminating busy waiting! Accessed only via two atomic operations: `wait(S)` (*P / down*) and `signal(S)` (*V / up*).

```c
typedef struct {
    int count;
    queue_t queue;
} semaphore;

void wait(semaphore *S) {
    S->count--;
    if (S->count < 0) {
        // Place calling process in S->queue and block it
        block(S->queue);
    }
}

void signal(semaphore *S) {
    S->count++;
    if (S->count <= 0) {
        // Remove one process P from S->queue (FIFO) and move to Ready queue
        wakeup(S->queue);
    }
}
```
- **Counting vs. Binary Semaphores:**
  - *Counting Semaphore:* `count` initialized to any $k \ge 0$ (controls access to $k$ identical resources; $k=1$ gives mutual exclusion; $k=0$ enforces ordering: $P_1$ runs `S1; signal(synch);`, $P_2$ runs `wait(synch); S2;`).
  - *Binary Semaphore:* `value` $\in \{0, 1\}$ (`waitB`/`signalB`). Counting semaphores can be constructed using two binary semaphores plus a counter.
- **Weakness of Semaphores:** `wait()` and `signal()` are scattered across independent processes. A single programmer typo (omitting `signal`, swapping two `wait`s) causes silent deadlock or race corruption across the whole system.

### 4. OS / Language Solution II: Monitors
A **Monitor** (Hoare / Brinch Hansen; built into Java `synchronized`, Concurrent Pascal, Modula-3) is a **high-level language construct** encapsulating shared local variables, initialization code, and procedures into a single module where **compiler/runtime enforces mutual exclusion automatically** (at most one process active inside the monitor at any time).

```mermaid
flowchart TB
    subgraph Mon["Monitor (Mutual Exclusion Boundary - Max 1 Active Process)"]
        Data["Private Shared Local Variables"]
        Proc["Monitor Procedures: Append(), Take()"]
        CQ1["Condition Queue c1 (cwait / csignal)"]
        CQ2["Condition Queue c2 (cwait / csignal)"]
        UQ["Urgent Queue (Signaling processes in Hoare Monitors)"]
        Proc <--> CQ1
        Proc <--> CQ2
        Proc <--> UQ
    end

    EQ["Entrance Queue (Waiting to enter Monitor)"] --> Mon
    Mon --> Exit["Exit Monitor"]
```

- **Condition Variables** (`cwait(c)`, `csignal(c)`): Unlike semaphores, condition variables hold **no counter/memory**—if `csignal(c)` executes when no process is waiting on `c`, the signal is **lost** (does nothing).
- **Hoare vs. Mesa Monitor Semantics (High-Yield Exam Distinction!):**
  - **Hoare Semantics (Signal-and-Wait):** Signaling process immediately yields the monitor to the awakened process and waits in the **Urgent Queue**. Condition is guaranteed still true (`if (!cond) cwait(c);`).
  - **Mesa Semantics (Signal-and-Continue — used in Java/POSIX `pthread_cond`):** Signaling process keeps running until it exits; awakened process re-competes for the monitor lock, so it **must re-check the condition in a loop**: `while (!cond) cwait(c);`.

### 5. OS Solution III: Message Passing (IPC)
Uses `send(destination, message)` and `receive(source, message)`—works seamlessly on both **single machines** and **distributed systems** (no shared memory required!).
- **Synchronization Modes:**
  1. *Non-blocking send, Blocking receive* (Most common: sender fires and continues; receiver blocks until data arrives).
  2. *Blocking send, Blocking receive* (**Rendezvous** — unbuffered tight synchronization).
  3. *Non-blocking send, Non-blocking receive* (Polling).
- **Addressing Modes:**
  - *Direct Addressing:* Names explicit sender/receiver PIDs (rigid for servers like print servers).
  - *Indirect Addressing (Mailboxes / Ports):* Processes send to and receive from named shared **mailboxes** (decoupled, supports many-to-many).
- **Mutual Exclusion via Mailbox:** Initialize shared mailbox `mutex` with 1 token message: `send(mutex, "go")`. Every process does `receive(mutex, msg); /* CS */ send(mutex, msg);`.

---

## 5.6 Classical Synchronization Problems (Exam Must-Knows)

### 1. Producer-Consumer (Bounded & Unbounded Buffer)

#### A. Unbounded Buffer with Semaphores
- Semaphores: `S = 1` (buffer mutex), `N = 0` (number of items currently in buffer).
- **Producer:** `produce(v); wait(S); append(v); signal(S); signal(N);`
- **Consumer:** `wait(N); wait(S); w = take(); signal(S); consume(w);`
- **CRITICAL EXAM TRAP:** In the consumer, `wait(N)` **MUST** precede `wait(S)`. If swapped (`wait(S)` then `wait(N)`) while the buffer is empty, the consumer holds mutex `S` while blocking on `N`, preventing the producer from ever entering `S` $\implies$ **DEADLOCK!**

#### B. Bounded Buffer (Size $k$) with Semaphores
Add a third semaphore `empty = k` (empty slots), alongside `full = 0` and `mutex = 1`:
- **Producer:** `wait(empty); wait(mutex); append(v); signal(mutex); signal(full);`
- **Consumer:** `wait(full); wait(mutex); w = take(); signal(mutex); signal(empty);`

#### C. Bounded Buffer (Size $k$) with Message Passing
Uses two mailboxes: `mayproduce` (initially filled with $k$ `null` tokens) and `mayconsume` (initially empty).

```mermaid
sequenceDiagram
    participant Prod as Producer
    participant MP as Mailbox mayproduce (init k nulls)
    participant MC as Mailbox mayconsume (init empty)
    participant Cons as Consumer

    Prod->>MP: receive(mayproduce, pmsg) - acquire empty slot
    Prod->>Prod: pmsg = produce()
    Prod->>MC: send(mayconsume, pmsg) - deliver item
    Cons->>MC: receive(mayconsume, cmsg) - block until ready
    Cons->>Cons: consume(cmsg)
    Cons->>MP: send(mayproduce, null) - return empty slot
```

### 2. The Dining Philosophers Problem
5 philosophers alternate between `think` and `eat` using 5 shared forks `fork[0..4]` (each needs left `fork[i]` and right `fork[(i+1)%5]`).
- **Naive Attempt:** Each picks `wait(fork[i])` then `wait(fork[(i+1)%5])` $\implies$ **Deadlock** if all 5 pick their left fork simultaneously (circular wait!).
- **Solution 1 (Room Attendant Semaphore):** Add semaphore `T = 4` limiting at most 4 philosophers at the table simultaneously. By the Pigeonhole Principle, at least one philosopher gets 2 forks, eats, and releases them.
  ```c
  wait(T);
  wait(fork[i]);
  wait(fork[(i + 1) % 5]);
  eat();
  signal(fork[(i + 1) % 5]);
  signal(fork[i]);
  signal(T);
  ```
- **Solution 2 (Asymmetric / Resource Ordering):** Odd philosophers pick left then right; even philosophers pick right then left (breaks Circular Wait directly).

### 3. The Readers-Writers Problem
Multiple concurrent **Readers** may read a shared database simultaneously, but a **Writer** requires **exclusive** access (no other readers or writers).
- **First Readers-Writers (Reader Preference):** Uses `mutex = 1` (protects `read_count`), `rw_mutex = 1` (shared resource lock), `read_count = 0`:
  - *Reader Entry:* `wait(mutex); read_count++; if (read_count == 1) wait(rw_mutex); signal(mutex);`
  - *Reader Exit:* `wait(mutex); read_count--; if (read_count == 0) signal(rw_mutex); signal(mutex);`
  - *Writer:* `wait(rw_mutex); /* write */ signal(rw_mutex);`
  - *Limitation:* Continuous stream of readers can **starve** writers.
- **Second Readers-Writers (Writer Preference)** & **Fair FIFO Queue:** Adding a turnstile semaphore `serviceQueue = 1` acquired by both readers and writers ensures strict fairness and eliminates starvation for both!

---

## 5.7 Platforms for Implementing Mutual Exclusion

| Platform | Execution Characteristics | Mutual Exclusion Mechanism & Deadlock Risk |
| :--- | :--- | :--- |
| **Uniprocessor** | Multiprogramming via time-sliced **interleaving** | Interrupt disabling, semaphores, monitors. *(Note: single-CPU spinlocks can deadlock if lock-holder isn't preempted, though no true hardware bus race occurs simultaneously.)* |
| **Multiprocessor (SMP)** | True hardware **overlapping** across shared RAM | Atomic hardware instructions (`CAS`/`TSL`), cache-coherent spinlocks, futexes, OS semaphores/monitors. |
| **Distributed Systems** | Loosely coupled networked nodes, **no shared memory** | Message-passing algorithms: Centralized coordinator, Ricart-Agrawala, Token Ring, Distributed Lock Managers (ZooKeeper/etcd). High deadlock & partial-failure risk. |
| **Cloud Computing** | Virtualized multi-tenant distributed platform | Hypervisor mediates physical hardware isolation; distributed consensus/leases coordinate VM & microservice access; elastic queues absorb contention. |
| **IoT Environments** | Resource-constrained edge devices (limited RAM/CPU/battery) interacting with gateways, cloud servers, or peer co-devices | **Local (on-device):** Lightweight RTOS mutexes with priority inheritance / interrupt masking. **Edge-to-Cloud / Peer-to-Peer:** Asynchronous pub/sub message brokers (MQTT/CoAP), gateway-mediated queuing, optimistic concurrency with timestamps/leases to tolerate intermittent connectivity and save power. |

---

> [!tip] Part III: Distributed Operating Systems & Reliability

# Module 6: Distributed Systems — Architecture & Theoretical Foundations

## 6.1 Distributed OS vs. Network OS vs. Middleware

A **Distributed System** is a collection of autonomous computing nodes connected over a network that appears to its users as a **single coherent system** (Tanenbaum).

| Feature | Network OS (NOS) | Distributed OS (DOS) | Middleware-Based Distributed System |
| :--- | :--- | :--- | :--- |
| **Core Illusion** | Collection of **autonomous** machines; users explicitly know remote machine names (`\\server\share`, `ssh host`) | **Single System Image (SSI):** Users see one unified virtual uniprocessor | Unified application/service layer over heterogeneous local OSes |
| **OS Homogeneity** | Heterogeneous (Windows, Linux, macOS coexist freely) | Homogeneous (same DOS kernel on every node) | Heterogeneous OSes unified by middleware |
| **Communication** | Explicit remote file transfer, shared files/printers, network protocols (SMB/CIFS, NFS, DNS, DHCP, AD) | Transparent IPC, RPC, Distributed Shared Memory (DSM) | RPC, gRPC, Message Brokers (Kafka/RabbitMQ), CORBA |
| **Resource Management** | Local per machine; admin configures sharing | Global OS scheduler & automatic process migration | Cluster orchestrator (Kubernetes, YARN, Mesos) |
| **Scalability** | High (adding nodes is independent) | Moderate (tightly coupled global coordination) | Very High (cloud-scale) |
| **Examples** | Windows Server (AD), Novell NetWare, Linux + Samba/NFS | Amoeba, Mach, Sprite, Plan 9, LOCUS | Kubernetes, Apache Hadoop, Java RMI, gRPC microservices |

### Seven Dimensions of Distribution Transparency
1. **Access Transparency:** Local and remote resources are accessed using identical operations.
2. **Location Transparency:** Users cannot tell *where* a resource physically resides (e.g., URLs/logical paths).
3. **Migration Transparency:** Resources/processes can move to another node without changing their name.
4. **Relocation Transparency:** Resources can move *while actively in use* without disrupting clients.
5. **Replication Transparency:** Users are unaware that multiple replicas of data/services exist.
6. **Concurrency Transparency:** Multiple users share distributed resources simultaneously without interference.
7. **Failure Transparency:** Partial failures and recovery of nodes/links are hidden from users.

---

## 6.2 Theoretical Foundations: Absence of Global Clock & Shared Memory

Unlike tightly coupled SMPs, distributed nodes have **no shared physical memory**, **no single global physical clock** (quartz crystals suffer *clock drift*), and **unpredictable network delays**.

### Physical Clock Synchronization
- **Cristian's Algorithm (Client-Server):** Client sends request at $T_0$, receives UTC time $C_{\text{UTC}}$ from a time server at $T_1$; estimates propagation delay as $\frac{T_1 - T_0}{2}$ and sets clock to $C_{\text{UTC}} + \frac{T_1 - T_0}{2}$ (never sets clock backward—slows tick rate gradually to preserve `make`/log monotonicity!).
- **Berkeley Algorithm (Internal Averaging):** A master polls all nodes' clock offsets, discards faulty outliers, computes the **average time**, and sends signed adjustment deltas (no external UTC receiver needed).
- **NTP (Network Time Protocol):** Hierarchical *Stratum* architecture (Stratum 0 atomic/GPS clock $\rightarrow$ Stratum 1 servers $\rightarrow$ Stratum $k$) achieving millisecond accuracy over the Internet.

### Logical Clocks: Lamport Timestamps & Vector Clocks

#### 1. Lamport's "Happens-Before" Relation ($a \to b$)
- If $a$ and $b$ occur in the same process and $a$ precedes $b$, then $a \to b$.
- If $a$ is the sending of a message and $b$ is the receipt of that same message, then $a \to b$.
- **Transitivity:** If $a \to b$ and $b \to c$, then $a \to c$.
- If neither $a \to b$ nor $b \to a$, events are **concurrent** ($a \parallel b$).

**Lamport Logical Clock Rules:**
1. Before each local event or send, $P_i$ increments $C_i \leftarrow C_i + 1$ (and attaches timestamp $t = C_i$ to outgoing message).
2. Upon receiving a message with timestamp $t$, $P_j$ updates:
   $$C_j \leftarrow \max(C_j, t) + 1$$
- **Total Ordering:** Break timestamp ties using process IDs: $(C_i(a), i) < (C_j(b), j)$.
- **Limitation:** $a \to b \implies C(a) < C(b)$, **BUT** $C(a) < C(b) \not\implies a \to b$ (cannot tell if two events are causally related or concurrent!).

#### 2. Vector Clocks (Mattern & Fidge — Exact Causality)
Each of $N$ processes keeps a vector $V_i[1..N]$ initialized to zeros:
1. Before every local/send event: $V_i[i] \leftarrow V_i[i] + 1$ (attach full vector $V_i$ to sent message).
2. On receiving message with vector $V_m$: $\forall k,\; V_j[k] \leftarrow \max(V_j[k], V_m[k])$, then $V_j[j] \leftarrow V_j[j] + 1$.
- **Exact Equivalence:** $a \to b \iff V(a) < V(b)$ (all entries $\le$ and at least one strictly $<$). If neither $V(a) < V(b)$ nor $V(b) < V(a)$, then $a \parallel b$ (true concurrency!).

```mermaid
sequenceDiagram
    participant P1 as P1 (init 0,0,0)
    participant P2 as P2 (init 0,0,0)
    participant P3 as P3 (init 0,0,0)

    Note over P1: e1 - L=1, V=[1,0,0]
    P1->>P2: msg1 (L=1, V=[1,0,0])
    Note over P2: e2 - L=max(0,1)+1=2, V=[1,1,0]
    Note over P3: e3 - L=1, V=[0,0,1]
    P2->>P3: msg2 (L=3, V=[1,2,0])
    Note over P3: e4 - L=max(1,3)+1=4, V=[1,2,2]
```
*(Notice: $V(e_1)=[1,0,0]$ and $V(e_3)=[0,0,1]$ are incomparable $\implies e_1 \parallel e_3$, whereas $V(e_1) < V(e_4) \implies e_1 \to e_4$!)*

### Global State, Chandy-Lamport Snapshot, CAP & FLP
- **Consistent Global Cut:** A cut $C$ where if event $e \in C$ and $e' \to e$, then $e' \in C$ (no message is recorded as *received* without its *send* being recorded).
- **Chandy-Lamport Distributed Snapshot Algorithm:** Captures a consistent global state (local states + in-flight channel messages) over FIFO channels using special **Marker** messages without freezing the system:
  1. Initiator records its local state and sends a `Marker` on all outgoing channels.
  2. When a process receives its *first* `Marker` on channel $c$: it records its local state, records channel $c$ as **empty**, sends `Marker` on all outgoing channels, and starts logging all incoming messages on *other* channels until a `Marker` arrives on each of them.
- **CAP Theorem (Brewer / Gilbert & Lynch):** In the presence of a network **Partition (P)**, a distributed data store must choose between **Consistency (C)** (every read returns the most recent write) and **Availability (A)** (every non-failing node returns a non-error response). You cannot guarantee all three simultaneously (`CP` vs. `AP`).
- **FLP Impossibility Result (Fischer, Lynch, Paterson, 1985):** In a purely **asynchronous** network with **even 1 unannounced crash failure**, no deterministic consensus protocol can guarantee both safety and liveness (termination). Practical protocols (Paxos/Raft) bypass FLP using *partial synchrony* (timeouts) or randomization.

---

# Module 7: Distributed Coordination, Deadlocks & Agreement Protocols

## 7.1 Distributed Mutual Exclusion

Because there is no shared memory, distributed processes coordinate CS entry exclusively via messages:

| Algorithm | Category | Messages per CS Entry | Sync Delay | Failure Vulnerability |
| :--- | :--- | :---: | :---: | :--- |
| **Centralized Coordinator** | Server-based | **3** (`Req`, `Grant`, `Rel`) | 2 hops | Single Point of Failure (SPOF) & bottleneck |
| **Lamport's Algorithm** | Permission-based | $3(N - 1)$ | 2 hops | Any crashed node blocks all others |
| **Ricart-Agrawala** | Permission-based | **$2(N - 1)$** (`Req` + `Reply`) | 2 hops | Any crashed node stalls replies |
| **Maekawa's Quorum** | Voting / Quorum | $3\sqrt{N}$ to $5\sqrt{N}$ | 2 hops | Prone to deadlock without `FAILED`/`INQUIRE` messages |
| **Token Ring** | Token-based | $1 \dots \infty$ (passing token) | $1 \dots N-1$ | Lost token or broken ring node requires regeneration |
| **Suzuki-Kasami** | Token-based (Broadcast) | **$0$ or $N$** | 0 or 2 | Token loss requires election & regeneration |

### Ricart-Agrawala Protocol Flow
1. To enter CS, $P_i$ multicasts `REQUEST(timestamp, i)` to all other $N-1$ nodes.
2. When $P_j$ receives `REQUEST(T, i)`:
   - If $P_j$ is neither in CS nor wanting CS $\implies$ immediately sends `OK`.
   - If $P_j$ is **in CS** $\implies$ queues (defers) the request until $P_j$ exits.
   - If $P_j$ **also wants CS** $\implies$ compares `(T, i)` vs. its own `(T_j, j)`: lowest timestamp wins! If $P_i$ wins, send `OK`; else defer.
3. $P_i$ enters CS once it collects all $N-1$ `OK`s; upon exit, sends `OK` to all deferred requests.

```mermaid
sequenceDiagram
    participant P1 as P1 (ts=8)
    participant P2 as P2 (ts=12)
    participant P3 as P3 (not interested)

    P1->>P2: REQUEST(8, P1)
    P1->>P3: REQUEST(8, P1)
    P2->>P1: REQUEST(12, P2)
    P2->>P3: REQUEST(12, P2)
    P3-->>P1: OK
    P3-->>P2: OK
    Note over P1: P1 compares 8 vs 12 and defers P2
    Note over P2: P2 compares 8 vs 12 so P1 wins
    P2-->>P1: OK
    Note over P1: P1 has all OKs and ENTERS CS
    Note over P1: P1 exits CS and sends deferred OK
    P1-->>P2: OK
    Note over P2: P2 has all OKs and ENTERS CS
```

---

## 7.2 Distributed Deadlocks

- **Resource Deadlock (AND model):** Process waits for *all* requested resources simultaneously.
- **Communication Deadlock (OR model):** Process waits for a message from *any* one of a set of peers.

### Distributed Deadlock Prevention (Timestamp-Based — Rosenkrantz)
Every transaction/process gets a unique birth timestamp (`older = smaller timestamp`):
- **Wait-Die (Non-Preemptive):** If an *older* process requests a resource held by a *younger* process, it **waits**. If a *younger* process requests from an *older* one, it **dies** (aborts and restarts with its *original* timestamp so it eventually becomes oldest and cannot starve).
- **Wound-Wait (Preemptive):** If an *older* process requests from a *younger* process, it **wounds** (forcibly preempts/aborts) the younger one. If a *younger* requests from an *older*, it **waits**. *(Causes fewer aborts than Wait-Die!)*

### Distributed Deadlock Detection: Chandy-Misra-Haas Edge-Chasing Algorithm
Avoids building a centralized global Wait-For Graph (which suffers from *phantom deadlocks* due to stale messages):
- When $P_i$ blocks waiting for $P_j$ on another site, it initiates a **Probe** message `(initiator, sender, receiver) = (i, i, j)`.
- Any blocked process $P_k$ receiving `(i, j, k)` forwards `(i, k, m)` along every outgoing wait-for edge $(P_k \to P_m)$.
- If the probe ever returns to the **initiator** (`receiver == i`), a distributed cycle exists $\implies$ **DEADLOCK DETECTED!**

---

## 7.3 Election Algorithms

Used to elect a unique **Coordinator** after a crash or startup (assumes every process has a unique ID; highest live ID wins):

1. **Bully Algorithm (Garcia-Molina):**
   - Process $P$ notices coordinator is dead and sends `ELECTION` to all nodes with **higher IDs**.
   - If nobody responds within timeout, $P$ wins and broadcasts `COORDINATOR`.
   - If a higher-ID node responds `OK`, $P$ yields and waits; the higher node takes over the election ("bullies" lower nodes).
   - *Message complexity:* Best $O(N)$, Worst $O(N^2)$ (when lowest-ID node initiates).
2. **Ring Algorithm (Chang-Roberts):**
   - Nodes arranged in a logical ring. Initiator sends `ELECTION([myID])` clockwise.
   - Each node appends its own ID (or forwards the max ID) until the message completes a full circle back to the initiator.
   - Initiator picks $\max(\text{IDs})$ and circulates a `COORDINATOR(winner)` message around the ring.
   - *Message complexity:* Always $2N$ messages (predictable, handles concurrent elections cleanly).

---

## 7.4 Agreement & Consensus Protocols

### 1. Byzantine Generals Problem (Lamport, Shostak & Pease)
Nodes may not merely crash—they may be **Byzantine (arbitrary/malicious)**, sending conflicting values to different peers.
- **Core Theorem (Unsigned/Oral Messages):** Reaching Byzantine consensus despite $f$ traitors requires at least:
  $$N \ge 3f + 1 \quad \text{total nodes}$$
  *(e.g., to tolerate $f = 1$ traitor, you need at least **4 generals**; 3 generals with 1 traitor is provably unsolvable! With cryptographic **signed messages**, $N \ge f + 2$ suffices.)*
- **Real-World Significance:** Foundation of PBFT (Practical Byzantine Fault Tolerance) and blockchain consensus engines.

### 2. Atomic Commit: Two-Phase Commit (2PC) & Three-Phase Commit (3PC)
Ensures all distributed database/file nodes either **ALL COMMIT** or **ALL ABORT** a transaction atomically.

```mermaid
sequenceDiagram
    participant C as Coordinator
    participant P1 as Participant 1
    participant P2 as Participant 2

    Note over C,P2: PHASE 1 - Voting (Prepare)
    C->>P1: VOTE_REQUEST (Prepare)
    C->>P2: VOTE_REQUEST (Prepare)
    P1-->>C: VOTE_COMMIT (Logged locally)
    P2-->>C: VOTE_COMMIT (Logged locally)

    Note over C,P2: PHASE 2 - Decision (Commit / Abort)
    Note over C: All voted COMMIT so write COMMIT to WAL
    C->>P1: GLOBAL_COMMIT
    C->>P2: GLOBAL_COMMIT
    P1-->>C: ACK
    P2-->>C: ACK
```

- **Fatal Flaw of 2PC:** It is a **blocking protocol**—if the Coordinator crashes *after* participants vote `VOTE_COMMIT` (entered the uncertain `READY` state) but *before* sending `GLOBAL_COMMIT`/`GLOBAL_ABORT`, participants must hold locks indefinitely until the coordinator recovers!
- **Three-Phase Commit (3PC):** Inserts a **`PRE-COMMIT`** phase between Voting and Commit so participants can time out and safely decide without blocking (assuming synchronous bounds, though still vulnerable to network partitions).

### 3. Modern Crash-Fault Consensus: Paxos & Raft
Used in real distributed systems (Google Chubby, etcd, CockroachDB, ZooKeeper) to tolerate $f$ crash failures using **$2f + 1$ nodes** (majority quorum):
- **Paxos (Lamport):** Two-phase quorum protocol (*Prepare/Promise* $\rightarrow$ *Accept/Accepted*) among *Proposers*, *Acceptors*, and *Learners*. Provably safe under asynchrony, famously subtle to implement.
- **Raft (Ongaro & Ousterhout):** Designed for understandability—decomposes consensus into **Leader Election** (randomized election timeouts, monotonic *Terms*), **Log Replication** (leader appends entries & commits once a majority acknowledges), and **Safety** (only nodes with up-to-date logs can win election).

---

# Module 8: Distributed Resource Management & Load Balancing

## 8.1 Distributed File Systems (DFS)

A **DFS** enables clients to access and share files stored on remote servers as if they were local (location & access transparency).

### Design Trade-offs: Stateful vs. Stateless Servers
| Aspect | Stateless Server (e.g., NFSv2/v3) | Stateful Server (e.g., AFS, NFSv4) |
| :--- | :--- | :--- |
| **Server Memory** | Keeps **no** open-file tables or client offsets; every RPC is self-contained & idempotent. | Tracks open files, current offsets, locks, and client cache leases. |
| **Crash Recovery** | Trivial! Client just retries RPC until server reboots. | Complex — must reconstruct or expire client state after server/client crashes. |
| **Performance & Locks** | Larger messages; external lock manager required; read-ahead hard. | Shorter messages, native file locking, server callbacks for strong cache consistency. |

### Landmark DFS Case Studies
1. **NFS (Sun Network File System):** Mounts remote directories into local VFS; uses **client-side block caching** with attribute polling / close-to-open validation (NFSv3 stateless; NFSv4 stateful with leases & compound RPCs).
2. **AFS (Andrew File System):** Designed for campus/enterprise scalability (thousands of clients). Uses **whole-file caching** on client local disk (`Venus` daemon $\leftrightarrow$ `Vice` server) and **Callbacks** (server promises to notify clients if another client modifies a cached file—dramatically slashing server load!).
3. **GFS / HDFS (Google File System / Hadoop DFS):** Engineered for massive sequential read/append big-data workloads on commodity hardware. Single **Master/NameNode** holds metadata; files split into huge chunks ($64\text{–}128\text{ MB}$) replicated $3\times$ across **Chunkservers/DataNodes**.

---

## 8.2 Distributed Shared Memory (DSM)

**DSM** provides the *illusion* of a single globally shared virtual address space across a cluster of physically distributed machines with no shared physical RAM, implemented via virtual memory page faults and network messaging.

### Key Issues in DSM
- **Granularity & False Sharing:** Page-based DSM (e.g., Ivy) transfers $4\text{ KB}$ pages on page faults. If Node A writes variable `x` and Node B writes an *unrelated* variable `y` residing on the **same memory page**, the page ping-pongs endlessly across the network (**Thrashing / False Sharing**).
- **Memory Consistency Models (Strictest $\to$ Weakest):**
  1. **Strict Consistency:** Any read returns the value of the *most recent absolute global-time* write (impossible in distributed systems without global clock).
  2. **Sequential Consistency (Lamport):** All processes observe all memory operations in the **same global sequential order**, preserving each process's own program order.
  3. **Causal Consistency:** Only *causally related* writes ($W_1 \to W_2$) must be seen in the same order by everyone; concurrent writes may be seen in different orders.
  4. **PRAM / FIFO Consistency:** Writes by a *single* process are seen in order by all others, but writes from different processes can interleave arbitrarily.
  5. **Release / Entry Consistency:** Memory updates are only synchronized across nodes at explicit lock `acquire()` and `release()` boundaries (fast & practical!).

---

## 8.3 Load Balancing in Concurrent & Distributed OS

**Load Balancing** redistributes computational workload across multiple CPUs (SMP) or distributed nodes to maximize throughput, minimize response time, and prevent some processors from sitting idle while others are overloaded.

### A. SMP (Tightly Coupled Concurrent OS) Load Balancing
- **Push Migration:** A periodic kernel task checks core queue lengths and *pushes* excess threads from overloaded CPUs to idle CPUs.
- **Pull Migration:** An idle CPU actively *pulls* a waiting thread from a busy CPU's run queue (**Work Stealing**).
- **Processor Affinity Trade-off:** Moving a thread to another core invalidates its warm **L1/L2 cache**! OSes balance load while respecting **Soft Affinity** (prefer same core) or **Hard Affinity** (user-pinned via Task Manager / `sched_setaffinity`) and **NUMA awareness** (keep thread near its RAM bank).

### B. Distributed Load Balancing Taxonomy & Four Policies

```mermaid
flowchart TD
    LB["Distributed Load Balancing Policies"] --> Info["1. Information Policy: Demand-Driven, Periodic, State-Change-Driven"]
    LB --> Trans["2. Transfer Policy: Threshold-Based (Overloaded vs. Underloaded)"]
    LB --> Sel["3. Selection Policy: Which process to migrate (new, small state, high remaining CPU)"]
    LB --> Loc["4. Location Policy: Target node selection (Polling, Random, Negotiation, Shortest Queue)"]
```

- **Static vs. Dynamic:**
  - *Static:* Placement decisions fixed *a priori* using probabilistic/graph models (low runtime overhead; blind to bursts).
  - *Dynamic:* Adapts in real time using live CPU/queue/memory metrics (higher overhead; far superior under bursty workloads).
- **Initiation Strategies:**
  - **Sender-Initiated:** Overloaded nodes search for underloaded nodes to offload tasks. *(Excels at low-to-moderate system loads; degrades at high load because everyone is polling!)*
  - **Receiver-Initiated:** Idle/underloaded nodes actively solicit tasks from overloaded nodes. *(Excels at heavy system loads; stable under saturation!)*
  - **Symmetric (Hybrid):** Combines both sender- and receiver-initiated triggers.
- **Process Migration Steps:** (1) Freeze process on source node $\rightarrow$ (2) Transfer PCB, execution state, open files & memory (*Eager Copy*, *Pre-Copy* for live VM migration, or *Copy-on-Reference* on-demand paging) $\rightarrow$ (3) Forward pending messages $\rightarrow$ (4) Resume on destination node.

---

# Module 9: Fault Tolerance & Recovery

## 9.1 Dependability & Failure Models

- **Fault $\to$ Error $\to$ Failure Chain:** A *Fault* (root defect, e.g., cosmic ray bit-flip or bug) causes an *Error* (invalid internal state), which manifests externally as a *Failure* (deviation from specification).
- **Dependability Attributes:** **Availability** ($\frac{\text{MTTF}}{\text{MTTF} + \text{MTTR}}$), **Reliability** (continuous failure-free run over interval $[0, t]$), **Safety** (no catastrophe even when failing), **Maintainability** (ease of repair).

### Failure Classification (Mildest $\to$ Most Severe)
1. **Crash (Fail-Stop):** Server halts cleanly and stays halted.
2. **Omission:** Fails to receive or send certain messages (buffer overflow, dropped packets).
3. **Timing:** Correct output, but delivered too early or too late (violates real-time deadline).
4. **Response (Value / State-Transition):** Delivers wrong value or enters wrong state.
5. **Arbitrary / Byzantine:** Exhibits any behavior—including lying, corrupting data, or malicious collusion.

### Masking Failures via Redundancy
- **Information Redundancy:** Extra bits added to detect/correct errors (Parity, CRC, Hamming ECC codes).
- **Time Redundancy:** Re-executing a failed operation or retransmitting dropped packets (works for transient faults).
- **Physical Redundancy:** Extra hardware/processes—e.g., **Triple Modular Redundancy (TMR)** runs 3 identical modules into a majority **Voter** (masks any 1 faulty component).

---

## 9.2 Error Recovery: Checkpointing, Domino Effect & Stable Storage

- **Forward Error Recovery:** Apply corrective redundancy (e.g., ECC, erasure coding) to keep moving forward without rolling back.
- **Backward Error Recovery:** Roll system state back to a previously saved **Checkpoint** stored on **Stable Storage** (mirrored non-volatile storage with atomic write semantics & **Write-Ahead Logging — WAL**).

### Uncoordinated Checkpointing & The Domino Effect
If processes take local checkpoints independently, rolling back one crashed process can trigger a cascading chain of rollbacks all the way back to initial startup—the **Domino Effect**!

```mermaid
flowchart LR
    subgraph P1["Process P1"]
        C10["Start"] --> C11["CP 1.1"] --> M1["Send m1"] --> C12["CP 1.2"] --> Crash["X CRASH!"]
    end
    subgraph P2["Process P2"]
        C20["Start"] --> C21["CP 2.1"] --> R1["Recv m1"] --> M2["Send m2"] --> C22["CP 2.2"]
    end
    M1 -.->|"m1"| R1
    M2 -.->|"m2"| C12
```
*(If `P1` crashes and rolls back to `CP 1.2`, it loses `m2`; if `P2` rolled back past `R1` to `CP 2.1`, `m1` becomes an orphan/inconsistent dependency, cascading rollbacks back to `Start`!)*

- **Solutions to the Domino Effect:**
  1. **Coordinated Checkpointing:** Uses a 2-phase protocol (like Chandy-Lamport) so all processes save a globally **consistent recovery line** simultaneously.
  2. **Message Logging (Pessimistic / Optimistic):** Combine local checkpoints with logging non-deterministic received messages to stable storage so a crashed node replays its log deterministically without rolling back healthy peers.

---

> [!tip] Part IV: Security, Protection & Practical Systems

# Module 10: Protection, Security, Malware Defense & Audit Trails

## 10.1 Security Provision in Operating Systems

- **Protection (Internal):** OS mechanisms controlling how programs, processes, and users access internal logical/physical resources (enforcing the **Principle of Least Privilege**).
- **Security (External & Systemic):** Defending the entire system against unauthorized access, tampering, and denial of service from both external and internal adversaries.
- **CIA Triad + AAA Framework:**
  - **CIA:** **C**onfidentiality (no unauthorized disclosure), **I**ntegrity (no unauthorized modification), **A**vailability (reliable access for authorized users).
  - **AAA:** **A**uthentication (verify identity: password, MFA, biometrics, Kerberos/PKI), **A**uthorization (enforce permissions), **A**ccounting/Auditing (record all actions).

### Hardware Privilege Rings & The Reference Monitor

```mermaid
flowchart LR
    Sub["Subject (User / Process in Ring 3)"] -->|"Access Request (Syscall)"| RM["Reference Monitor (Ring 0 Kernel: Tamperproof, Always Invoked, Verifiable)"]
    RM -->|"Query Policy"| DB["Access Control Database (ACLs / Capabilities / MAC Labels)"]
    DB -->|"Policy Decision"| RM
    RM -->|"Allow / Deny"| Obj["Object (File / Memory / Device / Socket)"]
```

- **x86 Privilege Rings:** **Ring 0** (OS Kernel — full hardware access), **Ring 1–2** (Device drivers/hypervisor extensions, mostly unused in modern OSes), **Ring 3** (User applications — restricted). Modern OSes pair this with **SMAP/SMEP** (stopping kernel from executing/reading user-space pages recklessly).

---

## 10.2 Access Control Models: Matrix, ACLs, Capabilities, DAC, MAC & RBAC

An **Access Control Matrix** has **Subjects (Domains)** as rows, **Objects (Files/Devices)** as columns, and **Rights** (`r, w, x, own, switch`) in cells. Because the matrix is huge and sparse, OSes implement it in two dual ways:

| Representation | Decomposition | Fast Operation | Hard Operation | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Access Control List (ACL)** | Stored **by Column** (attached to each Object) | Revoking a user's access to a specific file | Finding all files a user can access | UNIX/Linux ACLs, Windows NTFS DACLs |
| **Capability List** | Stored **by Row** (held as unforgeable tokens by each Subject) | Passing/delegating a right to another process | Globally revoking a capability once shared | File descriptors, Mach ports, Capsicum, seL4 |

- **DAC (Discretionary Access Control):** Resource owner decides who gets access (standard Linux `chmod`, Windows file sharing). Vulnerable to **Trojan Horses** running with the owner's privileges.
- **MAC (Mandatory Access Control):** System-wide policy enforced by kernel using security labels (Top Secret, Secret, Unclassified); users *cannot* override it (SELinux, AppArmor).
  - **Bell-LaPadula Model (Confidentiality):** *"No Read Up (`Simple Security`), No Write Down (`*-Property`)."*
  - **Biba Model (Integrity):** *"No Read Down, No Write Up."*
- **RBAC (Role-Based Access Control):** Permissions are bound to *Roles* (e.g., `DBA`, `Auditor`, `Student`) rather than individual users, simplifying enterprise administration.

---

## 10.3 File Protections in Windows, Linux, and macOS

| Dimension | Windows (NTFS) | Linux (ext4 / VFS) | macOS (APFS / Darwin) |
| :--- | :--- | :--- | :--- |
| **Identity Basis** | **SID** (Security Identifier) + Access Token | **UID / GID** (User & Group IDs) | **UID / GID** + UUIDs (Open Directory) |
| **Base Permission Model** | **Security Descriptor** containing Owner SID, **DACL** (Discretionary ACL of Allow/Deny ACEs; explicit *Deny* overrides *Allow*), and **SACL** (Auditing) | **9-bit POSIX `rwx`** for **U**ser / **G**roup / **O**ther (e.g., `0755`) + **3 Special Bits**: `SUID` (`4`, runs as file owner), `SGID` (`2`), **Sticky Bit** (`1`, e.g., `/tmp` — only owner can delete) | **POSIX `rwx`** + **NFSv4 ACLs** (fine-grained Allow/Deny with inheritance) |
| **Extended Controls** | Inheritance flags, **EFS** (Encrypting File System), **BitLocker** full-volume encryption | **POSIX ACLs** (`getfacl`/`setfacl`), **Immutable flags** (`chattr +i`), **SELinux / AppArmor** MAC labels | **SIP** (System Integrity Protection — even `root` cannot alter `/System`!), **TCC** (app privacy consent), **FileVault** APFS encryption, **Quarantine** xattrs |

---

## 10.4 Virus & Malware Protection Provision in an OS

### Malware Taxonomy
- **Virus:** Self-replicating malicious code that attaches to a *host* executable/document and requires human/host execution to spread (file infector, boot-sector, macro, polymorphic).
- **Worm:** Standalone self-propagating malware that spreads autonomously across networks exploiting OS/service vulnerabilities (e.g., WannaCry via EternalBlue).
- **Trojan Horse:** Disguises itself as legitimate software to trick users into executing it (backdoors, info-stealers).
- **Rootkit:** Hides its presence by hooking system calls, modifying kernel modules, or compromising bootloaders.
- **Ransomware:** Encrypts user/system files and demands payment for the decryption key.

### Built-In OS Defenses Against Malware
1. **Memory Exploit Mitigations:**
   - **DEP / NX Bit (No-Execute):** Hardware page-table flag marking stack/heap pages non-executable (stops shellcode injection).
   - **ASLR (Address Space Layout Randomization):** Randomizes stack, heap, and library load addresses on every boot/run to defeat return-oriented attacks.
2. **Code Signing & Boot Integrity:**
   - **UEFI Secure Boot:** Verifies cryptographic signatures of bootloaders and kernels before execution (defeats bootkits).
   - **Kernel Patch Protection (Windows PatchGuard) / macOS Signed System Volume (SSV):** Prevents rootkits from modifying kernel tables/syscalls.
3. **Detection Engines & Sandboxing:**
   - **Signature-Based Detection:** Matches known malware hashes/byte patterns (fast, zero false positives, misses zero-days).
   - **Heuristic & Behavioral / ML Analysis:** Monitors suspicious runtime syscall sequences (mass file encryption $\rightarrow$ ransomware kill; AMSI in Windows Defender inspects obfuscated PowerShell/Batch scripts in memory!).
   - **Sandboxing & Least Privilege:** Windows UAC / AppContainer, Linux `seccomp-bpf` / containers, macOS App Sandbox + Gatekeeper/XProtect.

---

## 10.5 Operating System Audit Trail Management

An **OS Audit Trail** is a chronological, tamper-resistant record of security-relevant system events providing **Accountability**, **Forensic Investigation**, **Intrusion Detection**, and **Regulatory Compliance** (ISO 27001, PCI-DSS, NDPR/GDPR).

### What Every Good Audit Record Captures (The 5 W's)
1. **Who:** Subject identity (UID/SID, session ID, process PID).
2. **What:** Action attempted (login, privilege escalation, file open/delete, policy change).
3. **When:** Synchronized high-resolution timestamp (NTP/UTC).
4. **Where:** Target object (file path, host IP, port, service).
5. **Outcome:** Success or Failure (and reason/error code).

### Platform Audit Subsystems
- **Windows:** **Windows Event Log** (`Event Viewer` — *Security*, *System*, *Application*, *Sysmon* logs), driven by **SACLs** on NTFS/Registry objects and Group Policy Audit Settings (e.g., Event ID `4624` Logon Success, `4625` Failed Logon, `4688` Process Creation).
- **Linux:** **`auditd`** (Linux Audit Framework hooking kernel syscalls via `auditctl` rules, writing to `/var/log/audit/audit.log`), **`rsyslog`** (`/var/log/auth.log`, `/var/log/syslog`), and **`systemd-journald`** (`journalctl`).
- **macOS:** **Unified Logging System** (`log show`) + **Endpoint Security Framework** (replacing legacy OpenBSM).

### Audit Trail Hardening Best Practices
- **Log Rotation & Retention:** Prevents disk exhaustion DoS (`logrotate`).
- **Tamper Resistance:** Forward logs in real time to an external **SIEM** (Splunk, Wazuh, ELK) or **WORM** (Write-Once-Read-Many) storage and cryptographically hash-chain log blocks so attackers cannot cover their tracks after gaining root.

---

# Module 11: Command-Line Editors, Batch Scripting & C/Linux Systems Programming

## 11.1 Windows vs. Linux Command-Line Editors

| Feature | Windows CLI Editing Environment | Linux / UNIX CLI Editors |
| :--- | :--- | :--- |
| **Native Classic Tools** | MS-DOS `EDIT` (removed in 64-bit Windows), `copy con file.txt`, `edlin`, `doskey` (command history), **PowerShell PSReadLine** (modern interactive editing) | **`vi` / `vim` / `neovim`**, **`nano`**, **`emacs`**, **`ed`** (line editor), **`sed`** (stream editor) |
| **Editing Paradigm** | Historically GUI-centric (`notepad.exe`, VS Code); modern Windows ships **PowerShell** + optional `winget`/WSL ports of `vim`/`nano` | Deeply terminal-first: **Modal** (`vim`: Normal, Insert, Visual, Command modes) vs. **Modeless** (`nano`: Ctrl shortcuts shown at bottom; `emacs`: extensible Lisp environment) |
| **Scripting & Pipelines** | PowerShell pipelines pass structured **.NET Objects** (`Get-Process \| Where-Object CPU -gt 10`); `findstr` / `Select-String` | UNIX philosophy: everything is a text stream; non-interactive batch editing via **`sed`** & **`awk`** piped with `grep` |
| **Remote Administration** | WinRM / OpenSSH + PowerShell Remoting | Ubiquitous over low-bandwidth SSH (`vi` is mandated by POSIX on virtually every UNIX/Linux machine!) |

---

## 11.2 Creating and Extending Batch Files & Shell Scripts

A **Batch File** (`.bat` or `.cmd` on Windows, interpreted by `cmd.exe`) or **Shell Script** (`.sh` on Linux/macOS, interpreted by `bash`/`sh`) automates repetitive OS administrative and operational sequences without compiling a binary.

### Core Windows Batch Constructs
- **Suppress command echoing:** `@echo off`
- **Variables & User Input:** `set NAME=CSC510`, `set /p USER=Enter name: `, accessed as `%NAME%` (or `!VAR!` with `setlocal enabledelayedexpansion` inside loops).
- **Command-Line Arguments:** `%0` (script name), `%1`..`%9` (positional parameters).
- **Control Flow:**
  - `IF EXIST filename (...) ELSE (...)`, `IF %ERRORLEVEL% NEQ 0 (...)`
  - `FOR /L %%i IN (1,1,10) DO ...` (numeric loop), `FOR %%f IN (*.log) DO ...` (file iteration)
  - Subroutines & Jumps: `CALL :label` ... `GOTO :EOF`
- **Redirection & Piping:** `>` (overwrite), `>>` (append), `2>&1` (merge `stderr` to `stdout`), `|` (pipe).

### Practical Extended Batch Script Example (Automated Log Backup & Audit)
```bat
@echo off
setlocal enabledelayedexpansion
:: Automated Backup & Retention Extension Script
set "SRC=%~1"
set "DST=C:\Backups\%DATE:/=-%"
if "%SRC%"=="" (
    echo Usage: %~nx0 ^<SourceFolder^>
    exit /b 1
)
if not exist "%DST%" mkdir "%DST%"
xcopy "%SRC%\*.*" "%DST%\" /E /I /Y >> "%DST%\backup.log" 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [%TIME%] Backup succeeded to %DST%
) else (
    echo [%TIME%] Backup FAILED with code %ERRORLEVEL%
)
endlocal
```
- **Extending Batch Files:** Schedule via **Windows Task Scheduler (`schtasks`)**, invoke **PowerShell** one-liners (`powershell -Command "..."`) for JSON/HTTP/WMI tasks, or chain error-checked pipelines (`&&` on success, `||` on failure). *(Linux equivalent: `#!/usr/bin/env bash` + `chmod +x script.sh` + `cron` / `systemd` timers.)*

---

## 11.3 Practical Systems Programming: Linux Commands & C OS Primitives

### Essential UNIX/Linux System Commands
| Category | Commands |
| :--- | :--- |
| **Processes & Monitoring** | `ps aux`, `top` / `htop`, `kill -9 <pid>`, `nice` / `renice`, `bg`, `fg`, `jobs`, `pstree` |
| **Files & Permissions** | `ls -la`, `chmod 755`, `chown user:group`, `ln -s` (symlink), `df -h`, `du -sh`, `find`, `grep` |
| **Memory & System** | `free -h`, `vmstat`, `iostat`, `dmesg`, `strace <cmd>`, `lsof`, `uname -a`, `uptime` |
| **IPC & Networking** | `ipcs` (inspect shared memory/semaphores/msg queues), `ipcrm`, `ss -tulpn`, `ping`, `netstat` |

### Core POSIX / Linux C System Calls
- **Process Lifecycle:** `pid_t pid = fork();` (returns `0` in child, child PID in parent, `-1` on error), `execvp()` (replaces process image), `waitpid()` (reaps child to prevent **Zombie** processes; a child whose parent dies becomes an **Orphan** adopted by `init`/`systemd` PID 1).
- **IPC Primitives:**
  - *Pipes:* `pipe(fd)` (unidirectional byte stream between related processes), `mkfifo()` (named pipe).
  - *Shared Memory:* `shm_open()` + `ftruncate()` + `mmap()` (POSIX) or `shmget()`/`shmat()` (System V).
  - *Message Queues (Mailboxes):* `mq_open()`, `mq_send()`, `mq_receive()`.
  - *Threads & Synchronization:* `pthread_create()`, `pthread_join()`, `pthread_mutex_lock()`, `sem_init()`, `sem_wait()`, `sem_post()`.

### Implementing a CPU Scheduler Simulator (Practical Blueprint)
To cleanly implement any CPU scheduling algorithm (FIFO, SJF, RR, Priority) in C/Python/Go/Rust:
1. Define a `PCB` struct: `{ pid, arrival_time, burst_time, remaining_time, priority, start_time, completion_time, waiting_time, turnaround_time }`.
2. Maintain a `clock = 0`, a `ready_queue`, and a `completed_count`.
3. Loop `while (completed_count < n)`: admit newly arrived processes (`arrival_time <= clock`), pick next process per policy (FIFO = queue front; RR = front for `min(quantum, remaining)`), advance `clock`, record Gantt slice, compute `TAT = CT - AT` and `WT = TAT - BT` upon finish.
4. Print Gantt chart, per-process metrics table, and average $WT$, $TAT$, and $RT$.

---

# Module 12: High-Yield Exam Revision Cheat Sheet

## 12.1 Must-Memorize Formulas

| Topic | Formula |
| :--- | :--- |
| **Turnaround Time** | $TAT = \text{Completion Time} - \text{Arrival Time}$ |
| **Waiting Time** | $WT = TAT - \text{Burst Time}$ |
| **SJF Burst Prediction** | $\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n \quad (0 \le \alpha \le 1)$ |
| **Effective Access Time (TLB)** | $\text{EAT} = \alpha(\epsilon + m) + (1 - \alpha)(\epsilon + 2m)$ |
| **Effective Access Time (Demand Paging)** | $\text{EAT} = (1 - p) \cdot m + p \cdot \text{PFST}$ |
| **Amdahl's Law (Parallel Speedup)** | $S(N) = \frac{1}{(1 - P) + \frac{P}{N}}$ *(where $P$ = parallelizable fraction, $N$ = cores)* |
| **Availability** | $A = \frac{\text{MTTF}}{\text{MTTF} + \text{MTTR}}$ |
| **Byzantine Agreement Bound** | $N \ge 3f + 1$ (oral/unsigned), $N \ge f + 2$ (signed) |
| **Crash-Fault Quorum (Paxos/Raft)** | $N \ge 2f + 1$ |
| **RAID Usable Capacity** | RAID 1: $50\%$; RAID 5: $\frac{N-1}{N}$; RAID 6: $\frac{N-2}{N}$ |

## 12.2 Rapid-Fire Exam Distinctions

- **Interleaving vs. Overlapping:** Uniprocessor multiprogramming *interleaves* processes in time; multiprocessor concurrency *overlaps* execution truly in parallel.
- **Process vs. Thread:** Processes own isolated address spaces (heavyweight context switch); threads share code/data/heap inside one process and keep private PC/registers/stack (lightweight switch).
- **Semaphore vs. Monitor Condition Variable:** Semaphores *remember* signals via an integer counter; condition variables have **no counter**—a `csignal` with no waiter is lost!
- **Deadlock vs. Starvation vs. Livelock:** Deadlock = permanently blocked waiting in a cycle; Starvation = runnable but perpetually skipped; Livelock = actively changing state while making zero progress.
- **Protection vs. Security:** Protection = internal access control over OS objects; Security = defending the entire system against external/internal threats (authentication, encryption, I/O defense).
- **NOS vs. DOS:** NOS exposes independent autonomous machines explicitly; DOS creates a seamless **Single System Image (SSI)** hiding machine boundaries.
- **Lamport Clock vs. Vector Clock:** Lamport gives $a \to b \implies C(a) < C(b)$ (one-way); Vector clocks give $a \to b \iff V(a) < V(b)$ (exact causality + concurrency detection).

## 12.3 Likely Undergraduate Exam Questions (Self-Test)

1. *Draw and explain the 7-state process transition model. Why does an OS suspend processes, and how does the medium-term scheduler prevent thrashing?*
2. *Differentiate between Programmed I/O, Interrupt-Driven I/O, and DMA. Trace how the CPU uses the Interrupt Vector Table (IVT/IDT) when a disk DMA completion interrupt arrives.*
3. *State the four Coffman conditions for deadlock. Show how each can be broken in Deadlock Prevention, and explain why Banker's Algorithm is classified as Avoidance rather than Prevention.*
4. *Using semaphores, write the solution to the Producer-Consumer problem (unbounded and bounded buffer). Explain precisely why reversing `wait(N)` and `wait(S)` in the Consumer causes deadlock.*
5. *Compare Semaphores, Monitors (Hoare vs. Mesa semantics), and Message Passing for enforcing mutual exclusion. Show how mailboxes solve the bounded-buffer problem.*
6. *Discuss the implementation of Mutual Exclusion across Uniprocessor, Multiprocessor, Distributed, Cloud, and IoT platforms.*
7. *Compare Ricart-Agrawala, Centralized Coordinator, and Token Ring algorithms for distributed mutual exclusion in terms of message complexity, synchronization delay, and fault tolerance.*
8. *Explain the Domino Effect in uncoordinated checkpointing. How do Coordinated Checkpointing and Chandy-Lamport Global Snapshots solve it?*
9. *Why is Two-Phase Commit (2PC) called a blocking protocol? Contrast 2PC with Paxos/Raft and state the Byzantine Generals $3f + 1$ bound.*
10. *Compare File Protections in Windows (NTFS DACL/SACL), Linux (POSIX `rwx`/SUID/SELinux), and macOS (APFS/SIP), and explain how OS Audit Trails and malware mitigations (DEP/ASLR/Secure Boot) reinforce security.*
