---
tags:
  - school
  - 500L
state: in-progress
start date: 2026-11-13
end date:
context: school
importance: important
urgency:
Folders:
  - 500L
  - School
  - 1st-semester
lecturers:
  - Dr. Koleosho
publish: true
---

# CSC 518 Software Testing

%%LECTURE 1 (20/11/26)%%

## Software Engineering

- The economies of all developed nations are dependent on software.
- More and more systems are software controlled.
- Software engineering is concerned with theories, methods, and tools for professional software development.
- Software engineering expenditure represents a significant fraction of the GNP of developed countries.

### Software Costs

- Software costs often dominate system costs. The costs of software on a PC are often greater than the hardware cost.
- Software costs more to maintain than it does to develop.
- Software engineering is concerned with cost-effective software development.

### What is Software Engineering?

- State of the art of developing **quality** software systems that are:
  - **on time**
  - **within budget**
  - with acceptable performance
  - with correct operation
- Systematic collection of techniques, methodologies, and guidelines/tools that help with the production of:
  - a high-quality software system
  - with a given budget
  - before a given deadline
  - while change occurs.

### Why Study Software Engineering?

- **To acquire skills to develop large programs:**
  - Exponential growth in complexity and difficulty level with size.
- **Ability to solve complex programming problems:**
  - How to break large projects into smaller and manageable parts.
- **Learn techniques of:**
  - specification, design, interface development, testing, project management, etc.
- **To acquire skills to be a better programmer:**
  - Higher productivity
  - Better quality programs

### Software Crisis

Software products:
- fail to meet user requirements
- frequently crash
- are expensive
- are difficult to alter, debug, and enhance
- are often delivered late
- use resources non-optimally

#### Factors Contributing to the Software Crisis

- Larger problems
- Complexity:
  - The system is so complex that no single programmer can understand it anymore.
  - The introduction of one bug fix causes another bug.
- Lack of adequate training in software engineering
- Increasing skill shortage
- Low productivity improvements

### Programs versus Software Products

| Programs | Software Products |
| --- | --- |
| Usually small in size | Large |
| Author is sole user | Large number of users |
| Single developer | Team of developers |
| Lacks proper user interface | Well-designed interface |
| Lacks proper documentation | Well documented & user manual prepared |
| Ad hoc development | Systematic development |

### Software Products

- **Generic products:** Stand-alone systems produced by a development organization and sold on the open market to any customer.
- **Customized products:** Systems commissioned by a specific customer and developed specially by some contractor.
- **Product vs. process:**
  - Our goal is to develop software products.
  - The process is how we do it.

### Software Product Attributes

- Performance
- Usability
- Maintainability
- Reusability
- Portability
- Understandability

#### Importance of Product Characteristics

- The relative importance of these characteristics depends on the product and the environment in which it is to be used.
- In some cases, some attributes may dominate (e.g., in safety-critical real-time systems, key attributes may be dependability and efficiency).
- Costs tend to rise exponentially if very high levels of any one attribute are required.

#### Efficiency Costs

Cost increases exponentially as efficiency increases:

![[Pasted image 20261120094757.png]]

### Software Development Activities

| Activity | Description |
| --- | --- |
| *Requirements Collection* | Establish customer's needs |
| *Analysis* | Model and specify the requirements ("what") |
| *Design* | Model and specify a solution ("how") |
| *Implementation* | Construct a solution in software |
| *Testing* | Validate the solution against the requirements |
| *Maintenance* | Repair defects and adapt the solution to new requirements |

### Evolution of Software Engineering Techniques

- The improvements to software design methodologies are very conspicuous.
- In addition to software design techniques, several other techniques evolved:
  - life cycle models
  - specification techniques
  - project management techniques
  - testing techniques
  - debugging techniques
  - quality assurance techniques
  - software measurement techniques
  - CASE (*Computer Aided Software Engineering*) tools, etc.

### Modern Software Development Practices

- **Use of Life Cycle Models:** Software is developed through several well-defined stages (requirements analysis and specification, design, coding, testing, etc.).
- **Shift from error correction to error prevention:**
  - Detection of errors as close to their point of introduction as possible.
  - Focus on detecting as many errors as possible in each phase of development.
  - Coding is considered only a small part of the program development effort.
- **Greater emphasis on requirements and design:**
  - A lot of effort and attention is paid to requirements specification.
  - Distinct design phase using standard design techniques.
