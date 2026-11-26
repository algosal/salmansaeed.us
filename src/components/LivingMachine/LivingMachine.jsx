import React, { useState } from "react";
import "./LivingMachine.css";

import bannerImage from "../../assets/living-machine-banner.png";
import portraitImage from "../../assets/salman.jpg";

const researchAreas = [
  {
    number: "01",
    symbol: "◉",
    title: "Biological Exterior",
    subtitle: "Living tissue on engineered structures",
    description:
      "Investigate the integration of laboratory-grown human skin with mechanical structures, including tissue attachment, artificial circulation, nutrient delivery, temperature regulation, and biological maintenance.",
    tags: ["Tissue Engineering", "Microfluidics", "Biomaterials"],
  },
  {
    number: "02",
    symbol: "◎",
    title: "Bio-Hybrid Organisms",
    subtitle: "Biological systems integrated with machines",
    description:
      "Explore the integration of engineered muscle, biological sensory systems, neural interfaces, mechanical actuators, and computational control into functional hybrid platforms.",
    tags: ["Synthetic Biology", "Robotics", "Neuroscience"],
  },
  {
    number: "03",
    symbol: "◈",
    title: "Organ Manufacturing",
    subtitle: "Replacement organs grown from a patient's own cells",
    description:
      "Investigate how a patient's own cells can be reprogrammed and grown into replacement organs in controlled incubators, staged from tissues and patches to simple organs and, in the long term, solid organs. An android companion keeps patients informed and supported. Organs only, bioreactors only. A long-term goal, not an existing capability.",
    tags: ["Regenerative Medicine", "Bioreactors", "Transplant Science"],
  },
];

