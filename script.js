
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


/* =========================================
   RESEARCH PRESENTATION CONTENT
========================================= */

const slides = [

  // SLIDE 1: AUTOINPECTOR
  {
    label: "VISION",
    title: "Vision: Automating Quality Inspection",

    description:
      "From manual inspection to intelligent, robotic quality assurance. AutoInspector integrates:",

    points: [
      "AI-powered object detection",
      "Robotic handling and localization",
      "Automated 3D surface scanning",
      "Human-supervised quality decisions"
    ],

    highlight:
      "The goal is to make inspection a connected, scalable part of smart manufacturing."
  },

  // SLIDE 2: BACKGROUND
  {
    label: "THE CHALLENGE",
    title: "The Manufacturing Challenge",

    description:
      "Inspection remains a bottleneck in automated production.",
    points: [
      "Manual inspection limits throughput and scalability.",
      "Disconnected systems create operational inefficiencies.",
      "Part variation and lighting affect inspection reliability.",
      "Measurement and reporting often require human intervention."
    ],
    highlight:
      "Our approach was to: Integrate perception, robotics, metrology, and reporting into one workflow."
  },

  // SLIDE 3: BACKGROUND
  {
    label: "ARCHITECTURE",
    title: "The Technology Architecture",

    description:
      "Four integrated layers. One autonomous inspection pipeline.",
    points: [
    "PERCEPTION: RGB-D cameras, infrared sensing, voice input",
    "COMPUTATION: YOLO11, localization, PCA, trajectory planning",
    "ACTION: Robotic handling, alignment, 3D scanning",
    "INTERACTION: Dashboard, measurement review, quality decisions",
    ],
    highlight:
      "Tech Stack: Raspberry Pi 5 + Hailo-8 AI accelerator, " +
      "DOBOT Magician Lite + UR5e," +
      "Intel RealSense D435," +
      "Gocator 3210 3D scanner."
  },

  // SLIDE 4: RESEARCH QUESTION
  {
    label: "WORKFLOW",
    title: "How It Works",

    description:
      "An end-to-end automated inspection workflow.",
    points: [
      "Identify: AI detects the target component.",
      "Transfer: DOBOT picks and places it on the conveyor.",
      "Localize: UR5e identifies the part position and orientation.",
      "Inspect: Gocator captures 3D surface and dimensional data.",
      "Validate: Operator reviews the scan.",
      "Disposition: System generates a report and routes rejected parts."
    ],
    highlight:
      "Closed-loop control: Rescan | Realign | Accept"
  },

  // SLIDE 5: METHODOLOGY
  {
    label: "RESULTS",
    title: "Performance and Results",

    description:
      "Demonstrated performance across nine industrial part categories",

    points: [
      "TRAINING DATASET: 9,800",
      "DETECTION PRECISION: >93%",
      "DETECTION RECALL: >95%",
      "mAP@50: ~97%",
      "AVERAGE DETECTION SUCCESS: 95.5%",
      "INITIAL SCAN SUCCESS: 84.4%",
      "MAXIMUM INFERENCE SPEED: 41 FPS",
      "TYPICAL CAD COMPARISON DEVIATION: +/-0.2mm"

    ],

    highlight:
      "Key takeaway: Reliable object detection and promising dimensional inspection performance on edge hardware."
  },

  // SLIDE 6: RESULTS
  {
    label: "HUMAN OVERSIGHT",
    title: "Human-In-The-Loop Quality Assurance",

    description:
      "Automation with accountability. The operator supervises inspection through three actions:",
    points: [
        "REALIGN: Correct positioning",
        "RESCAN: Recover incomplete measurements",
        "ACCEPT: Validate the inspection result",
        "The system generates reports containing: 3D Scan Visualization, Extracted Dimensions, Tolerance-Based Pass/Fail results"
    ],

    highlight:
      "Outcome: Reduced manual intervention while maintaining human oversight."
  },

  // SLIDE 7: DISCUSSION
  {
    label: "ROADMAP",
    title: "Limitations and Roadmap",

    description:
      "From research prototype to production-ready capability. These are some Current Limitations:",
    points: [
    "Reflective surfaces and variable lighting affect scan reliablity.",
    "Detection is limited to trained object categories.",
    "Metrology requires further validation against calibrated reference equipment.",
    "Current evaluation is based on controlled laboratory experiments."
    ],
    highlight:
    "For a manufacturing leadership audience, I think it is important to be transparent about what is demonstrated and what remains to be proven. The system can identify components reliably, but the lower initial scan success rate tells us that measurement acquisition is the next area to improve. Lighting, surface properties, and geometry all matter. The work establishes a credible proof of concept, but production readiness requires more extensive validation."
    
  },
  // SLIDE 8: IMPROVEMENTS

  {
    label: "IMPROVEMENTS",
    title: "Next Development Priorities",
    description:
    "Four development priorities",

    points: [
      "Improve perception and scanning robustness.",
      "Validate measurement accuracy and repeatability.",
      "Enable coordinated multi-robot inspection.",
      "Integrate inspection data with MES/QMS platforms."
    ],
    highlight:
    "The roadmap is about moving from a successful laboratory demonstration to a manufacturing capability. First, we improve robustness. Second, we establish metrology credibility. Third, we scale the automation architecture. Finally, we integrate the inspection data into the manufacturing information ecosystem. For a VP of Smart Manufacturing, the MES and QMS connection is particularly important because it turns inspection from an isolated cell activity into actionable operational data."
    

  },

//   SLIDE 9: CONCLUSION
  {
    label: "STRATEGIC VALUE",
    title: "Strategic Value In Factories and Closing",

    description:
      "AutoInspector demonstrates the integration of:",

    points: [
      "AI: Real-time visual intelligence.",
      "ROBOTICS: Automated material handling and positioning.",
      "METROLOGY: 3D dimensional inspection.",
      "DIGITALIZATION: Structured inspection results and reporting."
    ],

    highlight:
      "The opportunity: Extend this framework toward scalable, connected, and data-driven manufacturing quality systems."
  }

];


