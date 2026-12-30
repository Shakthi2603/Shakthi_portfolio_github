// Heaven — Amazon India app redesign case study.
// Source: "Amazon Mobile App Redesign — Redesign Plan" (Nov 2026) + 10 Figma screens.
// Generated copy of react/src/caseStudies/heaven.js for the HTML version. Edit both, or re-copy.
// `img` paths are relative to the site's assets folder.

window.caseStudies = window.caseStudies || {};
window.caseStudies.heaven = {
  slug: "heaven",
  card: {
    type: "E-commerce app redesign",
    title: "Heaven: honest prices in the Amazon app Redesign",
    summary:
      "A concept redesign of the Amazon shopping app built on one promise: shoppers always know what they're looking at and what they'll pay.",
    tags: ["Figma", "FigJam", "Expert review", "Mobile app"],
    shots: ["home", "product", "checkout"],
  },

  title: "Heaven",
  titleAccent: "Honest prices in the Amazon app Redesign",
  lede:
    "A concept redesign of the Amazon shopping app. I reworked search, filters, product details, checkout and navigation around one promise: shoppers should always know what they're looking at and what they'll pay.",
  meta: [
    { label: "My role", value: "UX/UI designer" },
    { label: "Timeline", value: "Nov - Dec 2026" },
    { label: "Platform", value: "Both iOS and Android" },
    { label: "Tools", value: "Figma" },
  ],
  disclaimer: "An unofficial concept project. Not affiliated with or endorsed by Amazon.",
  heroScreens: [
    { img: "splash", alt: "Heaven welcome screen: a woman hugging a parcel above the line 'Honest prices, delivered with care'" },
    { img: "home", alt: "Heaven home screen with a price-drop verified banner and verified deals", lead: true },
    { img: "product", alt: "Product page for a wireless controller with a single trusted price block" },
  ],

  about: {
    paragraphs: [
      "I felt the Amazon app was outdated In a content-heavy app where the structural organization of information is critical to helping a user's decision in purchasing a product.",
      "Big shopping apps carry a lot of business goals at once: ads, offers, cashback and memberships. On a small screen they pile up, and the most important fact for a shopper, the price they'll actually pay, gets buried.",
      "Heaven is my redesign of the Amazon app around trust. Every screen answers two questions straight away: what is this, and what will it cost me?",
    ],
    scope: [
      "Product discovery and search",
      "Filters and sorting",
      "Product details and the price block",
      "Cart and checkout",
      "Bottom navigation",
    ],
  },

  challenge: {
    paragraphs: [
      "On the current app, one product view shows seven or more price and savings figures. Sponsored results appear above the exact model you searched for. At checkout, the numbers don't add up on screen, so you stop and do the maths yourself.",
      "None of this is broken on purpose. Ads and offers are real business priorities. The challenge was to keep them while making the price impossible to misread.",
    ],
    problemStatement:
      "How might we help Amazon shoppers know exactly what they're buying and what they'll pay, without removing the ads and offers the business depends on?",
  },

  principles: [
    { title: "One price, one truth", text: "Show a single 'You pay' figure and explain the offers under it." },
    { title: "Match the intent first", text: "The item the shopper searched for comes before sponsored or similar items." },
    { title: "No dead ends", text: "Don't promote options that can't be used. Say how many results a filter will leave." },
    { title: "Label everything", text: "Icons get text, chips get full labels, and a price always comes with its configuration." },
    { title: "Calm, not pressure", text: "Urgency only when it's real and useful, such as a delivery cut-off." },
  ],

  // What I saw, why I think it matters, and my fix. `source` is optional: published research that backs the "why".
  map: [
    {
      area: "Search",
      items: [
        { saw: "I searched for \"macbook air m4\". The first two results were ads for the M5.", why: "You start to wonder if they even sell the one you want.", fix: "Show the exact match first, and put similar items below it." },
        { saw: "One row of ads ran from ₹71,890 all the way to ₹5,89,990.", why: "It's hard to compare things when one costs eight times more than another.", fix: "Keep the ads close to the price of what you searched for, and clearly mark them as ads." },
      ],
    },
    {
      area: "Filters",
      items: [
        { saw: "Two rows of filter buttons, with some names cut off. The Prime switch wasn't clear either.", why: "It's easy to tap the wrong one, or give up on filters altogether.", fix: "One row you can swipe, with full names. Prime is simply on or off." },
        {
          saw: "Sorting, brands and deals were all mixed together, and nothing said how many results were left.",
          why: "You keep guessing, and can end up with no results at all.",
          // source: { text: "In Baymard's tests, not seeing all the chosen filters together slowed people down.", label: "Baymard on filters", href: "https://baymard.com/blog/how-to-design-applied-filters" },
          fix: "Group the filters, show the number of results before you apply them, and keep your choices in view.",
        },
      ],
    },
    {
      area: "Product page",
      items: [
        { saw: "Seven or more prices and savings on one screen.", why: "You can't tell what you'll actually pay.", fix: "One clear price, \"You pay\". The offers open underneath if you want them." },
        { saw: "You only get the cashback if you tap \"Collect\" first.", why: "It's easy to miss, and then you lose a saving you could have had.", fix: "Add the savings automatically, and let people turn them off." },
        { saw: "A countdown that said \"Order within 21 mins\".", why: "It feels like being rushed, and that makes the app harder to trust.", fix: "Say the cut-off once, in plain words. No ticking clock." },
      ],
    },
    {
      area: "Quick view",
      items: [
        { saw: "The price was ₹1,67,290 here but ₹1,34,890 in the list, and the version details were cut off.", why: "It looks like a mistake, even if it's just a different version.", fix: "Show the version above the price, and write \"from ₹…\" when prices vary." },
      ],
    },
    {
      area: "Cart",
      items: [
        {
          saw: "The cart said it had 61 items in it.",
          why: "Most of those are probably for later, not for today.",
          // source: { text: "Nielsen Norman Group saw the same habit: people use the cart to compare things and save them for later.", label: "NN/g on carts", href: "https://www.nngroup.com/articles/wishlist-or-cart/" },
          fix: "Split it in two: \"Buying now\" and \"Saved for later\".",
        },
      ],
    },
    {
      area: "Checkout",
      items: [
        { saw: "The payment option marked \"Best offer\" couldn't be used.", why: "You go for the best deal, then have to stop and choose again.", fix: "Put the options that work first. Fold the rest away, and say why they can't be used." },
        {
          saw: "It asked for ₹371.36 more, but ₹548 minus ₹181.64 is ₹366.36. There was no total on the screen.",
          why: "You stop to do the maths yourself, right when you're about to pay. It may just be a fee, but nothing said so.",
          // source: { text: "In a Baymard survey, 12% of shoppers who left a cart said they couldn't see the total cost up front.", label: "Baymard on carts", href: "https://baymard.com/lists/cart-abandonment-rate" },
          fix: "Show every part of the total, on every step.",
        },
        { saw: "A card ad sat above the payment options, and \"Continue\" was ready before anything was chosen.", why: "You have to look past the ad to find what you came for.", fix: "Options first, ad below. \"Continue\" only turns on once you choose." },
      ],
    },
    {
      area: "Navigation",
      items: [
        {
          saw: "The icons at the bottom had no names.",
          why: "You have to guess, or remember, what each one does.",
          // source: { text: "Nielsen Norman Group's advice is to put a text label next to icons, above all in navigation.", label: "NN/g on icons", href: "https://www.nngroup.com/articles/icon-usability/" },
          fix: "Put a name under every icon.",
        },
      ],
    },
  ],

  process: [
    { step: "Empathize", text: "Audited six screenshots of the live app and logged 11 observations of what is actually on screen.", output: "11 observations" },
    { step: "Define", text: "Turned each observation into a testable hypothesis, then wrote five design principles to judge ideas against.", output: "13 hypotheses & 5 principles" },
    { step: "Ideate", text: "Mapped every hypothesis to a design move and ranked the moves by impact against effort.", output: "Problem-to-solution map" },
    { step: "Prototype", text: "Designed ten high-fidelity screens in Figma covering one full journey, from welcome to order tracking.", output: "10 screens" },
    { step: "Test", text: "Moderated sessions on the live app first, then the same tasks on the prototype.", output: "Up next", next: true },
  ],

  flow: [
    { img: "splash", title: "Welcome", note: "The honest-price promise" },
    { img: "login", title: "Log in", note: "Mobile number + one-time code, or browse as a guest" },
    { img: "home", title: "Home", note: "Verified deals, search, categories" },
    { img: "browse", title: "Browse", note: "Electronics, sorted by lowest price" },
    { img: "filter-sort", title: "Filter & sort", note: "Grouped sheet with a live count" },
    { img: "product", title: "Product", note: "One trusted price" },
    { img: "checkout", title: "Checkout", note: "Address, payment, review" },
    { img: "orders", title: "Track order", note: "Live tracking and delivery code" },
  ],
  flowNotes: [
    "Guests can browse the whole store and only sign in at checkout.",
    "Account is one tap away from every screen through the labelled bottom navigation.",
    "The filter sheet opens over the results, so shoppers never lose their place.",
  ],

  typography: {
    family: "Poppins",
    why: "A geometric sans with open shapes and clear numerals, so prices like ₹5,545 stay easy to read at a glance.",
    weights: ["Regular 400", "Medium 500", "SemiBold 600", "Bold 700"],
    scale: [
      { label: "Display", spec: "32 / Bold", size: "2rem", weight: 700, sample: "Welcome to Heaven" },
      { label: "Heading", spec: "24 / Bold", size: "1.5rem", weight: 700, sample: "Verified deals for you" },
      { label: "Price", spec: "22 / Bold", size: "1.375rem", weight: 700, sample: "₹5,545" },
      { label: "Title", spec: "17 / SemiBold", size: "1.0625rem", weight: 600, sample: "Free delivery Tue, 17 Dec" },
      { label: "Body", spec: "15 / Regular", size: "0.9375rem", weight: 400, sample: "Order within 4 h 12 m to Chennai 600041" },
      { label: "Caption", spec: "12 / Medium", size: "0.75rem", weight: 500, sample: "Used only for login & delivery updates. Never shared." },
    ],
  },

  colors: [
    { name: "Heaven Blue", hex: "#2F6FC4", role: "Buttons, links, selected states", contrast: "5.0:1 on white", textOnChip: "#ffffff" },
    { name: "Ink", hex: "#0B1220", role: "Headings and dark chips", contrast: "17.7:1 on Mist", textOnChip: "#ffffff" },
    { name: "Deep Navy", hex: "#133B6E", role: "Text on blue tints", contrast: "9.1:1 on Sky", textOnChip: "#ffffff" },
    { name: "Sky", hex: "#DCE9FA", role: "Chips, savings notes, info banners", contrast: "Tint only", textOnChip: "#133b6e" },
    { name: "Mist", hex: "#F6F9FE", role: "App background", contrast: "Tint only", textOnChip: "#133b6e" },
    { name: "Love Red", hex: "#E11D48", role: "Wishlist heart, alert dot", contrast: "4.7:1 on white", textOnChip: "#ffffff" },
    { name: "Star Amber", hex: "#F59E0B", role: "Rating stars, always next to the number", contrast: "Icon only (2.2:1)", textOnChip: "#0b1220" },
  ],
  colorNote:
    "Blue carries every action, so it had to pass WCAG AA for text on white (5.0:1). Amber fails as text, so it's only used for star icons that always sit next to the rating number.",

  chapters: [
    {
      title: "A first impression built on trust",
      text: "The welcome and login screens set the promise before a single product appears.",
      screens: [
        { img: "splash", alt: "Welcome screen with the Heaven logo and Get started button" },
        { img: "login", alt: "Login screen asking for a mobile number to receive a one-time code" },
      ],
      decisions: [
        { title: "Promise first", text: "\"Honest prices, delivered with care\" plus three plain proofs: Genuine, Easy returns, No hidden fees." },
        { title: "No password to remember", text: "Mobile number and a one-time code, with a note on exactly how the number is used." },
        { title: "No forced sign-up", text: "\"Browse as guest\" lets people look around before they commit." },
      ],
    },
    {
      title: "A home screen that earns trust",
      text: "Deals are only worth something if shoppers believe them, so every discount shows its proof.",
      screens: [{ img: "home", alt: "Home screen with a Winter Audio Fest banner marked price-drop verified" }],
      hint: "Scroll inside the phone",
      decisions: [
        { title: "Verified discounts", text: "\"Price-drop verified\" and \"Real MRPs, no inflated strike prices\" on the main banner." },
        { title: "Price history on cards", text: "\"Lowest in 30 days\" tells shoppers if a deal is actually good." },
        { title: "Labelled navigation", text: "Home, Browse, Orders and Account each carry a text label, with the cart as its own button." },
      ],
    },
    {
      title: "Filters with no guessing",
      text: "Goal: apply three filters with no guessing and no dead ends.",
      screens: [
        { img: "browse", alt: "Electronics results with applied filter chips and a result count" },
        { img: "filter-sort", alt: "Filter and sort sheet grouped into sort, price, rating and delivery" },
        { img: "filter-categories", alt: "Category filter sheet with labelled chips and a live result count" },
      ],
      small: true,
      decisions: [
        { title: "One chip row, full labels", text: "Category chips scroll in a single row and never cut off their text." },
        { title: "A grouped sheet", text: "Sort, Price range, Customer rating and Delivery each get their own card." },
        { title: "A live count on the button", text: "\"Show 4 results\" before applying, so there are no zero-result surprises." },
        { title: "Applied filters stay visible", text: "Removable chips above the results, with \"Clear all\" one tap away." },
      ],
    },
    {
      title: "One glance, one price",
      text: "Goal: the shopper can say their final price after one glance. This is the centrepiece of the redesign.",
      screens: [{ img: "product", alt: "Product page with a trusted price block and delivery, returns and warranty rows" }],
      hint: "Scroll inside the phone",
      decisions: [
        { title: "A single trusted price", text: "₹5,545 in large type, MRP and \"27% off\" on one line, verified 2 hours ago." },
        { title: "Savings in plain words", text: "\"You save ₹2,005 · Final price, incl. GST & free delivery.\"" },
        { title: "Calm delivery cut-off", text: "\"Order within 4 h 12 m\" as plain text, not a ticking timer." },
        { title: "Variant-honest reviews", text: "\"214 ratings are for Midnight Black specifically\", so the rating matches what you buy." },
      ],
    },
    {
      title: "A checkout with no surprise numbers",
      text: "Goal: choose a payment method without a single surprise number.",
      screens: [{ img: "checkout", alt: "Checkout payment step with fees shown and a full price breakdown" }],
      hint: "Scroll inside the phone",
      decisions: [
        { title: "Options first, fees upfront", text: "UPI and card show \"No fee\"; cash on delivery shows \"+ ₹65\" before you pick it." },
        { title: "The maths on screen", text: "Item, delivery, platform fee and GST add up to the total, with savings called out." },
        { title: "Opt-in, never pre-ticked", text: "The Plus trial is unticked, with its price, charge date and a reminder promise." },
        { title: "The exact amount on the button", text: "\"Pay ₹1,799 securely\" matches the total above it." },
      ],
    },
    {
      title: "After the purchase",
      text: "Trust doesn't stop at payment. Orders and Account keep the same clarity.",
      screens: [
        { img: "orders", alt: "Orders screen with a live delivery tracker and return window dates" },
        { img: "account", alt: "Account screen with orders, wishlist, returns, coupons and privacy settings" },
      ],
      small: true,
      decisions: [
        { title: "Tracking you can act on", text: "Arrival window, delivery partner, delivery code and a four-step tracker in one card." },
        { title: "Return windows in dates", text: "\"Return window open till 21 Dec\" instead of a policy link." },
        { title: "Privacy in plain sight", text: "Login & security and \"Download or delete your data\" sit under Trust & safety." },
      ],
    },
  ],

  dives: [
    {
      title: "Deep dive: the price block",
      img: "product",
      alt: "Close-up of the trusted price block on the product page",
      before: [
        "Seven or more price and savings figures in one viewport",
        "Cashback needs a separate \"Collect\" tap",
        "\"Order within 21 mins\" countdown adds pressure",
      ],
      after: [
        "One large final price, with MRP and discount on a single line",
        "Savings and what's included written as one plain sentence",
        "A \"Verified 2h ago\" stamp, so the price feels checked",
        "Delivery cut-off shown as plain text",
      ],
    },
    {
      title: "Deep dive: the payment step",
      img: "checkout",
      alt: "Close-up of the payment options and price details at checkout",
      before: [
        "An unavailable \"Best offer\" option at the top",
        "Top-up amount that doesn't match the numbers shown",
        "A card ad above the options, Continue active before a choice",
      ],
      after: [
        "Usable options first, each with its fee",
        "A price breakdown that adds up on screen",
        "The membership trial is opt-in and unticked",
        "The pay button repeats the exact total",
      ],
    },
  ],

  priorities: {
    wins: ["Checkout breakdown", "Payment options order", "Quick-view configuration label", "Navigation labels"],
    bets: ["Price block", "Filter sheet"],
    later: ["Exact-match search card", "Cart sections"],
    note: "Positions are my design-effort estimates, not research results. They'll move once baseline testing shows which problems shoppers actually hit.",
  },

  outcomes: [
    { area: "Search", goal: "Type a model name and see that model first." },
    { area: "Filters", goal: "Apply three filters with no guessing and no dead ends." },
    { area: "Product page", goal: "Say your final price after one glance." },
    { area: "Cart", goal: "Review a large cart without it turning into a wishlist." },
    { area: "Checkout", goal: "Choose how to pay without a single surprise number." },
  ],

  learnings: [
    { title: "Showing less builds trust", text: "Fewer prices, fewer timers and no boxes ticked for you. Many of my fixes were about taking things away." },
    { title: "Ads can stay", text: "The business needs its ads and offers. I didn't remove them. I moved them and made it clear what they are." },
    { title: "Next, real shoppers", text: "Six screenshots can only tell me so much. I'll design the cart and search screens, then watch people use them." },
  ],
};

