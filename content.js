/* =====================================================================
   HOMI ENERGY WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to change products, photos,
   applications or contact details. You never need to touch index.html.

   Rules (only three):
   1. Keep text inside quotes: "like this". If your text needs a double
      quote inside it, write \" instead.
   2. Every item in a list ends with a comma.
   3. Photos go in the folder assets/img/. Then write the file name,
      for example: img: "assets/img/my-new-board.jpg",

   After saving, the website updates by itself in about a minute.
   ===================================================================== */

window.SITE = {

  /* ---------- Contact details (shown in the Contact section) ---------- */
  contact: {
    address: "1713/4100, Jagannathpur Junction, NH-16 Bypass Road, Brahmapur 760010, Odisha, India",
    phones: ["+91 70778 37644", "+91 91652 99303"],
    email: "homienergyloop@gmail.com",
    hours: "Monday to Friday, 9:00 am to 5:00 pm",
    gstin: "21AAOFH6235L1Z7",
  },

  /* ---------- Big photo slideshow at the top ---------- */
  heroSlides: [
    { img: "assets/img/controller-test-bench.jpg", caption: "Controller board on our test bench" },
    { img: "assets/img/wind-generation.jpg",       caption: "Renewable generation at scale" },
    { img: "assets/img/power-stage-magnetics.jpg", caption: "Power stage with magnetics, designed in our lab" },
    { img: "assets/img/solar.jpg",                 caption: "Solar energy" },
    { img: "assets/img/data-centre.jpg",           caption: "Power for data centres" },
  ],

  /* ---------- Moving green strip under the slideshow ---------- */
  ticker: [
    "Dual Active Bridge Converters",
    "Battery Management Systems",
    "Power Factor Correction",
    "Active Front-End Converters",
    "Motor Control Solutions",
    "Electrical Machines and Generators",
    "Custom Controller Boards",
  ],

  /* ---------- PRODUCTS ("What we build" cards + Technology menu) ----------
     To add a product: copy one whole { ... }, block, paste it below the
     last one, and change the text.

     title   : product name
     short   : one line shown on the card
     details : paragraph shown when someone clicks the card
     uses    : list for "Where it's used"
     offers  : list for "What we offer"
     img     : photo of the product (best), OR
     icon    : a drawing if there is no photo yet. Choose one of:
               "battery", "wave", "rectifier", "machine", "board"
     isNew   : true shows an orange "New" badge, false hides it
  -------------------------------------------------------------------------- */
  products: [
    {
      title: "Dual Active Bridge Converters",
      short: "Isolated, bidirectional DC-DC conversion.",
      details: "Two active bridges on either side of a high-frequency transformer let power flow in both directions, with galvanic isolation and soft switching.",
      uses: ["EV charging and vehicle-to-grid", "Battery energy storage", "DC microgrids", "Solid-state transformers"],
      offers: ["Converter design and simulation", "Prototype hardware", "Custom power and voltage ratings"],
      img: "assets/img/dc-dc-converter-prototype.jpg",
      isNew: false,
    },
    {
      title: "Battery Management Systems",
      short: "Monitoring, balancing and protection for battery packs.",
      details: "Cell voltage and temperature monitoring, balancing, state-of-charge estimation and protection keep lithium-ion packs safe and long-lived.",
      uses: ["Electric two- and three-wheelers", "Electric vehicles", "Energy storage systems", "UPS and backup power"],
      offers: ["BMS hardware and firmware", "Pack-level integration support", "Custom cell counts and chemistries"],
      icon: "battery",
      isNew: false,
    },
    {
      title: "Power Factor Correction",
      short: "Clean, efficient power drawn from the grid.",
      details: "PFC stages shape input current to follow the grid voltage, cutting harmonics and losses and meeting power quality standards.",
      uses: ["EV and battery chargers", "Server and data centre power supplies", "Industrial power supplies"],
      offers: ["PFC stage design", "Control and firmware", "Integration with downstream converters"],
      icon: "wave",
      isNew: false,
    },
    {
      title: "Active Front-End Converters",
      short: "Grid-tied rectifiers that can return energy.",
      details: "Active front ends draw near-sinusoidal current at unity power factor and allow regenerative energy to flow back to the grid.",
      uses: ["Regenerative motor drives", "EV fast chargers", "Renewable and storage grid interfaces"],
      offers: ["Grid-tied converter design", "Control and synchronisation", "Testing and validation"],
      icon: "rectifier",
      isNew: false,
    },
    {
      title: "Motor Control Solutions",
      short: "Controller boards and firmware for electric motors.",
      details: "Controller hardware and field-oriented control firmware for BLDC, PMSM and induction motors, from small drives to traction.",
      uses: ["EV traction", "Pumps, fans and compressors", "Industrial automation", "E-mobility"],
      offers: ["Motor controller boards", "Control firmware", "Custom drive development"],
      img: "assets/img/motor-controller-board.jpg",
      isNew: false,
    },
    {
      title: "Electrical Machines and Generators",
      short: "Advanced machines for renewable power generation.",
      details: "Design and development of advanced electrical machines and generators for renewable and industrial energy applications.",
      uses: ["Renewable power generation", "Industrial energy systems", "Research platforms"],
      offers: ["Machine design and analysis", "Prototype development", "Research collaboration"],
      icon: "machine",
      isNew: true,
    },
  ],

  /* ---------- Energy chain (the dark section you scroll through) ----------
     Keep exactly 6 stages. tags = the orange labels under the text.      */
  energyChain: [
    { label: "Generate",       title: "Generation",                text: "Solar, wind and generator sources feed the system. Homi designs advanced electrical machines and generators for renewable power.", tags: ["Electrical machines and generators"], img: "assets/img/wind-generation.jpg" },
    { label: "Grid interface", title: "Grid interface",            text: "Clean, controllable power is drawn from the grid, or returned to it, with near-sinusoidal current.", tags: ["Active front-end converters", "Power factor correction"], img: "assets/img/power-stage-magnetics.jpg" },
    { label: "DC-DC",          title: "Isolated DC-DC conversion", text: "Power moves between voltage levels with isolation, in either direction between source, storage and load.", tags: ["Dual active bridge converters"], img: "assets/img/dc-dc-converter-prototype.jpg" },
    { label: "Storage",        title: "Energy storage",            text: "Battery packs store the energy safely, with every cell monitored, balanced and protected.", tags: ["Battery management systems"], img: "assets/img/battery-storage.jpg" },
    { label: "Drive",          title: "Motor drive",               text: "Controller boards and firmware turn stored energy into precise, efficient motor control.", tags: ["Motor control solutions"], img: "assets/img/motor-controller-board.jpg" },
    { label: "Motion",         title: "Motion and load",           text: "The energy does useful work: an EV on the road, a pump in a plant, a server in a data centre.", tags: ["EVs", "Industry", "Data centres", "Research rigs"], img: "assets/img/electric-vehicle.jpg" },
  ],

  /* ---------- Applications slider ---------- */
  applications: [
    { tag: "E-mobility", title: "Electric vehicles and e-mobility",  text: "Motor controllers, BMS and on-board conversion for two-, three- and four-wheelers.", img: "assets/img/electric-vehicle.jpg" },
    { tag: "Renewables", title: "Solar and renewable generation",    text: "Converters, grid interfaces and generators for solar and wind power.", img: "assets/img/solar.jpg" },
    { tag: "Storage",    title: "Battery energy storage",            text: "Bidirectional conversion and battery management for storage systems.", img: "assets/img/battery-storage.jpg" },
    { tag: "Computing",  title: "Data centres and servers",          text: "Efficient front-end and DC-DC power for AI and computing infrastructure.", img: "assets/img/data-centre.jpg" },
    { tag: "Industry",   title: "Industrial drives and automation",  text: "Motor control and power quality for pumps, fans, compressors and machines.", img: "assets/img/industrial-motor.jpg" },
    { tag: "Generation", title: "Wind and generation",               text: "Electrical machines and power conversion for wind and other renewable generation.", img: "assets/img/wind-generation.jpg" },
  ],

  /* ---------- "From our lab" photo slider ----------
     To add a lab photo: put it in assets/img/ and add one line here.    */
  labPhotos: [
    { img: "assets/img/motor-controller-board.jpg",    caption: "Motor controller board" },
    { img: "assets/img/dc-dc-converter-prototype.jpg", caption: "Isolated DC-DC converter prototype" },
    { img: "assets/img/dsp-control-board.jpg",         caption: "DSP control board" },
    { img: "assets/img/power-stage-magnetics.jpg",     caption: "Power stage with magnetics and heatsink" },
    { img: "assets/img/dsp-control-board-gen2.jpg",    caption: "DSP control board, second generation" },
    { img: "assets/img/stacked-driver-boards.jpg",     caption: "Stacked driver and power boards" },
    { img: "assets/img/controller-test-bench.jpg",     caption: "Controller on the test bench" },
  ],

  /* ---------- Settings (leave these alone unless you know why) ---------- */
  contactFormUrl: "https://api.ktpl.in/contact",  // where the enquiry form is sent
  showLogin: true,                                  // false hides the Log in button
};