const researchDivisions = [
  {
    id: "bio-foundations",
    title: "Biological Foundations & Regenerative Systems",
    description:
      "The cellular, tissue, and vascular foundations required to maintain living components.",
    departments: [
      {
        id: "stem-cell",
        number: "01",
        name: "Stem Cell Biology & Genetics",
        researchers: 120,
        purpose:
          "Understand, maintain, and direct the cellular systems used in engineered biological components.",
        branches: [
          "Stem cell biology and cell-line characterization",
          "Cellular reprogramming and differentiation",
          "Developmental biology and lineage control",
          "Genome stability and genetic characterization",
          "Cell culture systems and scale-up",
          "Cell identity, quality control, and characterization",
        ],
      },
      {
        id: "tissue-engineering",
        number: "02",
        name: "Tissue Engineering & Regenerative Medicine",
        researchers: 120,
        purpose:
          "Develop living tissue constructs and methods for their attachment, maintenance, and regeneration.",
        branches: [
          "Skin and epithelial tissue engineering",
          "Tissue scaffolds and extracellular matrices",
          "Wound healing and tissue repair",
          "Bioprinting and tissue fabrication",
          "Tissue mechanics and structural integration",
          "Regenerative medicine and translational models",
        ],
      },
      {
        id: "vascular",
        number: "03",
        name: "Vascular Biology & Microfluidics",
        researchers: 90,
        purpose:
          "Investigate nutrient, oxygen, and fluid transport in living tissue systems.",
        branches: [
          "Vascular biology and endothelial systems",
          "Microvascular networks and perfusion",
          "Microfluidic device engineering",
          "Oxygen and nutrient transport",
          "Fluid control and circulation monitoring",
        ],
      },
    ],
  },
  {
    id: "bio-hybrid",
    title: "Bio-Hybrid Systems & Biological Interfaces",
    description:
      "The integration of biological functions with engineered materials, structures, and interfaces.",
    departments: [
      {
        id: "synthetic-biology",
        number: "04",
        name: "Synthetic Biology",
        researchers: 100,
        purpose:
          "Study and engineer biological functions for controlled, testable research platforms.",
        branches: [
          "Genetic circuit design and biological control",
          "Cellular signaling and pathway engineering",
          "Engineered biological functions",
          "Biosensors and cellular response systems",
          "Biological containment and design safeguards",
        ],
      },
      {
        id: "neuroscience",
        number: "07",
        name: "Neuroscience & Sensory Systems",
        researchers: 75,
        purpose:
          "Investigate biological signaling, sensory functions, and interfaces between living systems and devices.",
        branches: [
          "Neural signaling and electrophysiology",
          "Sensory biology and signal transduction",
          "Neural interfaces and bioelectronic systems",
          "Touch, pressure, and temperature perception",
          "Neural signal processing and interpretation",
        ],
      },
      {
        id: "materials",
        number: "08",
        name: "Materials Science & Nanotechnology",
        researchers: 75,
        purpose:
          "Create and evaluate materials that can coexist with living tissue and engineered systems.",
        branches: [
          "Biocompatible and bioactive materials",
          "Flexible and stretchable materials",
          "Hydrogels and soft biomaterials",
          "Surface engineering and tissue attachment",
          "Nanomaterials and material characterization",
        ],
      },
    ],
  },
  {
    id: "organ-manufacturing",
    title: "Organ Manufacturing & Transplant Science",
    description:
      "Growing replacement organs from a patient's own cells in controlled incubators, staged from tissues to solid organs.",
    departments: [
      {
        id: "organ-manufacturing-dept",
        number: "11",
        name: "Organ Manufacturing & Transplant Science",
        researchers: 100,
        purpose:
          "Develop methods to grow replacement organs from a patient's own cells, with the incubator systems and clinical pathways that support them. Organs only, no brain, bioreactors only.",
        branches: [
          "Patient-specific cell reprogramming and genome screening",
          "Organ scaffolds, organoids, and whole-organ bioprinting",
          "Whole-organ vascularization and perfusion",
          "Organ bioreactors and maturation systems",
          "Transplant science, rejection, and long-term follow-up",
          "Staged development: tissues and patches, simple organs, solid organs",
        ],
      },
    ],
  },
  {
    id: "engineering-intelligence",
    title: "Mechanical Engineering & Computational Intelligence",
    description:
      "The structural, robotic, and computational systems that support and coordinate biological components.",
    departments: [
      {
        id: "mechanical",
        number: "05",
        name: "Mechanical & Biomedical Engineering",
        researchers: 90,
        purpose:
          "Design the mechanical platforms, structures, joints, and actuators that support living components.",
        branches: [
          "Biomechanical and structural design",
          "Mechanical joints and movement systems",
          "Actuators and motion mechanisms",
          "Biomedical device engineering",
          "Mechanical testing and reliability",
        ],
      },
      {
        id: "robotics-ai",
        number: "06",
        name: "Robotics & Artificial Intelligence",
        researchers: 130,
        purpose:
          "Develop robotic platforms and intelligent systems for monitoring, control, and adaptation.",
        branches: [
          "Robotic systems and mechatronics",
          "AI-based monitoring and control",
          "Adaptive and feedback control systems",
          "Sensor integration and data acquisition",
          "Machine learning and intelligent automation",
          "Human-machine and biological-machine interfaces",
          "Companion robotics for patient support and communication",
        ],
      },
      {
        id: "computational",
        number: "09",
        name: "Computational Biology",
        researchers: 50,
        purpose:
          "Model biological behavior and connect experimental results with computational analysis.",
        branches: [
          "Computational modeling of biological systems",
          "Bioinformatics and biological data analysis",
          "Systems biology and simulation",
          "Quantitative analysis and research software",
        ],
      },
    ],
  },
  {
    id: "responsible-research",
    title: "Biosafety, Ethics & Translation",
    description:
      "The governance and validation functions that support responsible research and future translation.",
    departments: [
      {
        id: "biosafety",
        number: "10",
        name: "Biosafety, Ethics & Translational Research",
        researchers: 50,
        purpose:
          "Establish responsible research practices, safety review, and pathways for validated translation.",
        branches: [
          "Biosafety systems and risk assessment",
          "Research ethics and institutional oversight",
          "Experimental standards and documentation",
          "Regulatory science and translational planning",
          "Technology assessment and responsible innovation",
        ],
      },
    ],
  },
];

const sharedPlatforms = [
  {
    title: "Stem Cell & Cell Culture Core",
    description:
      "Shared cell banking, culture infrastructure, characterization, and quality systems.",
  },
  {
    title: "Tissue Manufacturing & Bioprinting Core",
    description:
      "Shared tissue fabrication, scaffold development, and controlled production environments.",
  },
  {
    title: "Microfluidics & Vascular Systems Core",
    description:
      "Perfusion platforms, fluid handling, nutrient delivery, and circulation testing.",
  },
  {
    title: "Organ Incubation Core",
    description:
      "Shared organ bioreactors, incubation facilities, monitoring, and patient-specific production workflows.",
  },
  {
    title: "Robotics & Mechanical Workshop",
    description:
      "Mechanical prototyping, actuators, robotic platforms, and precision fabrication.",
  },
  {
    title: "AI & Computational Research Core",
    description:
      "Computing, simulation, data infrastructure, and intelligent control research.",
  },
  {
    title: "Testing, Validation & Biosafety Core",
    description:
      "Shared measurement, performance validation, safety review, and research quality systems.",
  },
];