- **Reviews and systematic testing:**
  - Periodic reviews are carried out during all stages of the development process.
  - Software testing has become systematic with standard testing techniques available.
- **Metrics, planning, and tooling:**
  - Several metrics are used to help in software project management, quality assurance, etc.
  - Projects are thoroughly planned (estimation, scheduling, monitoring mechanisms).
  - Use of CASE (*Computer Aided Software Engineering*) tools.

### Software Life Cycle

- **Software life cycle** (or **software process**): a series of identifiable stages that a software product undergoes during its lifetime:
  1. Feasibility study
  2. Requirements analysis and specification
  3. Design
  4. Coding
  5. Testing
  6. Maintenance

---

%%LECTURE 2 (27/11/26)%%

## Software Process & Life Cycle Models

### Software Process

- Structured set of activities required to develop a software system:
  - Specification
  - Design
  - Validation
  - Evolution
- Activities vary depending on the organization and the type of system being developed.
- Must be explicitly modeled if it is to be managed.

### Process Model

- **Specification:** Set out the requirements and constraints on the system.
- **Design:** Produce a model of the system.
- **Manufacture:** Build the system.
- **Test:** Check the system meets the required specifications.
- **Install:** Deliver the system to the customer and ensure it is operational.
- **Maintain:** Repair faults in the system as they are discovered.

### Life Cycle Model

- A **software life cycle model** (or **process model**) is a descriptive and diagrammatic model of the software life cycle that:
  - identifies all the activities required for product development,
  - establishes a precedence ordering among the different activities,
  - divides the life cycle into phases.
- Several different activities may be carried out in each life cycle phase (e.g., the design stage might consist of structured analysis followed by structured design).

#### Why Adhere to a Life Cycle Model?

- The development team must identify a suitable life cycle model and adhere to it.
- **Primary advantage:** helps develop software in a systematic and disciplined manner.
- When a program is developed by a single programmer, they have the freedom to decide their exact steps.
- When a software product is developed by a team, there must be a precise understanding among team members as to when to do what; otherwise it leads to chaos and project failure (e.g., one engineer writes code while another writes the test document first, another defines file structures, and another defines I/O first).

#### Phase Entry and Exit Criteria

- A life cycle model defines **entry** and **exit** criteria for every phase.
- A phase is considered complete only when all its exit criteria are satisfied.
  - Example exit criteria for the software requirements specification phase: the Software Requirements Specification (SRS) document is complete, reviewed, and approved by the customer.
- A phase can start only if its phase-entry criteria have been satisfied.

#### Project Monitoring & the 99% Complete Syndrome

- Adhering to a life cycle model makes it easier for software project managers to monitor project progress and accurately tell which stage (e.g., design, code, test) the project is at.
- Without it, tracking progress is very difficult and the project manager has to depend on the *guesses* of team members, which usually leads to the **99% complete syndrome**.

#### Common Life Cycle Models

- Classical waterfall model
- Iterative waterfall model
- Evolutionary model
- Prototyping model
- Spiral model

### Waterfall Process Model

Stages in cascading order (with feedback loops returning from later stages to earlier stages):
1. Requirements definition
2. System and software design
3. Implementation and unit testing
4. Integration and system testing
5. Operation and maintenance

![[Pasted image 20261127095322.png]]

### Evolutionary Process Model

An **outline description** feeds into **concurrent activities** (`Specification` ⇄ `Development` ⇄ `Validation`), iteratively producing an **initial version**, **intermediate versions**, and finally the **final version**.

![[Pasted image 20261127095407.png]]

### Process Model Problems

- **Waterfall:**
  - High risk for new systems because of specification and design problems.
  - Low risk for well-understood developments using familiar technology.
- **Prototyping:**
  - Low risk for new applications because specification and program stay in step.
  - High risk because of lack of process visibility.
- **Transformational:**
  - High risk because of need for advanced technology and staff skills.

### Hybrid Process Models

- Large systems are usually made up of several sub-systems.
- The same process model need not be used for all sub-systems:
  - Prototyping for high-risk specifications.
  - Waterfall model for well-understood developments.

### Spiral Model

#### Advantages
- Focuses attention on reuse options.
- Focuses attention on early error elimination.
- Puts quality objectives up front.
- Integrates development and maintenance.
- Provides a framework for hardware/software development.