/* =========================================
   SLIDESHOW ELEMENTS
========================================= */

const presentation = document.getElementById("presentation");
const slideContent = document.getElementById("slideContent");
const slideCounter = document.getElementById("slideCounter");
const progressBar = document.getElementById("progressBar");
const slideDots = document.getElementById("slideDots");

const openButton = document.getElementById("openSlides");
const closeButton = document.getElementById("closeSlides");
const previousButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let previousFocus = null;


/* =========================================
   RENDER SLIDES
========================================= */

function renderSlide() {

  const slide = slides[currentSlide];

  // Generate slide content
  slideContent.innerHTML = `

    <div class="slide-number">
      ${slide.label}
    </div>

    <h2>${slide.title}</h2>

    <p>${slide.description}</p>

    ${slide.points && slide.points.length > 0 ? `

      <ul class="slide-points">

        ${slide.points.map(point => `
          <li>${point}</li>
        `).join("")}

      </ul>

    ` : ""}

    <div class="slide-highlight">
      ${slide.highlight}
    </div>

  `;


  /* UPDATE SLIDE COUNTER */

  slideCounter.textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;


  /* UPDATE PROGRESS BAR */

  progressBar.style.width =
    `${((currentSlide + 1) / slides.length) * 100}%`;


  /* UPDATE NAVIGATION BUTTONS */

  previousButton.disabled = currentSlide === 0;

  previousButton.style.opacity =
    currentSlide === 0 ? ".45" : "1";

  nextButton.textContent =
    currentSlide === slides.length - 1
      ? "Finish ✓"
      : "Next →";


  /* UPDATE SLIDE INDICATORS */

  slideDots.querySelectorAll("button").forEach((dot, index) => {

    dot.classList.toggle("active", index === currentSlide);

    dot.setAttribute(
      "aria-label",
      `Go to slide ${index + 1}`
    );

    dot.setAttribute(
      "aria-current",
      index === currentSlide ? "step" : "false"
    );

  });


  /* RESTART SLIDE ANIMATION */

  slideContent.style.animation = "none";

  void slideContent.offsetWidth;

  slideContent.style.animation = "slideIn .35s ease";

}


/* =========================================
   NEXT SLIDE
========================================= */

function nextSlide() {

  if (currentSlide < slides.length - 1) {

    currentSlide++;

    renderSlide();

  } else {

    closePresentation();

  }

}


/* =========================================
   PREVIOUS SLIDE
========================================= */

function previousSlide() {

  if (currentSlide > 0) {

    currentSlide--;

    renderSlide();

  }

}


/* =========================================
   OPEN PRESENTATION
========================================= */

function openPresentation() {

  previousFocus = document.activeElement;

  currentSlide = 0;

  presentation.classList.add("active");

  presentation.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  renderSlide();

  closeButton.focus();

}


/* =========================================
   CLOSE PRESENTATION
========================================= */

function closePresentation() {

  presentation.classList.remove("active");

  presentation.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (previousFocus) {

    previousFocus.focus();

  }

}


/* =========================================
   CREATE SLIDE INDICATORS
========================================= */

// Clear existing indicators before creating new ones.

slideDots.innerHTML = "";

slides.forEach((slide, index) => {

  const dot = document.createElement("button");

  dot.type = "button";

  dot.addEventListener("click", () => {

    currentSlide = index;

    renderSlide();

  });

  slideDots.appendChild(dot);

});


/* =========================================
   EVENT LISTENERS
========================================= */

// Open and close presentation

openButton.addEventListener("click", openPresentation);

closeButton.addEventListener("click", closePresentation);


// Previous and next buttons

nextButton.addEventListener("click", nextSlide);

previousButton.addEventListener("click", previousSlide);


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", event => {

  if (!presentation.classList.contains("active")) return;

  if (event.key === "ArrowRight") {

    nextSlide();

  }

  if (event.key === "ArrowLeft") {

    previousSlide();

  }

  if (event.key === "Escape") {

    closePresentation();

  }

});


/* =========================================
   CLOSE WHEN CLICKING OUTSIDE SLIDE
========================================= */

presentation.addEventListener("click", event => {

  if (event.target === presentation) {

    closePresentation();

  }

});
