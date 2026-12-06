export type ProjectLink = { label: string; href: string };

export type Stage = { title: string; detail: string };

export type CaseStudy = {
  /** One or two sentences: the problem and what was built. */
  summary: string;
  /** Headline numbers shown as tiles. */
  results: { value: string; label: string }[];
  /** Ordered steps drawn as the pipeline diagram. */
  stages: Stage[];
  table?: { caption: string; columns: string[]; rows: string[][]; highlightRow?: number; note?: string };
  /** Race-by-race predictions scored against the real podium (replaces `table` when present). */
  scoreboard?: {
    heading: string;
    intro?: string;
    races: {
      race: string;
      date: string;
      predicted: { driver: string; chance: number; hit: boolean }[];
      actual: string[];
      score: number;
      baseline: number;
      counted: boolean;
      note?: string;
    }[];
    totals: { label: string; model: string; baseline: string; note?: string };
  };
  /** Titled groups of figures, shown after the pipeline and before the sections. */
  figureGroups?: {
    heading: string;
    intro?: string;
    images: { src: string; alt: string; caption: string; width: number; height: number }[];
  }[];
  sections: { heading: string; points: string[] }[];
  images: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  badge: string;
  links: ProjectLink[];
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "sp500-abnormal-move-prediction",
    name: "Abnormal Move Prediction in S&P 500 Stocks",
    description:
      "Random Forest reached test AUC 0.72 (F1 0.31 at a 2% move threshold) predicting abnormal next-day price moves across 505 S&P 500 stocks. End-to-end ML pipeline over 619K+ daily OHLCV rows spanning 5 years, with 12 no-lookahead features engineered from price and volume history. Used strict time-based train/validation/test splits to prevent data leakage and tuned hyperparameters on validation F1 across four model families. Feature importance and L1 sparsification identified volatility and price-range features as the strongest signals.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Time-Series Validation", "Feature Engineering"],
    badge: "Published on GitHub",
    links: [{ label: "GitHub", href: "https://github.com/ikeshav42/sp500-abnormal-move-prediction" }],
    caseStudy: {
      summary:
        "Will a stock make an abnormal move tomorrow? A binary classifier over 5 years of daily price and volume data for 505 S&P 500 stocks, built for CSE 5367 (Pattern Recognition) at UT Arlington.",
      results: [
        { value: "0.723", label: "Test AUC (Random Forest)" },
        { value: "0.307", label: "Test F1 at a 2% threshold" },
        { value: "619,040", label: "Daily OHLCV rows" },
        { value: "12", label: "No-lookahead features" },
      ],
      stages: [
        { title: "Load", detail: "619,040 daily OHLCV rows for 505 stocks, 2013–2018" },
        { title: "Engineer features", detail: "12 per stock-day (returns, volatility, price range, gap, true range), past data only" },
        { title: "Label", detail: "Next-day return beyond 2% or 1.5% in either direction" },
        { title: "Split by time", detail: "Train, validation and test in date order, no shuffling" },
        { title: "Train and tune", detail: "Five models, hyperparameters chosen on validation F1" },
        { title: "Evaluate", detail: "All models scored on the same held-out test period" },
      ],
      table: {
        caption: "Test set at the 2% threshold (12,455 abnormal and 106,397 normal stock-days)",
        columns: ["Model", "Test F1", "AUC", "Precision", "Recall"],
        rows: [
          ["Logistic regression, L1", "0.303", "0.716", "0.226", "0.460"],
          ["Logistic regression, L2", "0.303", "0.716", "0.226", "0.456"],
          ["Linear SVM", "0.300", "0.715", "0.229", "0.435"],
          ["Random Forest", "0.307", "0.723", "0.221", "0.502"],
          ["Logistic regression, L2 + PCA", "0.301", "0.715", "0.226", "0.451"],
        ],
        highlightRow: 3,
      },
      sections: [
        {
          heading: "What I found",
          points: [
            "Random Forest was best at both thresholds, which suggests nonlinear feature interactions matter.",
            "L1 and L2 regularization gave nearly identical results. L1 zeroed 2 of the 12 features without hurting performance, so those carried little independent signal.",
            "PCA at 95% variance cut 12 features to 9 components and slightly hurt performance: the dropped components held a small amount of real signal.",
            "Volatility and price-range features were consistently the strongest predictors.",
          ],
        },
        {
          heading: "Limitations",
          points: [
            "Validation F1 was higher than test F1 for every model. The test year (2017) was a calmer market than the validation year (2016), which is a real cost of a time-based split.",
            "All stochastic steps use a fixed random seed, so the numbers above reproduce from the repo.",
          ],
        },
      ],
      images: [
        {
          src: "/images/projects/sp500-roc.webp",
          alt: "ROC curves for the five models at the 2% threshold",
          caption: "ROC curves at the 2% threshold.",
          width: 1600,
          height: 1143,
        },
        {
          src: "/images/projects/sp500-feature-importance.webp",
          alt: "Random Forest feature importances at the 2% threshold",
          caption: "Feature importances at the 2% threshold.",
          width: 1600,
          height: 1067,
        },
      ],
    },
  },
  {
    slug: "bestpick",
    name: "BestPick",
    subtitle: "Chrome Extension",
    description:
      "Live Chrome extension that scans all variants on an Amazon product page and finds the lowest price across every condition: New, Like New, Very Good, Good, and Acceptable. Shipped v1.1 within 24 hours of launch, adding support for size-and-color variant grids and bundle listings. Designed the architecture first, then built it with Claude as a dev partner.",
    technologies: ["JavaScript", "Chrome Extensions", "Manifest V3", "Async/Concurrency", "HTML Parsing"],
    badge: "Live on Chrome Web Store",
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/bestpick/pgfllnifhaeoglmpdafpmmodfalpckln" },
      { label: "GitHub", href: "https://github.com/ikeshav42/bestpick-chrome-extension" },
    ],
    caseStudy: {
      summary:
        "Amazon listings can have dozens of variants, each with its own third-party offers in five conditions. Checking them by hand means opening every variant. BestPick scans them all in one pass and shows the cheapest option.",
      results: [
        { value: "5", label: "Conditions priced per variant" },
        { value: "5", label: "Concurrent fetch workers" },
        { value: "~2×", label: "Faster than one-at-a-time fetching" },
        { value: "24 h", label: "From launch to v1.1" },
      ],
      stages: [
        { title: "Detect variants", detail: "Content script finds every variant swatch on the product page" },
        { title: "Queue", detail: "Each variant's offer listing goes into a shared queue" },
        { title: "Fetch", detail: "Pool of 5 workers, each with a randomized 250–600 ms delay" },
        { title: "Parse", detail: "Match condition headings in the markup and take the lowest price under each" },
        { title: "Stream", detail: "One result message per variant as it completes, then a done signal" },
        { title: "Display", detail: "Best overall price, a card per condition, and a sortable detail table" },
      ],
      sections: [
        {
          heading: "Design decisions",
          points: [
            "Rate-limit aware: if Amazon's bot check appears repeatedly, the scan stops and starts a cooldown (5 minutes, doubling up to a 1-hour cap) instead of reporting a false “no offers found”.",
            "Resilient parsing: prices are found by matching the condition heading text, not CSS class names, which Amazon changes over time.",
            "No account ties: every fetch omits credentials, so scans are not linked to the shopper's Amazon session.",
            "No telemetry: the only network calls are to amazon.com for the scan itself.",
            "One scan, all conditions: each variant is fetched once, and switching tabs or sort order never re-fetches.",
          ],
        },
        {
          heading: "Architecture",
          points: [
            "Manifest V3 with no build step or bundler.",
            "The service worker is an ES module split by concern: config, parser, scanner, cooldown and entry point.",
            "The panel UI runs as content scripts sharing one namespace object, split into state, rendering and event binding.",
            "Built with AI assistance: I designed the architecture first, then implemented and iterated with Claude.",
          ],
        },
      ],
      images: [
        {
          src: "/images/projects/bestpick-hero.webp",
          alt: "BestPick panel open on an Amazon product page, showing the best overall price and a price per condition",
          caption: "BestPick open on a product page with many color variants.",
          width: 1600,
          height: 860,
        },
        {
          src: "/images/projects/bestpick-summary.webp",
          alt: "BestPick summary view with the best overall price and a best-price card for each condition",
          caption: "Summary view.",
          width: 375,
          height: 370,
        },
      ],
    },
  },
  {
    slug: "f1-podium-predictions",
    name: "F1 Podium Predictions",
    description:
      "Predicts the podium of every 2026 Formula 1 race after qualifying and commits it to a public repo before the race. In walk-forward backtests the chosen model beat \"top 3 on the grid\" (2.15 vs 2.04 podium drivers right per race, 46 races). Live, across 4 races, it tied the grid at 6 of 12, and every pick, misses included, is public.",
    technologies: ["Python", "scikit-learn", "XGBoost", "pandas", "FastF1", "OpenF1 API", "matplotlib"],
    badge: "Tracked live, 2026 season",
    links: [{ label: "GitHub", href: "https://github.com/ikeshav42/f1-podium-predictions" }],
    caseStudy: {
      summary:
        "After qualifying for each 2026 race I predict the podium and commit it to the public repo before lights out, then score it against the result. The backtest said the model had a small edge over simply taking the top 3 on the grid. Five races in, here's what held up.",
      results: [
        { value: "6 / 12", label: "Podium drivers right, live (4 races)" },
        { value: "6 / 12", label: "Same races, top 3 on the grid" },
        { value: "2.15 vs 2.04", label: "Backtest per race: model vs grid (46 races)" },
        { value: "35", label: "Model setups re-tested before every race (7 models × 5 input sets)" },
      ],
      stages: [
        { title: "Download", detail: "Results from Jolpica via FastF1 (2022 onward); weather and practice times from OpenF1" },
        { title: "Build inputs", detail: "Grid slot, last-5-race form and podium rate, team points, circuit history; only from earlier races" },
        { title: "Walk-forward test", detail: "7 models × 5 input sets; each past race predicted using only the races before it" },
        { title: "Select", detail: "Keep the setup with the most podium drivers right per race" },
        { title: "Predict", detail: "Fit on all history and score the new grid; penalties entered by hand" },
        { title: "Publish & score", detail: "Picks committed to the repo before the race; scorecard and charts after it" },
      ],
      scoreboard: {
        heading: "Race by race",
        intro:
          "Each pick as published, scored against the real podium. 'Grid' is the simplest rival: assume the top 3 qualifiers finish top 3.",
        races: [
          {
            race: "Mexico City",
            date: "1 Nov",
            predicted: [
              { driver: "Russell", chance: 0.73, hit: false },
              { driver: "Verstappen", chance: 0.69, hit: true },
              { driver: "Hamilton", chance: 0.69, hit: true },
            ],
            actual: ["Verstappen", "Hamilton", "Antonelli"],
            score: 2,
            baseline: 1,
            counted: false,
            note: "Re-run after the race using only pre-race data, so it doesn't count as a live pick.",
          },
          {
            race: "Brazil",
            date: "8 Nov",
            predicted: [
              { driver: "Russell", chance: 0.625, hit: false },
              { driver: "Norris", chance: 0.617, hit: true },
              { driver: "Verstappen", chance: 0.518, hit: true },
            ],
            actual: ["Norris", "Verstappen", "Hadjar"],
            score: 2,
            baseline: 1,
            counted: true,
            note: "Published before the race but missed Verstappen's grid penalty. The corrected run (Russell, Norris, Leclerc) would have scored 1/3.",
          },
          {
            race: "Las Vegas",
            date: "22 Nov",
            predicted: [
              { driver: "Verstappen", chance: 0.933, hit: true },
              { driver: "Hadjar", chance: 0.62, hit: false },
              { driver: "Russell", chance: 0.491, hit: false },
            ],
            actual: ["Verstappen", "Norris", "Piastri"],
            score: 1,
            baseline: 2,
            counted: true,
          },
          {
            race: "Qatar",
            date: "29 Nov",
            predicted: [
              { driver: "Verstappen", chance: 0.815, hit: false },
              { driver: "Antonelli", chance: 0.645, hit: true },
              { driver: "Russell", chance: 0.564, hit: true },
            ],
            actual: ["Antonelli", "Russell", "Piastri"],
            score: 2,
            baseline: 2,
            counted: true,
          },
          {
            race: "Abu Dhabi",
            date: "6 Dec",
            predicted: [
              { driver: "Antonelli", chance: 0.881, hit: true },
              { driver: "Hadjar", chance: 0.663, hit: false },
              { driver: "Russell", chance: 0.504, hit: false },
            ],
            actual: ["Verstappen", "Piastri", "Antonelli"],
            score: 1,
            baseline: 1,
            counted: true,
            note: "Russell and Verstappen were tied at 50%. I took Russell on the better grid slot, and Verstappen won. Norris's post-race penalty moved Russell to 4th and Norris to 5th, which didn't change the podium.",
          },
        ],
        totals: {
          label: "Live total",
          model: "6/12",
          baseline: "6/12",
          note: "Across 4 races the backtest edge (about +0.1 podium driver per race) is worth less than half a driver, too small to show. A full season of live picks is needed to tell.",
        },
      },
      figureGroups: [
        {
          heading: "What each race produces",
          intro:
            "A podium card after qualifying; after the race, every pick is checked against the real podium.",
          images: [
            {
              src: "/images/projects/f1-abu-dhabi-prediction.webp",
              alt: "Predicted Abu Dhabi GP 2026 podium: Antonelli 88%, Hadjar 66%, Russell 50% chance of a top-3 finish.",
              caption: "The card made after Abu Dhabi qualifying.",
              width: 1080,
              height: 1080,
            },
            {
              src: "/images/projects/f1-qatar-prediction-vs-result.webp",
              alt: "Qatar GP 2026, prediction vs result. Predicted podium: Verstappen, Antonelli, Russell. Actual podium: Antonelli, Russell, Piastri. Antonelli and Russell were right; Verstappen finished 4th.",
              caption: "Qatar: 2 of 3 right; Verstappen missed by one place.",
              width: 1080,
              height: 1080,
            },
          ],
        },
        {
          heading: "What the model sees",
          intro:
            "Grid position does most of the work. Recent form is the main extra signal, and it is strongest when the two disagree.",
          images: [
            {
              src: "/images/projects/f1-brazil-start-vs-form.webp",
              alt: "Bar chart for Brazil GP 2026 comparing each driver's starting position with their usual level over the last 5 races; Verstappen started 22nd but was in the best form of anyone (+21).",
              caption: "Brazil: Verstappen started last with the best recent form.",
              width: 1080,
              height: 1080,
            },
            {
              src: "/images/projects/f1-brazil-verstappen-laps.webp",
              alt: "Line chart of Verstappen's race position at Brazil GP 2026, from 21st on lap 1 to 2nd at the finish.",
              caption:
                "He finished 2nd. Before this race, drivers starting 12th or worse had made the podium only 4 times in 424 starts since 2022, so the model rarely backs it.",
              width: 1080,
              height: 1080,
            },
          ],
        },
        {
          heading: "Why podiums are hard to call",
          intro: "Crashes, breakages and recovery drives move drivers a long way from their grid slot.",
          images: [
            {
              src: "/images/projects/f1-vegas-places-gained.webp",
              alt: "Bar chart of places gained and lost at the Las Vegas GP 2026. Piastri gained 14 places to finish 3rd; Hadjar lost 11 and Russell 7.",
              caption: "Las Vegas: Piastri's +14 took a podium no grid-based pick would include.",
              width: 1080,
              height: 1080,
            },
            {
              src: "/images/projects/f1-vegas-podium.webp",
              alt: "Las Vegas GP 2026 podium: Verstappen 1st from P1, Norris 2nd from P3, Piastri 3rd from P17, a climb of 14 places.",
              caption: "Same race: Piastri took 3rd from 17th on the grid. The model gave him a 3% chance.",
              width: 1080,
              height: 1080,
            },
          ],
        },
      ],
      sections: [
        {
          heading: "What I learned",
          points: [
            "A backtest edge is not a live edge yet. +0.11 podium drivers per race shows up in the backtest over 46 races, but is invisible over 4, so the live tie with the grid is what chance alone would predict.",
            "The grid is a strong baseline. Most podium finishers start near the front, and every model setup has to beat that simple rule before it earns a place.",
            "Data errors cost more than model choice. The first Brazil run missed Verstappen's back-of-grid start, so penalties are now a required input in the race template.",
            "Model rankings shift race to race (gradient boosting, then a decision tree by Abu Dhabi), a sign the setups are close and the choice shouldn't be over-read.",
          ],
        },
        {
          heading: "Limitations",
          points: [
            "Probabilities are raw model outputs, not calibrated. For Abu Dhabi the model's log loss (0.213) was slightly worse than grid-slot history alone (0.212).",
            "The setup is chosen on the same walk-forward test it is scored on, so the backtest figure is mildly optimistic.",
            "Runs are manual notebooks with penalties typed in by hand; the Abu Dhabi run used cached data after the results API rate-limited requests.",
            "Five races is a small sample, and Mexico was re-run after the race.",
          ],
        },
        {
          heading: "Next season",
          points: [
            "Calibrate probabilities and report Brier score alongside hits.",
            "Automate the run after qualifying with GitHub Actions, with tests on the feature pipeline.",
            "Score a full season of live picks against the grid baseline.",
          ],
        },
      ],
      images: [],
    },
  },
  {
    slug: "odyssey",
    name: "Odyssey: Ithaca Bound",
    subtitle: "HackUTA 2026 · Team of 3",
    description:
      "A mobile game that turns a group road trip into a quest. An AI \"Oracle\" (Gemini) plans the route as a chain of islands, the crew joins with a 6-character code and syncs in real time, and each stage clears by geofence when the crew arrives. I owned the game logic: the Expo app scaffold, the arrival watcher, stage progression and Drachma point rewards.",
    technologies: ["Expo", "React Native", "TypeScript", "Supabase", "Gemini", "ElevenLabs"],
    badge: "HackUTA 2026",
    links: [{ label: "GitHub", href: "https://github.com/ikeshav42/theodyssey" }],
  },
  {
    slug: "claude-networking-tracker",
    name: "Claude Networking Tracker",
    description:
      "A private tracker for LinkedIn connection requests, built to be updated by Claude in one line. It has a blank tracker page, a Claude skill that adds and updates rows with minimal tokens, and a guide to writing short, specific connect notes. Nothing is automated; you send requests yourself and it tracks status and follow-up timing.",
    technologies: ["HTML", "JavaScript", "Claude skills", "Claude artifacts"],
    badge: "Published on GitHub",
    links: [{ label: "GitHub", href: "https://github.com/ikeshav42/claude-networking-tracker" }],
  },
  {
    slug: "label-efficiency-satellite-imagery",
    name: "Label-Efficiency Study on Satellite Imagery",
    description:
      "Comparing three pretrained vision backbones (ResNet-50, CLIP, DINOv2) as frozen feature extractors on EuroSAT, measuring how classification accuracy scales with labels-per-class to find where a trained probe overtakes zero-shot transfer. Pipeline validated end-to-end at reduced scale.",
    technologies: ["Python", "ML", "Neural Nets", "Data Analysis"],
    badge: "In Progress",
    links: [],
  },
];

export const caseStudyProjects = projects.filter(
  (p): p is Project & { caseStudy: CaseStudy } => p.caseStudy !== undefined
);