#### Problems
- Contractual development often specifies process model and deliverables in advance.
- Requires risk assessment expertise.

### Process Visibility

- Software systems are intangible, so managers need documents to assess progress.
- The Waterfall model is still the most widely used model.

#### Waterfall Model Documents

| Activity | Output documents |
| --- | --- |
| Requirements analysis | Feasibility study, Outline requirements |
| Requirements definition | Requirements document |
| System specification | Functional specification, Acceptance test plan, Draft user manual |
| Architectural design | Architectural specification, System test plan |
| Interface design | Interface specification, Integration test plan |
| Detailed design | Design specification, Unit test plan |
| Coding | Program code |
| Unit testing | Unit test report |
| Module testing | Module test report |
| Integration testing | Integration test report, Final user manual |
| System testing | System test report |
| Acceptance testing | Final system plus documentation |

#### Process Model Visibility

| Process model | Process visibility |
| --- | --- |
| Waterfall model | Good visibility; each activity produces some deliverable |
| Evolutionary development | Poor visibility; uneconomic to produce documents during rapid iteration |
| Formal transformations | Good visibility; documents must be produced from each phase for the process to continue |
| Reuse-oriented development | Moderate visibility; it may be artificial to produce documents describing reuse and reusable components |
| Spiral model | Good visibility; each segment and each ring of the spiral should produce some document |

### Professional Responsibility & Ethical Issues

- Software engineers should not just be concerned with technical considerations; they have wider ethical, social, and professional responsibilities.
- No clear rights and wrongs about many of these issues:
  - Development of military systems
  - Whistle blowing
- **Key Ethical Issues:**
  - Confidentiality
  - Competence
  - Intellectual property rights
  - Computer misuse

### Why Model Life Cycle?

- A written description:
  - forms a common understanding of activities among software developers,
  - helps identify inconsistencies, redundancies, and omissions in the development process,
  - helps in tailoring a process model for specific projects.
- Processes are tailored for special projects; a documented process model helps identify where tailoring is to occur.

### Summary

- Software engineering is a systematic collection of decades of programming experience together with innovations made by researchers.
- A fundamental necessity while developing any large software product is the adoption of a life cycle model.
- Adherence to a software life cycle model helps carry out development activities in a systematic and disciplined manner and makes it easier to manage a software development effort.

---

%%LECTURE 3 (04/12/26)%%

## Software Process Phases & Stages

- *What is Software?*
- *What is a Program? What is Firmware?*

### Generic Phases of Software Process

Software engineering work can be categorized into three generic phases, regardless of type/class, project size, or complexity:

#### A. Definition Phase
- Identify:
  - information to be processed
  - function & performance desired
  - system behavior expected
  - interfaces to be established
  - design constraints

#### B. Development Phase (focuses on *how*)
- How function is to be implemented
- How data are to be structured
- How procedural details are to be implemented
- How interfaces are to be achieved
- How design will be translated into a programming language
- How testing will be performed

#### C. Support Phase (Maintenance)
Focuses on change associated with error correction, adaptations required as the software's environment evolves, and enhancements brought about by changing customer requirements.

Four types of changes encountered during this phase:
1. **Correction** — Corrective maintenance
2. **Adaptation** — Adaptive maintenance
3. **Enhancement** — Perfective maintenance
4. **Prevention** — Preventive maintenance (Software Reengineering): makes changes to computer programs so that they can be more easily corrected, adapted, and enhanced.

- In addition to these support activities, the *users* of software require continuing support (in-house technical assistants, telephone help-desks, online help facilities, and application-specific websites).
- **Legacy Programs:** A growing population of older, often poorly designed and documented software that is business-critical and must be supported over many years is forcing many companies to pursue Software Reengineering strategies as part of Business Process Reengineering.

### Umbrella Activities

These phases are complemented by umbrella activities applied throughout the software process:
- Software project tracking and control
- Formal technical reviews
- Software quality assurance
- Software configuration management
- Document preparation and production
- Reusability management
- Measurement
- Risk management

### Stages of Software Process

1. Brief / Problem Definition
2. Requirement Analysis
3. Algorithm Design / Flowcharting
4. Coding
5. Testing & Debugging
6. Documentation
7. Review / Evaluation
8. Packaging / Marketing

---

## Misc

- [x] Write / Draft algorithm design or flowchart (Stages 1 - 3), to be submitted next week Wednesday (Traffic Control System sync problem)