const staffingStages = [
  {
    stage: "01",
    name: "Founding Laboratory",
    size: "10–20 PhDs",
    focus:
      "Establish the initial laboratory and demonstrate feasibility of living skin on a mechanically supported structure.",
  },
  {
    stage: "02",
    name: "Research Institute",
    size: "50–100 PhDs",
    focus: "Develop working prototypes across the research architectures.",
  },
  {
    stage: "03",
    name: "Advanced Research Campus",
    size: "250–500 PhDs",
    focus:
      "Integrate multiple biological systems, artificial muscles, sensory feedback, and intelligent control, and extend into staged organ-manufacturing research.",
  },
  {
    stage: "04",
    name: "Industrial Research Organization",
    size: "1,000+ PhDs",
    focus:
      "Operate specialized laboratories, shared platforms, manufacturing, licensing, and research partnerships.",
  },
];

const roadmap = [
  {
    phase: "PHASE I",
    period: "FOUNDATION",
    title: "Establish the Scientific Foundation",
    description:
      "Create the founding laboratory, recruit an interdisciplinary team, establish biological research infrastructure, and develop the first tissue-compatible mechanical platform.",
    milestone: "Initial research platform and living-skin feasibility studies",
  },
  {
    phase: "PHASE II",
    period: "PROTOTYPE",
    title: "The First Living Machine",
    description:
      "Develop a mechanical finger or hand with engineered living skin, monitored tissue viability, controlled environmental conditions, and mechanical movement.",
    milestone:
      "Demonstrate viable living tissue on a moving mechanical structure",
  },
  {
    phase: "PHASE III",
    period: "INTEGRATION",
    title: "Biological and Mechanical Integration",
    description:
      "Expand research into engineered muscle, artificial circulation, sensory feedback, biological interfaces, and intelligent control systems.",
    milestone: "Integrated bio-hybrid experimental platforms",
  },
  {
    phase: "PHASE IV",
    period: "ORGANS",
    title: "Grow Organs from a Patient's Own Cells",
    description:
      "Begin with tissues and patches, then simple organs, and only then solid organs such as the kidney, liver, and heart, using controlled incubators and an android companion that supports patients. Organs only, with no brain, grown in bioreactors only.",
    milestone:
      "Staged organ-manufacturing platform — a long-term goal, not a current capability",
  },
  {
    phase: "PHASE V",
    period: "INSTITUTION",
    title: "Build a Global Research Organization",
    description:
      "Expand laboratories, establish international research partnerships, develop intellectual property, and progressively scale the scientific organization.",
    milestone: "Long-term target: 1,000 PhD-level researchers",
  },
];

function LivingMachine() {
  const [expandedDepartments, setExpandedDepartments] = useState(["stem-cell"]);
  const totalResearchers = researchDivisions.reduce(
    (divisionTotal, division) =>
      divisionTotal +
      division.departments.reduce(
        (departmentTotal, department) =>
          departmentTotal + department.researchers,
        0,
      ),
    0,
  );

  const totalDepartments = researchDivisions.reduce(
    (count, division) => count + division.departments.length,
    0,
  );

  const toggleDepartment = (id) => {
    setExpandedDepartments((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="lm-page">
      {/* HERO */}
      <section className="lm-hero">
        {/* <div className="lm-hero-image" /> */}
        <div
          className="lm-hero-image"
          style={{
            backgroundImage: `linear-gradient(
      90deg,
      rgba(7, 13, 11, 0.98) 0%,
      rgba(7, 13, 11, 0.87) 42%,
      rgba(7, 13, 11, 0.22) 100%
    ), url("${bannerImage}")`,
          }}
        />
        <div className="lm-hero-content">
          <span className="lm-eyebrow">
            A NEW FRONTIER IN SCIENCE & ENGINEERING
          </span>

          <h1>
            LIVING
            <br />
            <span>MACHINE</span>
          </h1>

          <div className="lm-hero-line" />

          <h2>
            Where Biology
            <br />
            Meets Engineering.
          </h2>

          <p>
            Exploring the convergence of living biological systems, mechanical
            engineering, and artificial intelligence.
          </p>

          <div className="lm-hero-actions">
            <button onClick={() => scrollTo("lm-vision")}>
              Explore the Vision <span>→</span>
            </button>
            <button
              className="lm-secondary-button"
              onClick={() => scrollTo("lm-classification")}
            >
              Scientific Classification
            </button>
          </div>

          <div className="lm-hero-footnote">
            INDEPENDENT RESEARCH VISION · LONG-TERM SCIENTIFIC AMBITION
          </div>
        </div>

        <div className="lm-hero-index">RESEARCH INITIATIVE / 001</div>
      </section>

      {/* VISION */}
      <section className="lm-section lm-vision" id="lm-vision">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">01 / THE VISION</span>
          <h2>
            What if machines
            <br />
            could support <em>life?</em>
          </h2>
        </div>

        <div className="lm-vision-content">
          <p className="lm-lead">
            Biology has spent billions of years developing systems capable of
            growth, adaptation, sensation, and self-repair.
          </p>

          <p>
            Engineering has developed extraordinary capabilities in computation,
            structural design, precision manufacturing, and intelligent
            automation.
          </p>

          <p>
            Living Machine explores what becomes possible when these disciplines
            are brought together.
          </p>

          <p>
            The purpose is human: to help people live better lives, with
            humans and machines working together and AI as a helper under human
            oversight.
          </p>

          <div className="lm-statement">
            <span>THE CENTRAL RESEARCH QUESTION</span>
            Can living biological systems and engineered machines be integrated
            into safe, stable, and functional platforms?
          </div>
        </div>
      </section>

      {/* RESEARCH ARCHITECTURES */}
      <section className="lm-section lm-research" id="lm-research">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">02 / RESEARCH ARCHITECTURE</span>
          <h2>
            Three paths.
            <br />
            <em>One mission.</em>
          </h2>
          <p>
            Three complementary research programs addressing the biological and
            engineering challenges of living machines, and the human need they
            serve.
          </p>
        </div>

        <div className="lm-research-grid">
          {researchAreas.map((area) => (
            <article className="lm-research-card" key={area.number}>
              <span className="lm-card-number">{area.number}</span>

              <div className="lm-card-symbol">
                {area.symbol}
              </div>

              <span className="lm-card-subtitle">{area.subtitle}</span>

              <h3>{area.title}</h3>

              <p>{area.description}</p>

              <div className="lm-tags">
                {area.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FIRST PROTOTYPE */}
      <section className="lm-section lm-prototype">
        {/* <div className="lm-prototype-image" /> */}
        <div
          className="lm-prototype-image"
          style={{
            backgroundImage: `url("${portraitImage}")`,
          }}
        />
        <div className="lm-prototype-content">
          <span className="lm-eyebrow">03 / THE FIRST EXPERIMENT</span>

          <h2>
            Start with
            <br />a living hand.
          </h2>

          <p>
            Rather than beginning with an entire humanoid, the initial proposed
            demonstrator is a mechanical finger or hand with engineered living
            skin.
          </p>

          <ul>
            <li>Mechanical structural framework</li>
            <li>Engineered living skin</li>
            <li>Artificial nutrient and oxygen delivery</li>
            <li>Controlled temperature and hydration</li>
            <li>Mechanical movement and tissue monitoring</li>
            <li>Sensor-based biological viability measurements</li>
          </ul>

          <div className="lm-prototype-note">
            Initial research objective — not an existing prototype or
            demonstrated commercial product.
          </div>
        </div>
      </section>

      {/* SCIENTIFIC CLASSIFICATION */}
      <section className="lm-section lm-classification" id="lm-classification">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">04 / SCIENTIFIC CLASSIFICATION</span>
          <h2>
            One research system.
            <br />
            <em>Many specialized branches.</em>
          </h2>
          <p>
            The scientific organization is arranged as a hierarchy: research
            divisions contain departments, and each department contains
            specialized research branches and programs.
          </p>
        </div>

        <div className="lm-classification-intro">
          <div>
            <strong>{researchDivisions.length}</strong>
            <span>RESEARCH DIVISIONS</span>
          </div>
          <div>
            <strong>{totalDepartments}</strong>
            <span>SCIENTIFIC DEPARTMENTS</span>
          </div>
          <div>
            <strong>{totalResearchers.toLocaleString()}</strong>
            <span>PLANNED PHD-LEVEL RESEARCHERS</span>
          </div>
        </div>

        <div className="lm-classification-tree">
          {researchDivisions.map((division, divisionIndex) => (
            <section className="lm-division" key={division.id}>
              <div className="lm-division-heading">
                <span className="lm-division-index">
                  DIVISION {String(divisionIndex + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{division.title}</h3>
                  <p>{division.description}</p>
                </div>
                <span className="lm-division-count">
                  {division.departments.reduce(
                    (sum, item) => sum + item.researchers,
                    0,
                  )}{" "}
                  PhDs
                </span>
              </div>

              <div className="lm-department-list">
                {division.departments.map((department) => {
                  const isExpanded = expandedDepartments.includes(
                    department.id,
                  );
                  return (
                    <article
                      className={`lm-department ${isExpanded ? "is-expanded" : ""}`}
                      key={department.id}
                    >
                      <button
                        className="lm-department-toggle"
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`branches-${department.id}`}
                        onClick={() => toggleDepartment(department.id)}
                      >
                        <span className="lm-department-number">
                          {department.number}
                        </span>
                        <span className="lm-department-main">
                          <strong>{department.name}</strong>
                          <small>
                            {department.branches.length} research branches
                          </small>
                        </span>
                        <span className="lm-department-staff">
                          {department.researchers} PhDs
                        </span>
                        <span className="lm-expand-icon" aria-hidden="true">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>

                      {isExpanded && (
                        <div
                          className="lm-department-details"
                          id={`branches-${department.id}`}
                        >
                          <p>{department.purpose}</p>
                          <div className="lm-branch-grid">
                            {department.branches.map((branch, branchIndex) => (
                              <div className="lm-branch" key={branch}>
                                <span>
                                  {department.number}.
                                  {String(branchIndex + 1).padStart(2, "0")}
                                </span>
                                {branch}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
        <p className="lm-classification-note">
          The branch names define the proposed research taxonomy. They are
          specializations, not separate departments or additional headcount.
        </p>
      </section>

      {/* RESEARCHER ALLOCATION */}
      <section className="lm-section lm-workforce" id="lm-workforce">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">05 / RESEARCHER ALLOCATION</span>
          <h2>
            The proposed
            <br />
            <em>1,000-researcher structure.</em>
          </h2>
          <p>
            The long-term PhD-level workforce target is distributed across the{" "}
            {totalDepartments} scientific departments below, including the new
            Organ Manufacturing department.
          </p>
        </div>

        <div className="lm-workforce-total">
          <div>
            <strong>{totalResearchers.toLocaleString()}</strong>
            <span>TOTAL PHD-LEVEL RESEARCHER TARGET</span>
          </div>
          <p>
            Illustrative institutional planning allocation — not current staff,
            funded positions, or a hiring commitment.
          </p>
        </div>

        <div className="lm-allocation-list">
          {researchDivisions
            .flatMap((division) => division.departments)
            .map((department) => (
              <div className="lm-allocation-row" key={department.id}>
                <div className="lm-allocation-name">
                  <span>{department.number}</span>
                  <strong>{department.name}</strong>
                </div>
                <div className="lm-allocation-track">
                  <span
                    style={{
                      width: `${(department.researchers / 150) * 100}%`,
                    }}
                  />
                </div>
                <strong className="lm-allocation-value">
                  {department.researchers}
                </strong>
              </div>
            ))}
        </div>
      </section>

      {/* INSTITUTIONAL ORGANIZATION */}
      <section className="lm-section lm-organization" id="lm-organization">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">06 / INSTITUTIONAL ORGANIZATION</span>
          <h2>
            A coordinated
            <br />
            <em>research institution.</em>
          </h2>
          <p>
            Scientific departments conduct specialized research. Shared
            technology platforms provide common infrastructure, while central
            leadership coordinates strategy, safety, and institutional
            operations.
          </p>
        </div>

        <div className="lm-central-office">
          <span>INSTITUTION-WIDE LEADERSHIP</span>
          <h3>Central Research & Development</h3>
          <p>
            Scientific leadership · AI as a helper, with people in charge ·
            Research operations · Biosafety governance · Infrastructure and
            partnerships
          </p>
        </div>

        <div className="lm-organization-branches">
          <article>
            <span>DIVISION A</span>
            <h3>Biological Exterior</h3>
            <p>
              Living skin, tissue attachment, vascularization, scaffolds,
              artificial circulation, and biological maintenance on engineered
              structures.
            </p>
          </article>
          <article>
            <span>DIVISION B</span>
            <h3>Bio-Hybrid Systems</h3>
            <p>
              Living muscle, biological sensory systems, neural interfaces,
              mechanical integration, and computational control.
            </p>
          </article>
          <article>
            <span>DIVISION C</span>
            <h3>Organ Manufacturing</h3>
            <p>
              Replacement organs grown from a patient's own cells in controlled
              incubators, with an android companion for patient support. Organs
              only, bioreactors only, staged from tissues to solid organs.
            </p>
          </article>
        </div>

        <div className="lm-platform-heading">
          <span className="lm-eyebrow">SHARED TECHNOLOGY PLATFORM</span>
          <h3>Infrastructure serving every division</h3>
        </div>
        <div className="lm-platform-grid">
          {sharedPlatforms.map((platform, index) => (
            <article key={platform.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h4>{platform.title}</h4>
              <p>{platform.description}</p>
            </article>
          ))}
        </div>

        <div className="lm-stages">
          <div className="lm-platform-heading">
            <span className="lm-eyebrow">PROPOSED GROWTH SEQUENCE</span>
            <h3>Build in stages</h3>
          </div>
          <div className="lm-stage-grid">
            {staffingStages.map((stage) => (
              <article key={stage.stage}>
                <span>{stage.stage}</span>
                <h4>{stage.name}</h4>
                <strong>{stage.size}</strong>
                <p>{stage.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="lm-section lm-roadmap" id="lm-roadmap">
        <div className="lm-section-heading">
          <span className="lm-eyebrow">07 / THE DEVELOPMENT ROADMAP</span>
          <h2>
            From research
            <br />
            to <em>institution.</em>
          </h2>
          <p>
            A proposed phased development strategy. Each phase depends on
            scientific validation, funding, and operational readiness.
          </p>
        </div>

        <div className="lm-timeline">
          {roadmap.map((step) => (
            <article className="lm-timeline-item" key={step.phase}>
              <div className="lm-timeline-marker" />
              <div className="lm-timeline-phase">
                <span>{step.phase}</span>
                <small>{step.period}</small>
              </div>
              <div className="lm-timeline-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="lm-milestone">
                  <span>RESEARCH MILESTONE</span>
                  {step.milestone}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INSTITUTE */}
      <section className="lm-section lm-institute">
        <span className="lm-eyebrow">08 / THE INSTITUTIONAL AMBITION</span>

        <h2>
          A thousand minds.
          <br />
          <em>One scientific frontier.</em>
        </h2>

        <p>
          The long-term vision is to establish a multidisciplinary research
          organization bringing together 1,000 PhD-level researchers, supported
          by engineers, technicians, scientific operations, and specialized
          manufacturing teams.
        </p>

        <div className="lm-institute-stat">
          <strong>1,000+</strong>
          <span>LONG-TERM RESEARCHER TARGET</span>
        </div>

        <p className="lm-institute-disclaimer">
          This represents an institutional ambition, not current employment,
          secured funding, or an announced hiring commitment.
        </p>
      </section>

      {/* INVESTMENT */}
      <section className="lm-section lm-investment" id="lm-investment">
        <span className="lm-eyebrow">09 / INVESTMENT & COLLABORATION</span>

        <h2>
          Help build
          <br />
          <em>the next frontier.</em>
        </h2>

        <p>
          Living Machine is a proposed research initiative seeking to develop a
          foundation for the responsible integration of biological systems and
          engineered machines.
        </p>

        <div className="lm-investment-grid">
          <div>
            <span>01</span>
            <h3>Research Capital</h3>
            <p>
              Establish laboratories, biological infrastructure,
              instrumentation, and experimental capabilities.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Scientific Partnerships</h3>
            <p>
              Collaborate with universities, research institutions,
              biotechnology organizations, and engineering groups.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Technology Development</h3>
            <p>
              Develop validated intellectual property, research platforms, and
              future commercialization opportunities.
            </p>
          </div>
        </div>

        <div className="lm-final-statement">
          <span>THE LIVING MACHINE INITIATIVE</span>
          <h2>
            Engineering
            <br />
            a new relationship
            <br />
            between life and machines.
          </h2>
          <button onClick={() => scrollTo("lm-vision")}>
            Return to the Vision ↑
          </button>
        </div>
      </section>

      <footer className="lm-footer">
        <div>LIVING MACHINE</div>
        <span>RESEARCH VISION · BIOLOGY · ENGINEERING · INTELLIGENCE</span>
        <span>© {new Date().getFullYear()} LIVING MACHINE INITIATIVE</span>
      </footer>
    </main>
  );
}

export default LivingMachine;
