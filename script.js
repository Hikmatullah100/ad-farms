(function () {
  'use strict';

  /* =========================================================
     1. SVG ICON LIBRARY (Crisp Lucide-style 24x24 Strokes)
     ========================================================= */
  var ICONS = {
    Search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    Share2: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    Bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    Clapperboard: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    Briefcase: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    Layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    ArrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    ArrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    ArrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    ArrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    CheckCircle2: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    Eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    Sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    Play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    Target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    Compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    Map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/>',
    Palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    Rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    LineChart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    BarChart3: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    Globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    FileCheck2: '<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m3 15 2 2 4-4"/>',
    ShieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    ChevronLeft: '<path d="m15 18-6-6 6-6"/>',
    ChevronRight: '<path d="m9 18 6-6-6-6"/>',
    Star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    Quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    BookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    Copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    Check: '<path d="M20 6 9 17l-5-5"/>',
    AlertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    Send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    Activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    Building2: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    Mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    Phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    MapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'
  };

  function icon(name, size, extraClass, filled) {
    var body = ICONS[name] || ICONS.Layers;
    var s = size || 18;
    var fillAttr = filled ? 'currentColor' : 'none';
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="' +
      fillAttr +
      '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
      cls +
      '>' +
      body +
      '</svg>'
    );
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderResilientImage(src, alt, aspectClass, fallbackTitle, priority) {
    var loadingAttr = priority ? 'eager' : 'lazy';
    var cls = 'media-box ' + (aspectClass || 'aspect-4-3');
    if (!src) {
      return (
        '<div class="' +
        cls +
        '" role="img" aria-label="' +
        esc(alt) +
        '" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1.5rem;text-align:center;background:linear-gradient(135deg,#1b0a0e,#101112,#080909);border:1px solid rgba(255,255,255,0.1);">' +
        icon('Layers', 28, 'text-neon') +
        '<span class="font-display" style="margin-top:0.75rem;font-size:0.875rem;font-weight:600;">' +
        esc(fallbackTitle || alt) +
        '</span></div>'
      );
    }
    return (
      '<div class="' +
      cls +
      '">' +
      '<img src="' +
      esc(src) +
      '" alt="' +
      esc(alt) +
      '" loading="' +
      loadingAttr +
      '" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';this.parentNode.setAttribute(\'data-fallback\',\'true\')" />' +
      '</div>'
    );
  }

  /* =========================================================
     2. DATA: SERVICES (All 6 Categories + Blueprint Details)
     ========================================================= */
  var SERVICES = [
    {
      slug: 'google-ads',
      index: '01',
      title: 'Google Ads',
      shortTitle: 'Google Ads',
      iconName: 'Search',
      tagline: 'Capture high-intent demand across Search, Shopping, Display, and YouTube.',
      summary:
        'Structured Google Ads programs engineered around commercial search intent, clean account architecture, Shopping feed discipline, and conversion-focused landing alignment.',
      heroVisualImage: './assets/images/hero_campaign_studio_1796191335211.webp',
      heroVisualAlt: 'Performance media strategists analyzing Google Ads search campaign structures in the AD FARMS studio',
      platformVisualCaption: 'Intent-segmented Google Search, Shopping, and YouTube funnel architecture',
      offerings: [
        { name: 'Google Search Ads', description: 'High-intent keyword segmentation, negative keyword governance, and responsive search copy tailored to commercial buyer queries.' },
        { name: 'Google Display Ads', description: 'Contextual and custom-intent visual placements designed to build category recall across relevant editorial publications.' },
        { name: 'Google Shopping Ads', description: 'Merchant Center feed hygiene, title optimization, product margin grouping, and bidding alignment for e-commerce catalogs.' },
        { name: 'YouTube Ads', description: 'Skippable in-stream and Shorts video storytelling built around strong 5-second hooks and clear action pathways.' },
        { name: 'Performance Max Campaigns', description: 'Disciplined asset groups, audience signals, and search-theme controls that prevent wasted spend across Google inventory.' },
        { name: 'Google Remarketing', description: 'Sequential re-engagement campaigns tailored to cart abandoners, high-intent site visitors, and returning prospects.' }
      ],
      keyFeatures: [
        'Granular keyword intent mapping & negative keyword architecture',
        'Clean Google Tag Manager & enhanced conversion tracking setup',
        'Product feed title, attribute, and custom label structuring',
        'Landing page message-match audits for Quality Score efficiency',
        'Weekly search term pruning and ad copy split testing'
      ],
      idealBusinesses: [
        'E-commerce & Direct-to-Consumer Retailers',
        'B2B Software & Enterprise Solution Providers',
        'Multi-location Service & Healthcare Practices',
        'High-consideration Home, Legal & Financial Services',
        'Higher Education & Professional Training Programs'
      ],
      processFlow: [
        { step: '01', title: 'Business Goal', detail: 'Define target acquisition cost boundaries, product margins, and lead quality criteria.' },
        { step: '02', title: 'Keyword Research', detail: 'Map commercial, comparison, and high-intent search terms while excluding non-buying traffic.' },
        { step: '03', title: 'Campaign Setup', detail: 'Build tightly themed ad groups, conversion tracking tags, and feed integrations.' },
        { step: '04', title: 'Ad Launch', detail: 'Deploy responsive search copy, structured extensions, and visual asset groups.' },
        { step: '05', title: 'Optimization', detail: 'Refine search term reports, bid strategies, and landing page conversion paths.' },
        { step: '06', title: 'Conversions', detail: 'Attribute qualified leads and purchases back to exact keyword themes and campaigns.' }
      ],
      campaignStructure: [
        { level: 'Campaign Tier', label: 'Intent-Split Search & Shopping', items: ['Exact Brand Protection', 'High-Intent Non-Brand', 'Competitor Comparison', 'Segmented Shopping Feed'] },
        { level: 'Ad Group Tier', label: 'Single-Theme Relevance Clusters', items: ['Core Product Category', 'Problem-Solution Queries', 'Commercial Pricing Queries'] },
        { level: 'Asset Tier', label: 'Extensions & Creative Variants', items: ['Dynamic Sitelinks', 'Structured Snippets', '3-Angle Responsive Search Headlines'] }
      ],
      strategyAllocationChart: [
        { stage: 'Search Intent', strategyWeight: 45, creativeWeight: 20, optimizationWeight: 35 },
        { stage: 'Shopping Feeds', strategyWeight: 35, creativeWeight: 25, optimizationWeight: 40 },
        { stage: 'YouTube Video', strategyWeight: 25, creativeWeight: 55, optimizationWeight: 20 },
        { stage: 'Remarketing', strategyWeight: 30, creativeWeight: 40, optimizationWeight: 30 }
      ],
      creativeExamples: [
        { format: 'Responsive Search Ad', headline: 'Commercial Fleet Insurance | Fast Underwriting & Custom Coverage', angle: 'Direct clarity + qualification filter to minimize low-intent clicks.', visualCue: 'Structured callouts highlighting coverage tiers and response timelines.' },
        { format: 'YouTube In-Stream Hook', headline: 'Stop Paying for Idle Software Seats — Audit Your Stack in 3 Minutes', angle: 'Pattern-interrupt opening frame paired with clear product UI demonstration.', visualCue: 'High-contrast kinetic typography over dark studio visual frames.' }
      ],
      measurementMetrics: [
        { metric: 'Qualified Conversion Rate', purpose: 'Measures how effectively search traffic converts into genuine leads or orders.' },
        { metric: 'Search Impression Share', purpose: 'Tracks visibility across top high-intent queries against budget limits.' },
        { metric: 'Cost per Qualified Action', purpose: 'Evaluates true acquisition efficiency after filtering out spam or low-value leads.' },
        { metric: 'Click-Through Relevance', purpose: 'Indicates alignment between searcher query, ad headline, and landing promise.' }
      ],
      relatedSlugs: ['meta-ads', 'creative-display-advertising', 'linkedin-b2b-ads']
    },
    {
      slug: 'meta-ads',
      index: '02',
      title: 'Meta Ads',
      shortTitle: 'Meta Ads',
      iconName: 'Share2',
      tagline: 'Demand creation and full-funnel conversion across Facebook & Instagram.',
      summary:
        'Creative-led Meta advertising combining thumb-stopping visual concepts, audience testing architectures, Conversion API signal health, and structured retargeting.',
      heroVisualImage: './assets/images/portfolio_ecommerce_skincare_1796191336468.webp',
      heroVisualAlt: 'Luxury botanical skincare product set photographed for Meta Ads social conversion campaigns',
      platformVisualCaption: 'Creative-first Facebook & Instagram acquisition and retargeting loop',
      offerings: [
        { name: 'Facebook Ads', description: 'Feed, Marketplace, and long-form social proof placements built to educate buyers and drive measurable actions.' },
        { name: 'Instagram Ads', description: 'Native Stories, Reels, and Carousel formats engineered for visual discovery and mobile-first product engagement.' },
        { name: 'Lead Generation Campaigns', description: 'Higher-intent instant forms with qualifying questions or dedicated landing page funnels synced cleanly to CRM workflows.' },
        { name: 'E-commerce Sales Campaigns', description: 'Catalog-powered Advantage+ and broad-targeting acquisition paired with iterative creative testing sprints.' },
        { name: 'Retargeting Campaigns', description: 'Objection-handling testimonial ads, product education carousels, and seasonal offer reminders for warm audiences.' },
        { name: 'Brand Awareness Campaigns', description: 'Controlled reach and video-view sequencing to introduce new product lines into priority regional markets.' }
      ],
      keyFeatures: [
        'Creative-as-targeting methodology with modular hook variations',
        'Meta Pixel + Conversions API (CAPI) event deduplication hygiene',
        'Structured Testing vs. Scaling campaign budget separation',
        'Dynamic Product Ads (DPA) catalog frame customization',
        'Audience fatigue monitoring and bi-weekly creative refresh cycles'
      ],
      idealBusinesses: [
        'Beauty, Skincare & Apparel E-commerce Brands',
        'Consumer Lifestyle & Home Goods Companies',
        'Local Clinics, Studios & Hospitality Venues',
        'Online Courses, Events & Membership Communities',
        'Subscription & Repeat-Purchase Consumer Products'
      ],
      processFlow: [
        { step: '01', title: 'Audience Research', detail: 'Analyze buyer objections, trigger moments, and visual preferences across customer segments.' },
        { step: '02', title: 'Creative Design', detail: 'Produce static, carousel, and UGC-style vertical video concepts built for sound-off feeds.' },
        { step: '03', title: 'Campaign Setup', detail: 'Configure Pixel/CAPI tracking, exclusion lists, and clean Testing/Scaling structure.' },
        { step: '04', title: 'Testing', detail: 'Isolate winning hooks, headlines, and visual angles under controlled test budgets.' },
        { step: '05', title: 'Retargeting', detail: 'Serve tailored proof and FAQ creatives to engaged viewers and cart visitors.' },
        { step: '06', title: 'Results Analysis', detail: 'Evaluate thumb-stop ratio, hold rate, and blended contribution to business revenue.' }
      ],
      campaignStructure: [
        { level: 'Prospecting', label: 'Broad & Creative-Led Discovery', items: ['Creative Sandbox (ABO)', 'Winning Concept Scaling (CBO)', 'Lookalike Value Clusters'] },
        { level: 'Mid-Funnel', label: 'Education & Objection Removal', items: ['Founder Story Video', 'Product Comparison Carousel', 'Press & Social Proof Grid'] },
        { level: 'Retargeting', label: 'High-Intent Conversion Recovery', items: ['Dynamic Catalog Reminders', 'Limited-Time Bundle Static', 'FAQ Guarantee Carousel'] }
      ],
      strategyAllocationChart: [
        { stage: 'Creative Testing', strategyWeight: 25, creativeWeight: 55, optimizationWeight: 20 },
        { stage: 'Broad Scaling', strategyWeight: 35, creativeWeight: 35, optimizationWeight: 30 },
        { stage: 'Catalog Retarget', strategyWeight: 30, creativeWeight: 30, optimizationWeight: 40 },
        { stage: 'Lead Qualification', strategyWeight: 40, creativeWeight: 35, optimizationWeight: 25 }
      ],
      creativeExamples: [
        { format: 'Instagram Story Static', headline: '3 Reasons Your Morning Routine Feels Rushed (And One 90-Second Fix)', angle: 'Problem-agitation hook designed for quick thumb pause.', visualCue: 'Editorial close-up product texture with clean serif/sans typography overlay.' },
        { format: 'Facebook Multi-Card Carousel', headline: 'Built for Daily Wear: Inspect the Fabric, Stitching & Weather Seal', angle: 'Tactile craftsmanship walkthrough for considered apparel purchases.', visualCue: 'Sequential macro detail frames leading to a full-silhouette lookbook card.' }
      ],
      measurementMetrics: [
        { metric: 'Hook Rate (3-Second Hold)', purpose: 'Evaluates how strongly the opening visual stops feed scrolling.' },
        { metric: 'Outbound Click-Through Rate', purpose: 'Measures genuine curiosity and landing-page intent versus passive likes.' },
        { metric: 'Frequency & Creative Fatigue', purpose: 'Signals when an audience has over-seen an angle and needs fresh creative.' },
        { metric: 'Blended Acquisition Cost', purpose: 'Assesses overall efficiency across prospecting and retargeting layers.' }
      ],
      relatedSlugs: ['tiktok-short-video-ads', 'creative-display-advertising', 'google-ads']
    },
    {
      slug: 'chatgpt-ai-advertising',
      index: '03',
      title: 'ChatGPT & AI Advertising',
      shortTitle: 'ChatGPT & AI Ads',
      iconName: 'Bot',
      tagline: 'Navigating conversational discovery, AI search placements, and emerging ad ecosystems.',
      summary:
        'Strategic guidance and readiness frameworks covering currently available AI-powered search & publisher placements alongside structured preparation for emerging conversational AI ad environments.',
      heroVisualImage: './assets/images/blog_creative_studio_1796191336867.webp',
      heroVisualAlt: 'Advertising strategist desk planning conversational discovery and AI search campaign frameworks',
      platformVisualCaption: 'Clear separation between active AI search placements and emerging conversational formats',
      offerings: [
        { name: 'AI Advertising Opportunities', availabilityNote: 'Currently Available Platforms', description: 'Active deployment across currently available AI-assisted ad ecosystems such as Microsoft Copilot Search Ads, Google Search AI Overviews adjacency, and Perplexity Sponsored Follow-Up programs.' },
        { name: 'Conversational Discovery Strategy', availabilityNote: 'Currently Available Strategy', description: 'Structuring brand positioning, FAQ content, and product data feeds so businesses remain discoverable inside prompt-driven buyer research.' },
        { name: 'AI Platform Advertising Research', availabilityNote: 'Research & Advisory', description: 'Ongoing evaluation of publisher policies, beta sponsorships, and attribution standards across ChatGPT, Perplexity, and AI-native search engines.' },
        { name: 'AI-Assisted Creative Strategy', availabilityNote: 'Active Workflow', description: 'Human-directed creative ideation workflows using rapid concept prototyping while maintaining strict brand voice and visual craft.' },
        { name: 'Emerging AI Ad Placement Strategy', availabilityNote: 'Emerging Opportunity', description: 'Readiness roadmaps for future conversational ad units as AI assistants formalize sponsored recommendations—built without assuming unreleased self-serve APIs.' }
      ],
      keyFeatures: [
        'Honest distinction between live AI search placements and emerging betas',
        'Prompt-intent mapping for conversational commercial queries',
        'Structured schema, comparison pages, and entity authority alignment',
        'Microsoft Advertising Copilot & Google Performance Max AI-channel testing',
        'Brand safety and disclosure compliance monitoring'
      ],
      idealBusinesses: [
        'B2B SaaS & Technical Solution Vendors',
        'Research-Heavy Consumer Electronics & Productivity Brands',
        'Financial, Legal & Advisory Firms with Complex Buyer Questions',
        'E-commerce Brands Targeting High-Consideration Comparison Shoppers',
        'Forward-Looking Marketing Teams Seeking First-Mover Readiness'
      ],
      processFlow: [
        { step: '01', title: 'Discovery Audit', detail: 'Evaluate how buyers currently ask AI assistants and search engines about your category.' },
        { step: '02', title: 'Channel Mapping', detail: 'Separate live paid AI search placements from organic citation and emerging ad pilots.' },
        { step: '03', title: 'Entity & Feed Prep', detail: 'Align structured product data, pricing clarity, and authoritative comparison assets.' },
        { step: '04', title: 'Active Pilots', detail: 'Launch targeted campaigns in available AI-integrated search and answer networks.' },
        { step: '05', title: 'Prompt Testing', detail: 'Monitor how brand messaging resonates with multi-turn conversational buyer intent.' },
        { step: '06', title: 'Scale Readiness', detail: 'Adapt budgets swiftly as verified conversational ad formats open to broader advertisers.' }
      ],
      campaignStructure: [
        { level: 'Available Now', label: 'Live AI-Integrated Search Inventory', items: ['Copilot & Bing Conversational Search', 'Google AI Overview Search Adjacency', 'Sponsored Answer Pilots (Where Eligible)'] },
        { level: 'Discovery Layer', label: 'Citation & Prompt Readiness', items: ['Structured Product Feeds', 'Verified Spec & Comparison Pages', 'Clear Pricing & Eligibility Tables'] },
        { level: 'Emerging Horizon', label: 'Future Conversational Placements', items: ['ChatGPT & Assistant Sponsored Context Readiness', 'Conversational Lead Capture Flows', 'Attribution Model Benchmarks'] }
      ],
      strategyAllocationChart: [
        { stage: 'Live AI Search', strategyWeight: 45, creativeWeight: 25, optimizationWeight: 30 },
        { stage: 'Prompt Mapping', strategyWeight: 55, creativeWeight: 25, optimizationWeight: 20 },
        { stage: 'Entity Feeds', strategyWeight: 50, creativeWeight: 15, optimizationWeight: 35 },
        { stage: 'Beta Pilots', strategyWeight: 40, creativeWeight: 40, optimizationWeight: 20 }
      ],
      creativeExamples: [
        { format: 'Conversational Search Unit', headline: 'Compare Enterprise Compliance Platforms by Audit Readiness & Deployment Speed', angle: 'Matches multi-sentence natural language queries rather than 2-word keywords.', visualCue: 'Clean structured specification snippet paired with direct demo pathway.' },
        { format: 'AI-Assisted Creative Sprint', headline: 'Modular Value-Prop Matrix Tested Across 6 Distinct Buyer Personas', angle: 'Rapid human-curated angle exploration before committing full production spend.', visualCue: 'High-contrast editorial typography paired with grounded studio photography.' }
      ],
      measurementMetrics: [
        { metric: 'Conversational Query Share', purpose: 'Tracks visibility on long-tail, question-based commercial searches.' },
        { metric: 'Assisted Conversion Influence', purpose: 'Measures how AI-discovery touchpoints contribute to downstream direct and search conversions.' },
        { metric: 'Landing Engagement Depth', purpose: 'Verifies whether visitors arriving from AI-assisted referrals find clear answers.' },
        { metric: 'Brand Citation Accuracy', purpose: 'Audits whether pricing, positioning, and product claims appear accurately.' }
      ],
      relatedSlugs: ['google-ads', 'linkedin-b2b-ads', 'creative-display-advertising']
    },
    {
      slug: 'tiktok-short-video-ads',
      index: '04',
      title: 'TikTok & Short Video Ads',
      shortTitle: 'TikTok & Video',
      iconName: 'Clapperboard',
      tagline: 'Native vertical storytelling engineered for attention, velocity, and conversion.',
      summary:
        'Short-form video advertising systems built for TikTok, Instagram Reels, and YouTube Shorts—pairing first-2-second visual hooks with disciplined creative testing.',
      heroVisualImage: './assets/images/portfolio_fashion_editorial_1796191336428.webp',
      heroVisualAlt: 'High-contrast fashion outerwear campaign frame designed for vertical short video ads',
      platformVisualCaption: 'Hook-driven vertical video production and rapid creative iteration pipeline',
      offerings: [
        { name: 'TikTok Advertising', description: 'In-Feed, Spark Ads, and Search-toggle placements designed to blend seamlessly with native platform pacing.' },
        { name: 'Short Video Campaigns', description: 'Cross-platform vertical 9:16 execution spanning TikTok, YouTube Shorts, and Meta Reels from unified shoots.' },
        { name: 'Reels Advertising', description: 'High-retention Reels creative concepts featuring rhythmic pacing, clear captions, and mobile landing sync.' },
        { name: 'Creative Testing', description: 'Modular 3-hook × 2-body testing matrices that isolate which opening frame drives watch time and clicks.' },
        { name: 'Video Ad Strategy', description: 'Script frameworks, creator briefing guides, pacing blueprints, and audio-visual direction tailored to buyer psychology.' }
      ],
      keyFeatures: [
        '2-second pattern-interrupt visual & verbal hook scripting',
        'Creator-style UGC direction combined with studio polish',
        'Modular edit variations (Hook A/B/C over proven body segments)',
        'Native captioning, safe-zone framing, and beat-matched cuts',
        'Spark Ads amplification and TikTok Search Ads alignment'
      ],
      idealBusinesses: [
        'DTC Consumer Brands, Cosmetics & Apparel',
        'Food, Beverage & Functional Wellness Products',
        'Mobile Apps, Consumer Tech & Subscriptions',
        'Hospitality, Travel & Experience-Driven Businesses',
        'Modern Lifestyle & Home Organization Brands'
      ],
      processFlow: [
        { step: '01', title: 'Creative Research', detail: 'Study category hooks, comment-section questions, and platform visual trends.' },
        { step: '02', title: 'Video Production', detail: 'Script, shoot, and edit modular 9:16 assets with multiple opening hooks.' },
        { step: '03', title: 'Audience Targeting', detail: 'Pair broad algorithmic delivery with interest clusters and search-intent layers.' },
        { step: '04', title: 'Launch', detail: 'Deploy structured creative test groups with clean event tracking and UTM discipline.' },
        { step: '05', title: 'Creative Testing', detail: 'Analyze 2-second, 6-second, and completion drop-off curves frame by frame.' },
        { step: '06', title: 'Optimization', detail: 'Promote top-retaining cuts into scaling budgets and commission next-wave scripts.' }
      ],
      campaignStructure: [
        { level: 'Hook Lab', label: 'Rapid Opening Frame Isolation', items: ['Visual Shock / Demo Hook', 'Founder POV Story Hook', 'Customer Question Hook'] },
        { level: 'Core Delivery', label: 'Broad & Spark Amplification', items: ['Top-Performing Spark Posts', 'Search-Enabled In-Feed Units', 'Cross-Channel Reels Cuts'] },
        { level: 'Conversion Loop', label: 'Warm Engagement Retargeting', items: ['50%+ Video Viewers', 'Product Page Visitors', 'Comment & Profile Engagers'] }
      ],
      strategyAllocationChart: [
        { stage: 'Hook Scripting', strategyWeight: 30, creativeWeight: 60, optimizationWeight: 10 },
        { stage: 'Video Editing', strategyWeight: 15, creativeWeight: 70, optimizationWeight: 15 },
        { stage: 'Spark Scaling', strategyWeight: 35, creativeWeight: 30, optimizationWeight: 35 },
        { stage: 'Retention Audit', strategyWeight: 25, creativeWeight: 35, optimizationWeight: 40 }
      ],
      creativeExamples: [
        { format: 'TikTok Spark Ad (18s)', headline: 'Watch How One Tailored Layer Transforms Three Travel Outfits', angle: 'Utility demonstration within the first 2 seconds with zero slow intro.', visualCue: 'Crisp studio transition cuts with clean on-screen garment notes.' },
        { format: 'Reels Problem-Solution Cut (22s)', headline: 'Why Most Mineral Sunscreens Leave a Cast—And How We Fixed the Texture', angle: 'Close-up tactile proof addressing the #1 buyer skepticism directly.', visualCue: 'Macro skin application shot under natural studio lighting.' }
      ],
      measurementMetrics: [
        { metric: '2-Second & 6-Second View Rate', purpose: 'Pinpoints whether the opening hook earns initial viewer attention.' },
        { metric: 'Average Watch Time', purpose: 'Measures narrative pacing and whether viewers stay until the call to action.' },
        { metric: 'Click-to-Conversion Continuity', purpose: 'Checks if mobile landing pages match the energy and promise of the video.' },
        { metric: 'Creative Win Rate', purpose: 'Tracks the percentage of tested video concepts that graduate into scaling campaigns.' }
      ],
      relatedSlugs: ['meta-ads', 'creative-display-advertising', 'google-ads']
    },
    {
      slug: 'linkedin-b2b-ads',
      index: '05',
      title: 'LinkedIn & B2B Ads',
      shortTitle: 'LinkedIn & B2B',
      iconName: 'Briefcase',
      tagline: 'Precision account-based reach and qualified pipeline for complex B2B sales cycles.',
      summary:
        'Executive-grade LinkedIn advertising engineered around job-function accuracy, account-list targeting, thought-leadership assets, and sales-qualified lead capture.',
      heroVisualImage: './assets/images/about_agency_war_room_1796191335814.webp',
      heroVisualAlt: 'Agency strategists reviewing B2B enterprise advertising frameworks and targeting architectures',
      platformVisualCaption: 'Account-based LinkedIn targeting mapped to buying committees and sales stages',
      offerings: [
        { name: 'LinkedIn Sponsored Content', description: 'Single-image, document carousel, and Thought Leader Ads placed directly in decision-maker feeds.' },
        { name: 'B2B Lead Generation', description: 'Native Lead Gen Forms and gated executive briefing funnels built for high-signal pipeline qualification.' },
        { name: 'Professional Audience Targeting', description: 'Layered targeting by seniority, job function, company headcount, industry vertical, and named ABM account lists.' },
        { name: 'Brand Awareness Campaigns', description: 'Multi-touch category education reaching CFOs, VPs, and technical evaluators months before RFP season.' },
        { name: 'Lead Campaign Optimization', description: 'CRM feedback alignment optimizing away from cheap form fills toward genuine SQL and pipeline stages.' }
      ],
      keyFeatures: [
        'Named account list (ABM) segmentation & seniority exclusions',
        'Document Ads & interactive whitepaper carousel architecture',
        'Thought Leader Ad amplification for executive credibility',
        'CRM-connected lead scoring and sales-cycle nurture retargeting',
        'Frequency capping to protect executive brand perception'
      ],
      idealBusinesses: [
        'Enterprise & Mid-Market B2B SaaS Platforms',
        'Management, Engineering & Financial Consultancies',
        'Industrial Manufacturing & Supply Chain Providers',
        'Commercial Real Estate & Logistics Operators',
        'Executive Education & Corporate Training Institutions'
      ],
      processFlow: [
        { step: '01', title: 'ICP & ABM Mapping', detail: 'Define target company tiers, buying-committee roles, and exclusions.' },
        { step: '02', title: 'Offer Architecture', detail: 'Craft compelling executive assets: audits, calculators, benchmarks, or demos.' },
        { step: '03', title: 'Creative Production', detail: 'Design clean editorial carousels, data visuals, and executive video clips.' },
        { step: '04', title: 'Layered Launch', detail: 'Separate awareness, consideration, and direct demo layers by audience warmth.' },
        { step: '05', title: 'CRM Calibration', detail: 'Audit lead titles and company fit weekly with sales stakeholders.' },
        { step: '06', title: 'Pipeline Growth', detail: 'Reallocate budget toward segments producing qualified discovery meetings.' }
      ],
      campaignStructure: [
        { level: 'Layer 1: Reach', label: 'Category & Problem Framing', items: ['Executive POV Video', 'Industry Benchmark Document Ad', 'Thought Leader Posts'] },
        { level: 'Layer 2: Engage', label: 'Solution Proof & Architecture', items: ['Case Study Carousel', 'ROI Framework Breakdown', 'Webinar / Briefing Invite'] },
        { level: 'Layer 3: Capture', label: 'High-Intent Sales Conversation', items: ['Custom Audit Landing Page', 'Qualification Lead Gen Form', 'Conversation Ad Follow-Up'] }
      ],
      strategyAllocationChart: [
        { stage: 'ABM Targeting', strategyWeight: 55, creativeWeight: 20, optimizationWeight: 25 },
        { stage: 'Document Ads', strategyWeight: 30, creativeWeight: 50, optimizationWeight: 20 },
        { stage: 'Lead Forms', strategyWeight: 35, creativeWeight: 30, optimizationWeight: 35 },
        { stage: 'Retargeting', strategyWeight: 40, creativeWeight: 30, optimizationWeight: 30 }
      ],
      creativeExamples: [
        { format: 'LinkedIn Document Carousel', headline: '2026 Procurement Guide: 7 Questions Before Replacing Your ERP Middleware', angle: 'High-utility checklist for Operations VPs without pushy sales jargon.', visualCue: 'Clean typographic slides on dark obsidian and warm cream palettes.' },
        { format: 'Single-Image Sponsored Ad', headline: 'Cut Multi-Site Logistics Reporting From 4 Days to 15 Minutes', angle: 'Specific operational contrast paired with a clear architectural diagram.', visualCue: 'Minimalist isometric workflow visual with crisp tabular typography.' }
      ],
      measurementMetrics: [
        { metric: 'ICP Match Rate', purpose: 'Verifies what share of impressions and leads come from target job titles and company sizes.' },
        { metric: 'Cost per Sales-Qualified Lead', purpose: 'Focuses optimization on qualified pipeline rather than raw form volume.' },
        { metric: 'Account Penetration Depth', purpose: 'Tracks how many stakeholders inside target accounts engaged across touchpoints.' },
        { metric: 'Document Completion Rate', purpose: 'Shows whether B2B buyers read through full multi-slide educational assets.' }
      ],
      relatedSlugs: ['google-ads', 'chatgpt-ai-advertising', 'creative-display-advertising']
    },
    {
      slug: 'creative-display-advertising',
      index: '06',
      title: 'Creative & Display Advertising',
      shortTitle: 'Creative & Display',
      iconName: 'Layers',
      tagline: 'Art-directed static, motion, and programmatic display built to command attention.',
      summary:
        'End-to-end advertising creative production—static concepts, animated HTML5/motion units, product visuals, persuasive copywriting, and retargeting suites.',
      heroVisualImage: './assets/images/portfolio_realestate_arch_1796191337050.webp',
      heroVisualAlt: 'Architectural twilight showcase produced for premium display and brand advertising placements',
      platformVisualCaption: 'Cross-channel visual creative systems engineered for clarity and brand distinction',
      offerings: [
        { name: 'Static Ad Creatives', description: 'High-contrast editorial layouts, comparison charts, and product-hero graphics built for instant feed comprehension.' },
        { name: 'Animated Ad Creatives', description: 'Kinetic typography, smooth product reveals, and modular motion loops tailored for social feeds and digital screens.' },
        { name: 'Display Banner Ads', description: 'Responsive multi-size programmatic and Google Display suites maintaining crisp hierarchy from leaderboard to mobile.' },
        { name: 'Product Advertising', description: 'Art direction and studio-styled product compositions highlighting craftsmanship, texture, and functional benefits.' },
        { name: 'Advertising Copywriting', description: 'Direct-response headlines, value-proposition hierarchies, and objection-handling copy tested for clarity and persuasion.' },
        { name: 'Retargeting Creatives', description: 'Dedicated warm-funnel creative suites answering buyer questions, showcasing social proof, and reinforcing trust.' }
      ],
      keyFeatures: [
        'Direct-response visual hierarchy (Hook → Value → Proof → Action)',
        'Multi-aspect ratio kits (1:1, 4:5, 9:16, 16:9, and standard IAB sizes)',
        'Contrast-verified typography legible at mobile thumbnail scale',
        'Cohesive brand design systems across paid social and programmatic',
        'Structured creative debriefs connecting visual choices to click behavior'
      ],
      idealBusinesses: [
        'Brands Scaling Paid Social & Display Across Multiple Regions',
        'Luxury, Fashion, Architecture & Design-Led Companies',
        'In-House Media Buyers Needing High-Velocity Creative Production',
        'Product Launches Requiring Cohesive Multi-Channel Assets',
        'B2B & Consumer Brands Upgrading Legacy Banner Suites'
      ],
      processFlow: [
        { step: '01', title: 'Message Audit', detail: 'Distill core differentiators, buyer objections, and visual positioning.' },
        { step: '02', title: 'Concept Matrix', detail: 'Draft 4–6 distinct creative angles spanning editorial, proof, and comparison.' },
        { step: '03', title: 'Art Direction', detail: 'Establish lighting, typography, color contrast, and layout grid discipline.' },
        { step: '04', title: 'Multi-Format Build', detail: 'Produce static, animated, and responsive display sizes without layout cropping.' },
        { step: '05', title: 'Channel QA', detail: 'Verify safe zones, file weights, legibility, and CTA clarity across devices.' },
        { step: '06', title: 'Creative Iteration', detail: 'Refine winning visual templates based on live engagement and click telemetry.' }
      ],
      campaignStructure: [
        { level: 'Angle Pillar 1', label: 'Hero Product & Craftsmanship', items: ['Macro Feature Callout', 'Before/After Workflow Split', 'Editorial Studio Hero'] },
        { level: 'Angle Pillar 2', label: 'Proof & Comparison', items: ['Side-by-Side Comparison Grid', 'Press & Review Quote Layout', 'Checklist Breakdown'] },
        { level: 'Format Matrix', label: 'Omnichannel Aspect Suite', items: ['4:5 Feed & 9:16 Story', 'IAB 300x250 / 728x90 / 160x600', 'Animated 6s Motion Loops'] }
      ],
      strategyAllocationChart: [
        { stage: 'Concept Angles', strategyWeight: 40, creativeWeight: 50, optimizationWeight: 10 },
        { stage: 'Visual Design', strategyWeight: 15, creativeWeight: 75, optimizationWeight: 10 },
        { stage: 'Copywriting', strategyWeight: 35, creativeWeight: 50, optimizationWeight: 15 },
        { stage: 'Format QA', strategyWeight: 20, creativeWeight: 40, optimizationWeight: 40 }
      ],
      creativeExamples: [
        { format: 'Us vs. Legacy Comparison Static', headline: 'Why Growing Teams Leave Clunky Spreadsheets Behind', angle: 'Clean two-column visual contrast highlighting speed and error reduction.', visualCue: 'Obsidian dark background with neon lime highlight markers on key rows.' },
        { format: 'Animated Display 300×600', headline: 'Architectural Acoustics for Modern Workspaces', angle: 'Three-beat kinetic sequence: Problem noise → Material cross-section → Spec sheet CTA.', visualCue: 'Smooth easing transitions with crisp architectural line illustrations.' }
      ],
      measurementMetrics: [
        { metric: 'Thumb-Stop & Attention Ratio', purpose: 'Gauges initial visual disruption inside crowded feeds and publisher sites.' },
        { metric: 'Message Comprehension Speed', purpose: 'Ensures the core value proposition is understood within 1.5 seconds.' },
        { metric: 'Click-Through Lift by Angle', purpose: 'Identifies which copy and visual framing earns the strongest qualified clicks.' },
        { metric: 'Asset Weight & Load Speed', purpose: 'Guarantees display units render instantaneously without slowing publisher pages.' }
      ],
      relatedSlugs: ['meta-ads', 'tiktok-short-video-ads', 'google-ads']
    }
  ];

  /* =========================================================
     3. DATA: PORTFOLIO CONCEPTS (7 Sample Industry Concepts)
     ========================================================= */
  var PORTFOLIO_CATEGORIES = [
    'All',
    'E-commerce',
    'Fashion',
    'Beauty & Skincare',
    'Education',
    'Real Estate',
    'Local Business',
    'Professional Services'
  ];

  var PORTFOLIO_CONCEPTS = [
    {
      id: 'concept-skincare',
      conceptName: 'Terra Botanics — Botanical Serum Launch',
      category: 'Beauty & Skincare',
      sampleLabel: 'Sample Concept · Skincare',
      platformFocus: ['Meta Ads', 'TikTok Short Video'],
      formatType: 'Studio Product Carousel & 9:16 Texture Cut',
      objective: 'Introduce a clinical-grade facial oil line to high-intent skincare buyers using ingredient transparency and tactile studio visuals.',
      creativeDirection: 'Matte obsidian and dark basalt staging paired with macro texture close-ups and clear 3-step routine callouts.',
      image: './assets/images/portfolio_ecommerce_skincare_1796191336468.webp',
      imageAlt: 'Sample concept skincare campaign visual showing amber and matte black botanical serum bottles on dark stone',
      adHeadline: 'Barrier Care Without Heavy Fillers',
      adSubcopy: 'Cold-pressed botanical lipids formulated for sensitive skin routines.',
      adCta: 'Explore Formula'
    },
    {
      id: 'concept-fashion',
      conceptName: 'Kestrel Atelier — Autumn Outerwear Drop',
      category: 'Fashion',
      sampleLabel: 'Sample Concept · Fashion',
      platformFocus: ['Instagram Reels', 'Google Shopping'],
      formatType: 'Editorial Lookbook & Dynamic Catalog',
      objective: 'Build seasonal desirability for tailored outerwear while capturing high-intent brand and category search traffic.',
      creativeDirection: 'High-contrast crimson rim lighting against charcoal studio backdrops, highlighting drape, stitching, and silhouette.',
      image: './assets/images/portfolio_fashion_editorial_1796191336428.webp',
      imageAlt: 'Sample concept fashion campaign photograph showing tailored dark wool overcoat under dramatic crimson studio lighting',
      adHeadline: 'Tailored Wool. Built for Wet Cities.',
      adSubcopy: 'Autumn/Winter structured outerwear crafted in small batches.',
      adCta: 'View Collection'
    },
    {
      id: 'concept-realestate',
      conceptName: 'Stoneridge Residences — Coastal Villa Showcase',
      category: 'Real Estate',
      sampleLabel: 'Sample Concept · Real Estate',
      platformFocus: ['Google Search', 'Display & YouTube'],
      formatType: 'Twilight Architectural Hero & Private Viewing Funnel',
      objective: 'Attract qualified private-viewing inquiries for architectural luxury residences through geographic and intent filtering.',
      creativeDirection: 'Twilight architectural photography balancing warm interior glow with crisp floorplan specification overlays.',
      image: './assets/images/portfolio_realestate_arch_1796191337050.webp',
      imageAlt: 'Sample concept real estate campaign visual showing cantilevered modern villa at twilight',
      adHeadline: 'Cantilevered Coastal Architecture',
      adSubcopy: 'Private twilight viewings by appointment. Request architectural dossier.',
      adCta: 'Request Dossier'
    },
    {
      id: 'concept-ecommerce',
      conceptName: 'Veloce Carry — Modular Everyday Gear',
      category: 'E-commerce',
      sampleLabel: 'Sample Concept · E-commerce',
      platformFocus: ['Google Shopping', 'Meta Ads'],
      formatType: 'Studio Display & Feature Comparison Grid',
      objective: 'Differentiate weatherproof modular commuter bags using side-by-side capacity breakdowns and Shopping feed clarity.',
      creativeDirection: 'Calibrated studio screen mockups paired with clean tabular capacity specs and clear durability messaging.',
      image: './assets/images/hero_campaign_studio_1796191335211.webp',
      imageAlt: 'Sample concept e-commerce campaign screen displayed in creative studio environment',
      adHeadline: 'One Pack. Workday to Weekend.',
      adSubcopy: 'Ballistic weave, weather-sealed zips, and dedicated 16-inch studio sleeve.',
      adCta: 'Shop Modular Series'
    },
    {
      id: 'concept-education',
      conceptName: 'Northbridge Academy — Cohort Enrollment',
      category: 'Education',
      sampleLabel: 'Sample Concept · Education',
      platformFocus: ['Google Search', 'LinkedIn & YouTube'],
      formatType: 'Curriculum Breakdown & Syllabus Lead Funnel',
      objective: 'Connect career-advancing professionals with accredited evening technical cohorts through transparent syllabus previews.',
      creativeDirection: 'Editorial typography system emphasizing cohort timelines, instructor credentials, and clear tuition transparency.',
      imageAlt: 'Typographic education campaign concept preview for Northbridge Academy',
      adHeadline: 'Applied Data Engineering Cohort',
      adSubcopy: '12-week live evening curriculum built around real architecture reviews.',
      adCta: 'Download Syllabus'
    },
    {
      id: 'concept-local',
      conceptName: 'Hearth & Grain — Neighborhood Roastery & Bakery',
      category: 'Local Business',
      sampleLabel: 'Sample Concept · Local Business',
      platformFocus: ['Google Local Search', 'Instagram Stories'],
      formatType: 'Geo-Fenced Foot Traffic & Catering Campaign',
      objective: 'Drive morning neighborhood foot traffic and corporate breakfast catering bookings within a 5-mile radius.',
      creativeDirection: 'Warm documentary framing paired with crisp distance-aware callouts and one-tap menu previews.',
      image: './assets/images/blog_creative_studio_1796191336867.webp',
      imageAlt: 'Sample concept local business creative direction storyboard and studio composition',
      adHeadline: 'Small-Batch Roasts & Morning Catering',
      adSubcopy: 'Freshly baked sourdough boxes delivered before 8:30 AM for local offices.',
      adCta: 'View Catering Menu'
    },
    {
      id: 'concept-b2b',
      conceptName: 'Halcyon Advisory — Mid-Market CFO Practice',
      category: 'Professional Services',
      sampleLabel: 'Sample Concept · Professional Services',
      platformFocus: ['LinkedIn ABM', 'Google Search'],
      formatType: 'Executive Document Carousel & Diagnostic Brief',
      objective: 'Start qualified discovery conversations with Series B–C founders needing fractional treasury and audit readiness.',
      creativeDirection: 'Restrained editorial monochrome and burgundy grid showcasing structured diagnostic frameworks without hype.',
      image: './assets/images/about_agency_war_room_1796191335814.webp',
      imageAlt: 'Sample concept B2B professional services strategy review session',
      adHeadline: 'Audit-Ready Financial Controls',
      adSubcopy: 'Read the 2026 cash-flow governance checklist for scaling leadership teams.',
      adCta: 'Read Briefing'
    }
  ];

  /* =========================================================
     4. DATA: TESTIMONIALS (Illustrative Demo Content)
     ========================================================= */
  var TESTIMONIALS = [
    {
      id: 'demo-1',
      clientName: 'Elena Vance (Sample Profile)',
      role: 'VP of Brand Growth',
      companyName: 'Terra Botanics Studio (Demo)',
      industry: 'Beauty & Skincare E-commerce',
      quote: 'AD FARMS rebuilt our paid social creative workflow from disconnected one-off graphics into a disciplined testing calendar. Our team finally knew which visual hooks held attention and why.',
      rating: 5,
      initials: 'EV',
      demoNotice: 'Illustrative Demo Content'
    },
    {
      id: 'demo-2',
      clientName: 'Marcus Sterling (Sample Profile)',
      role: 'Managing Director',
      companyName: 'Halcyon Advisory Group (Demo)',
      industry: 'B2B Professional Services',
      quote: 'Instead of chasing cheap clicks, they restructured our LinkedIn and Search targeting around actual buying-committee titles. Every reporting call focused on lead quality and pipeline clarity.',
      rating: 5,
      initials: 'MS',
      demoNotice: 'Illustrative Demo Content'
    },
    {
      id: 'demo-3',
      clientName: 'Nadia Al-Mansoor (Sample Profile)',
      role: 'Head of Digital Commerce',
      companyName: 'Kestrel Atelier (Demo)',
      industry: 'Fashion & Apparel',
      quote: 'Their art direction bridged the gap between editorial fashion photography and direct-response clarity. Our Shopping feeds and Reels campaigns finally spoke the same visual language.',
      rating: 5,
      initials: 'NA',
      demoNotice: 'Illustrative Demo Content'
    },
    {
      id: 'demo-4',
      clientName: 'David Park (Sample Profile)',
      role: 'Director of Admissions',
      companyName: 'Northbridge Academy (Demo)',
      industry: 'Education & Training',
      quote: 'What stood out was transparency. We saw every search term exclusion, every creative iteration, and clear attribution notes without inflated vanity metrics.',
      rating: 5,
      initials: 'DP',
      demoNotice: 'Illustrative Demo Content'
    }
  ];

  /* =========================================================
     5. DATA: BLOG ARTICLES (5 Complete Long-Form Guides)
     ========================================================= */
  var BLOG_ARTICLES = [
    {
      slug: 'google-ads-vs-meta-ads-choosing-the-right-platform',
      title: 'Google Ads vs Meta Ads: Choosing the Right Advertising Platform for Your Business',
      metaDescription: 'Compare Google Ads and Meta Ads across buyer intent, creative demands, budget allocation, and full-funnel growth strategy for modern businesses.',
      category: 'Channel Strategy',
      readingTime: '7 min read',
      authorPlaceholder: 'AD FARMS Strategy Desk (Sample Author)',
      authorRolePlaceholder: 'Performance Media Planning',
      datePlaceholder: 'Sample Date · November 2026',
      heroImage: './assets/images/hero_campaign_studio_1796191335211.webp',
      heroImageAlt: 'Media strategists reviewing search and paid social campaign architecture in a dark creative studio',
      secondaryImage: './assets/images/portfolio_ecommerce_skincare_1796191336468.webp',
      secondaryImageAlt: 'Studio skincare campaign photography built for Meta Ads and Google Shopping feeds',
      excerpt: 'Should your next advertising dollar capture active search demand on Google or create new buyer desire on Instagram and Facebook? Here is the practical decision framework.',
      introduction: [
        'One of the earliest questions leadership teams ask when planning paid acquisition is whether to prioritize Google Ads or Meta Ads. Treating the two platforms as mutually exclusive rivals often leads to stalled growth, because each network intervenes at a fundamentally different moment in the buyer journey.',
        'Google Ads operates primarily as an intent-capture engine: prospects arrive with an explicit question, comparison, or purchase requirement already typed into a search bar. Meta Ads—spanning Facebook, Instagram, and Messenger—operates as a demand-creation engine, placing compelling visual narratives in front of qualified audiences before they ever start searching.'
      ],
      keyTakeaways: [
        'Google Ads excels at capturing existing commercial demand when buyers actively search for solutions, categories, or local providers.',
        'Meta Ads excels at visual storytelling, introducing unfamiliar products, and scaling demand through creative-led audience discovery.',
        'Your creative production capacity often determines Meta performance, whereas keyword governance and landing-page relevance govern Google efficiency.',
        'The strongest growth programs connect both channels—using Meta to seed demand and Google Search plus remarketing to harvest high-intent conversions.'
      ],
      sections: [
        {
          id: 'understanding-intent-vs-discovery',
          level: 'h2',
          heading: '1. Understanding Intent Capture vs. Demand Creation',
          paragraphs: [
            'Every paid acquisition decision begins with buyer awareness. When a facility manager searches for emergency commercial HVAC repair or a finance director researches enterprise expense software, the problem is already urgent. Google Search and Shopping place your offer directly in the path of that urgency.',
            'By contrast, very few consumers wake up typing the name of a newly launched ergonomic chair, a boutique skincare formulation, or a specialized online cohort they have never heard of. Meta platforms allow brands to interrupt routine scrolling with vivid demonstrations, founder stories, and visual proof that spark desire from scratch.'
          ]
        },
        {
          id: 'how-google-ads-captures-active-demand',
          level: 'h3',
          heading: 'How Google Ads Captures Active Commercial Demand',
          paragraphs: [
            'Search campaigns rely on matching ad headlines and landing pages tightly to commercial keyword clusters. Precision matters: separating informational research queries from ready-to-buy phrases prevents budgets from draining on casual browsers.',
            'For e-commerce catalogs, Google Shopping adds visual price and product comparison directly in search results, making feed accuracy and competitive merchandising just as decisive as bid management.'
          ],
          internalLink: { label: 'Explore our Google Ads service architecture', to: '#/services/google-ads' }
        },
        {
          id: 'how-meta-ads-builds-new-demand',
          level: 'h3',
          heading: 'How Meta Ads Creates Visual Desire in Feeds',
          paragraphs: [
            'Modern Meta delivery relies heavily on algorithmic pattern recognition driven by your creative assets. Rather than micromanaging dozens of narrow interest stacks, top-performing accounts feed the system distinct creative angles—each speaking to a specific pain point, use case, or aesthetic identity.',
            'When an ad earns strong three-second hold rates and outbound clicks from a defined segment, Meta automatically expands delivery to similar profiles across Instagram Reels, Stories, and Facebook Feeds.'
          ],
          internalLink: { label: 'See how AD FARMS structures Meta Ads testing', to: '#/services/meta-ads' }
        },
        {
          id: 'creative-requirements-and-production-cadence',
          level: 'h2',
          heading: '2. Creative Demands and Production Velocity',
          paragraphs: [
            'A practical differentiator between the two platforms is how quickly assets experience fatigue. Well-structured Google Search ads can remain effective for months with periodic headline refinement because the searcher changes every day while the query remains stable.',
            'Meta placements demand consistent creative renewal. Repeated exposure to the same static banner or video hook drives frequency higher and engagement lower. Businesses planning to scale on Meta need a repeatable pipeline for fresh hooks, studio photography, UGC demonstrations, and comparison graphics.'
          ]
        },
        {
          id: 'landing-page-experience-differences',
          level: 'h2',
          heading: '3. Landing Page Expectations Across Both Platforms',
          paragraphs: [
            'Visitors arriving from Google Search expect immediate confirmation that you solve their exact query. Stripped-back service pages with clear scope, pricing context or consultation steps, and zero friction outperform generic homepages.',
            'Meta traffic is typically colder and more exploratory. Sending an Instagram click straight to a dense enterprise spec sheet without storytelling context creates bounce. Dedicated advertorials, interactive product explainers, or visual lookbook landing pages bridge the curiosity gap gracefully.'
          ]
        },
        {
          id: 'budget-considerations-for-focused-teams',
          level: 'h2',
          heading: '4. Allocating Budgets Without Spreading Too Thin',
          paragraphs: [
            'Dividing a modest monthly budget evenly across six campaign types on two networks usually starves both algorithms of sufficient conversion signals. Focused allocation wins early.',
            'As a practical guideline, service businesses with urgent local or B2B search volume often establish baseline lead flow on Google Search first, then layer Meta retargeting and demand generation. Visually expressive consumer products or new category creators frequently start with Meta creative testing while running branded and high-intent Google Shopping.'
          ]
        },
        {
          id: 'measuring-true-contribution-not-just-last-click',
          level: 'h2',
          heading: '5. Attribution Reality: Why Last-Click Misleads Teams',
          paragraphs: [
            'Relying strictly on last-click reporting systematically undervalues Meta and YouTube while over-crediting branded Google Search. A customer may discover a brand via an Instagram Reel on Tuesday, research reviews on Thursday, and search the brand name on Google Friday morning.',
            'Healthy measurement pairs platform-level conversion APIs with blended business metrics—such as Marketing Efficiency Ratio (MER), branded search volume growth, and post-purchase customer surveys.'
          ]
        },
        {
          id: 'b2b-vs-ecommerce-platform-fit',
          level: 'h2',
          heading: '6. Industry Fit: E-commerce, Local Services, and B2B',
          paragraphs: ['Different business models naturally lean toward different entry points:'],
          bulletPoints: [
            'Urgent Home, Medical & Legal Services: Google Search and Local intent campaigns usually provide the fastest path to qualified calls.',
            'Apparel, Skincare & Lifestyle E-commerce: Meta Ads paired with Google Shopping creates visual discovery plus purchase capture.',
            'High-Ticket B2B & Consulting: Google Search captures active solution seekers while Meta and LinkedIn nurture buying committees over longer cycles.'
          ]
        },
        {
          id: 'combining-google-and-meta-into-one-system',
          level: 'h2',
          heading: '7. Combining Google and Meta Into One Unified Growth Loop',
          paragraphs: [
            'When Google and Meta operate under shared creative insights, performance compounds. Language from winning Meta ad headlines informs Google Responsive Search headlines; top-converting Google search queries reveal new buyer objections for Meta video scripts.',
            'Instead of running two siloed vendor reports, unify both channels around a single customer acquisition narrative and shared conversion hygiene.'
          ]
        },
        {
          id: 'checklist-before-launching-either-channel',
          level: 'h2',
          heading: '8. Pre-Launch Readiness Checklist',
          paragraphs: [
            'Before activating spend on either platform, verify that server-side or enhanced conversion tracking fires cleanly, UTM naming conventions are standardized across teams, and dedicated landing pages load rapidly on mobile connections.'
          ]
        },
        {
          id: 'next-steps-with-ad-farms',
          level: 'h2',
          heading: '9. Building Your Platform Roadmap',
          paragraphs: [
            'Choosing between Google Ads and Meta Ads is rarely permanent—it is a sequencing question dictated by product novelty, search demand, and creative capacity. Auditing where your audience already searches versus where they discover new ideas clarifies the smartest starting point.'
          ],
          internalLink: { label: 'Request a tailored channel plan via our Inquiry Form', to: '#/contact' }
        }
      ],
      relatedServiceSlugs: ['google-ads', 'meta-ads', 'creative-display-advertising']
    },
    {
      slug: 'how-performance-marketing-generates-qualified-leads',
      title: 'How Performance Marketing Helps Businesses Generate More Qualified Leads',
      metaDescription: 'Learn how disciplined targeting, qualification copy, CRM feedback loops, and conversion-focused landing architecture turn paid clicks into sales-ready leads.',
      category: 'Lead Generation',
      readingTime: '6 min read',
      authorPlaceholder: 'AD FARMS Strategy Desk (Sample Author)',
      authorRolePlaceholder: 'B2B & Lead Architecture',
      datePlaceholder: 'Sample Date · November 2026',
      heroImage: './assets/images/about_agency_war_room_1796191335814.webp',
      heroImageAlt: 'Advertising leadership team auditing B2B lead generation funnels and qualification workflows',
      secondaryImage: './assets/images/portfolio_realestate_arch_1796191337050.webp',
      secondaryImageAlt: 'Architectural residence campaign designed for high-intent private viewing lead capture',
      excerpt: 'Generating cheap form fills is easy; generating conversations that sales teams actually want to pursue requires disciplined filtering across ads, landing pages, and CRM signals.',
      introduction: [
        'Many lead generation campaigns fail quietly even when dashboard reports appear busy. Cost per lead drops, form counts climb, yet sales representatives spend hours chasing unqualified contacts who never recall submitting their details or lack budget and authority.',
        'True performance marketing optimizes beyond raw lead volume. By engineering intentional friction, transparent positioning, and closed-loop CRM signals, advertising becomes a reliable filter for genuine commercial opportunities.'
      ],
      keyTakeaways: [
        'Optimizing strictly for the lowest cost per lead frequently pushes ad algorithms toward low-intent clickers.',
        'Transparent ad copy—naming target industries, minimums, or scope—pre-qualifies prospects before they ever click.',
        'Connecting offline CRM conversion stages back to ad platforms trains bidding systems to find buyers, not just form-fillers.',
        'Landing pages must answer core trust questions clearly rather than hiding behind vague marketing slogans.'
      ],
      sections: [
        {
          id: 'the-trap-of-cheap-lead-volume',
          level: 'h2',
          heading: '1. Why Optimizing for Cheap Leads Breaks Sales Pipelines',
          paragraphs: [
            'Ad algorithms follow instructions literally. If you instruct an ad network to maximize form submissions with zero qualification signal, the algorithm rapidly locates users with a habit of tapping instant forms impulsively.',
            'Those contacts rarely answer follow-up calls, eroding sales morale and distorting true customer acquisition cost. Shifting success metrics from raw Cost Per Lead (CPL) to Cost Per Qualified Opportunity aligns marketing and revenue teams immediately.'
          ]
        },
        {
          id: 'pre-qualifying-inside-ad-copy',
          level: 'h2',
          heading: '2. Pre-Qualifying Buyers Before the Click',
          paragraphs: [
            'Effective advertising acts as both magnet and filter. Instead of broad claims like "Grow Your Business Fast," disciplined ad copy states clearly who the offer serves, what problem it addresses, and what readiness looks like.',
            'Including clear context—such as "Built for Multi-Location Dental Groups" or "Enterprise Compliance Audits for Teams of 50+"—intentionally discourages mismatched clicks so media spend concentrates on ideal prospects.'
          ]
        },
        {
          id: 'keyword-and-audience-filtering',
          level: 'h3',
          heading: 'Search Negative Lists and B2B Role Exclusions',
          paragraphs: [
            'On search platforms, aggressive negative keyword management blocks student research, job seekers, DIY tutorials, and free-tool queries. On B2B networks like LinkedIn, excluding entry-level titles, unrelated functions, and micro-companies preserves budget for genuine decision-makers.'
          ],
          internalLink: { label: 'Explore LinkedIn & B2B Ads architecture', to: '#/services/linkedin-b2b-ads' }
        },
        {
          id: 'designing-high-signal-landing-pages',
          level: 'h2',
          heading: '3. Landing Page Architecture That Builds Conviction',
          paragraphs: [
            'Once a qualified prospect clicks, the landing page has seconds to prove relevance and credibility. Cluttered navigation menus, generic stock banners, and unexplained form fields create hesitation.',
            'Strong lead pages pair a clear headline matching the ad promise with structured deliverables, transparent process expectations, and concise proof points right next to the inquiry form.'
          ]
        },
        {
          id: 'balancing-form-friction-wisely',
          level: 'h3',
          heading: 'Using Constructive Friction in Lead Forms',
          paragraphs: [
            'Adding two or three thoughtful qualifying fields—such as company website, service category, or project timeline—slightly reduces raw submission count while dramatically elevating lead quality. Serious buyers welcome relevant intake questions because they signal a tailored consultation rather than a generic sales blast.'
          ]
        },
        {
          id: 'instant-forms-vs-dedicated-web-funnels',
          level: 'h2',
          heading: '4. Native Instant Forms vs. Website Landing Pages',
          paragraphs: [
            'Meta and LinkedIn native lead forms reduce mobile loading drop-off by pre-filling contact details. However, without custom qualifying questions or a confirmation redirect, prospects sometimes submit too effortlessly.',
            'Testing native forms with high-intent conditional logic against fast mobile landing pages reveals which path delivers stronger show-up and close rates for your specific sales team.'
          ]
        },
        {
          id: 'crm-feedback-and-offline-conversion-tracking',
          level: 'h2',
          heading: '5. Closing the Loop With Offline Conversion Imports',
          paragraphs: [
            'The single highest-leverage upgrade in modern lead generation is feeding CRM milestone events—such as "Qualified Discovery Booked" or "Proposal Sent"—back into Google Ads and Meta Conversions API.',
            'Once ad platforms observe which campaigns and creative angles generate real sales meetings rather than dead contacts, automated bidding shifts decisively toward higher-value prospects.'
          ]
        },
        {
          id: 'speed-to-lead-and-follow-up-experience',
          level: 'h2',
          heading: '6. Speed-to-Lead and Post-Submission Clarity',
          paragraphs: [
            'Even the finest advertising campaign loses momentum if inquiries wait forty-eight hours for a generic reply. Automated confirmation messages setting clear response windows, optional calendar scheduling, and relevant briefing resources keep buyer engagement warm while sales prepares.'
          ]
        },
        {
          id: 'multi-touch-nurturing-for-considered-purchases',
          level: 'h2',
          heading: '7. Retargeting Committees During Long Evaluations',
          paragraphs: [
            'High-consideration B2B and specialized consumer purchases rarely conclude on visit one. Structured retargeting delivers educational walkthroughs, implementation timelines, and common FAQ answers while prospects consult internal stakeholders.'
          ],
          internalLink: { label: 'See our Creative & Display retargeting approach', to: '#/services/creative-display-advertising' }
        },
        {
          id: 'auditing-lead-quality-weekly',
          level: 'h2',
          heading: '8. Weekly Lead Quality Reviews Between Marketing and Sales',
          paragraphs: [
            'Performance teams and sales leaders should review sample lead transcripts and disqualification reasons every week. Patterns in sales feedback immediately inform tighter ad copy, sharper audience exclusions, and smarter qualification fields.'
          ]
        },
        {
          id: 'building-a-predictable-pipeline',
          level: 'h2',
          heading: '9. Turning Paid Media Into a Predictable Pipeline Engine',
          paragraphs: [
            'Qualified lead generation is an engineering discipline combining clear positioning, honest filtering, responsive web design, and disciplined CRM attribution. When every layer works in concert, businesses gain reliable control over pipeline growth.'
          ],
          internalLink: { label: 'Start structuring your lead generation campaign', to: '#/contact' }
        }
      ],
      relatedServiceSlugs: ['linkedin-b2b-ads', 'google-ads', 'meta-ads']
    },
    {
      slug: 'psychology-of-high-converting-advertising-creatives',
      title: 'The Psychology of High-Converting Advertising Creatives',
      metaDescription: 'Discover how visual hierarchy, pattern interruption, clarity over cleverness, and buyer objection framing create ads that hold attention and drive action.',
      category: 'Creative Strategy',
      readingTime: '8 min read',
      authorPlaceholder: 'AD FARMS Creative Direction (Sample Author)',
      authorRolePlaceholder: 'Brand & Visual Systems',
      datePlaceholder: 'Sample Date · November 2026',
      heroImage: './assets/images/blog_creative_studio_1796191336867.webp',
      heroImageAlt: 'Art director overhead table with storyboards, camera prime lens, color calibration deck, and digital tablet',
      secondaryImage: './assets/images/portfolio_fashion_editorial_1796191336428.webp',
      secondaryImageAlt: 'High-contrast fashion outerwear advertisement framed with directional crimson rim lighting',
      excerpt: 'In modern algorithmic ad auctions, creative is the primary targeting lever. Understand the cognitive triggers that earn attention in the first two seconds and sustain persuasion through the click.',
      introduction: [
        'People do not open social feeds or read digital publications looking for advertisements. They arrive seeking connection, entertainment, or answers—and they scroll past anything that looks like predictable corporate clutter in milliseconds.',
        'High-converting advertising creatives respect human attention spans while speaking directly to real desires, anxieties, and buying triggers. Great art direction is never decoration; it is applied buyer psychology.'
      ],
      keyTakeaways: [
        'Clarity consistently outperforms abstract cleverness in fast-moving mobile feeds.',
        'The first 1.5 to 2 seconds determine whether your core message ever gets heard.',
        'Visual contrast and tactile specificity establish credibility faster than superlative adjectives.',
        'Great ad suites address distinct psychological stages: problem recognition, solution proof, and risk removal.'
      ],
      sections: [
        {
          id: 'cognitive-load-and-the-half-second-scan',
          level: 'h2',
          heading: '1. Cognitive Load and the Half-Second Feed Scan',
          paragraphs: [
            'The human visual cortex evaluates layout complexity before conscious reading begins. If a static graphic packs four competing slogans, tiny badges, and low-contrast gradients onto a smartphone screen, the brain skips it automatically to conserve energy.',
            'Disciplined creatives enforce one focal visual subject, one crisp headline, and unmistakable figure-ground contrast so the core idea registers effortlessly.'
          ]
        },
        {
          id: 'pattern-interruption-without-gimmicks',
          level: 'h2',
          heading: '2. Pattern Interruption Without Cheap Clickbait',
          paragraphs: [
            'Winning hooks disrupt autopilot scrolling without alienating brand trust. Unexpected camera angles, tactile close-ups, bold typographic statements, or a candid question spoken directly to camera create natural curiosity.',
            'The critical rule is relevance: the opening hook must connect organically to the product value proposition within three seconds, or viewers feel misled and abandon the frame.'
          ],
          internalLink: { label: 'Explore TikTok & Short Video creative testing', to: '#/services/tiktok-short-video-ads' }
        },
        {
          id: 'specificity-builds-instant-credibility',
          level: 'h2',
          heading: '3. Why Specificity Outperforms Vague Superlatives',
          paragraphs: [
            'Phrases like "World-Class Quality" or "Best-in-Class Performance" trigger immediate skepticism because every competitor uses identical language. Concrete visual and verbal specifics anchor trust.',
            'Showing stitched leather seams under studio lighting, explaining exact ingredient concentrations, or contrasting a four-step manual task against a single automated workflow lets buyers conclude quality for themselves.'
          ]
        },
        {
          id: 'framing-loss-aversion-and-desire',
          level: 'h3',
          heading: 'Balancing Aspiration With Friction Removal',
          paragraphs: [
            'Buyers act either to gain a desirable outcome or to stop an ongoing frustration. Testing both emotional frames—aspirational transformation versus eliminating daily friction—often uncovers which motive drives stronger action for a given category.'
          ]
        },
        {
          id: 'visual-hierarchy-for-sound-off-viewing',
          level: 'h2',
          heading: '4. Designing for Sound-Off Mobile Consumption',
          paragraphs: [
            'A substantial share of feed video begins playing silently. Creatives that rely solely on spoken narration without crisp visual storytelling and readable captions lose viewers before the first sentence finishes.',
            'Every video frame should communicate cleanly on mute, using rhythmic edits, visual demonstrations, and legible typography positioned safely outside platform UI overlays.'
          ]
        },
        {
          id: 'editorial-craft-meets-direct-response',
          level: 'h2',
          heading: '5. Bridging Brand Craft and Direct-Response Urgency',
          paragraphs: [
            'Too many brands assume they must choose between refined brand aesthetics and aggressive direct-response performance. In reality, cheap-looking templates erode perceived product value, especially in premium retail, architecture, and B2B advisory.',
            'Elevated typography, intentional negative space, and cohesive lighting elevate perceived authority while still guiding the eye cleanly toward a decisive call to action.'
          ],
          internalLink: { label: 'See AD FARMS Creative & Display capabilities', to: '#/services/creative-display-advertising' }
        },
        {
          id: 'addressing-skepticism-inside-the-creative',
          level: 'h2',
          heading: '6. Naming Buyer Objections Before They Stall the Click',
          paragraphs: [
            'Every product carries predictable hesitation: "Will this fit my skin tone?", "How long does onboarding actually take?", or "Is this durable in heavy rain?"',
            'Devoting dedicated carousel cards or video beats to answering those exact doubts directly inside the ad transforms skeptical scrollers into confident landing-page visitors.'
          ]
        },
        {
          id: 'modular-creative-testing-methodology',
          level: 'h2',
          heading: '7. Modular Testing: Isolating What Actually Moved the Needle',
          paragraphs: [
            'When an ad underperforms, guessing whether the problem was the product angle, the opening visual, or the headline wastes production budget. Modular creative frameworks keep core body segments consistent while testing distinct opening hooks and headline frames.',
            'This scientific iteration reveals genuine psychological insights about what your audience cares about most.'
          ]
        },
        {
          id: 'color-contrast-and-emotional-tone',
          level: 'h2',
          heading: '8. Color Contrast, Lighting, and Emotional Pacing',
          paragraphs: [
            'Lighting and palette establish emotional positioning instantaneously. Deep obsidian shadows with focused rim highlights convey precision and luxury; crisp daylight documentary scenes convey everyday practicality and warmth. Matching visual temperature to buyer expectation deepens trust.'
          ]
        },
        {
          id: 'creative-feedback-loop-with-media-data',
          level: 'h2',
          heading: '9. Turning Media Telemetry Into Better Creative Briefs',
          paragraphs: [
            'Thumb-stop rate, hold rate, and click-through rate are diagnostic clues—not cold spreadsheets. Low hold rates signal weak mid-video pacing; high clicks paired with low landing conversions signal a mismatch between ad promise and landing experience.'
          ]
        },
        {
          id: 'closing-perspective-on-creative-craft',
          level: 'h2',
          heading: '10. Making Every Impression Count',
          paragraphs: [
            'Algorithms distribute impressions, but human craft earns conviction. Investing in thoughtful creative psychology turns paid media from an escalating expense into a compounding brand asset.'
          ],
          internalLink: { label: 'Collaborate with our creative strategy team', to: '#/contact' }
        }
      ],
      relatedServiceSlugs: ['creative-display-advertising', 'meta-ads', 'tiktok-short-video-ads']
    },
    {
      slug: 'future-of-ai-advertising-chatgpt-and-emerging-platforms',
      title: 'The Future of AI Advertising: Understanding ChatGPT and Emerging Ad Platforms',
      metaDescription: 'A grounded guide to conversational discovery, currently available AI search placements, ChatGPT ad ecosystem developments, and practical readiness steps.',
      category: 'AI & Emerging Media',
      readingTime: '7 min read',
      authorPlaceholder: 'AD FARMS Research Desk (Sample Author)',
      authorRolePlaceholder: 'Emerging Media & AI Strategy',
      datePlaceholder: 'Sample Date · November 2026',
      heroImage: './assets/images/hero_campaign_studio_1796191335211.webp',
      heroImageAlt: 'Digital media strategists evaluating emerging conversational AI search and advertising ecosystems',
      secondaryImage: './assets/images/about_agency_war_room_1796191335814.webp',
      secondaryImageAlt: 'Research team mapping conversational discovery journeys and brand entity clarity',
      excerpt: 'Buyer discovery is shifting from fragmented keyword fragments to rich conversational questions. Here is how to separate real, active AI ad placements from hype—and prepare your brand responsibly.',
      introduction: [
        'Few topics in digital marketing generate as much speculation—or as many exaggerated claims—as advertising inside AI assistants like ChatGPT. Forward-thinking brands want to stay ahead of shifting consumer discovery habits without chasing imaginary self-serve ad buttons or unverified promises.',
        'Understanding the future of AI advertising requires clear realism: distinguishing currently available AI-assisted search and sponsored-answer placements from emerging conversational formats still evolving across major platforms.'
      ],
      keyTakeaways: [
        'Conversational queries are longer, richer, and more comparative than traditional 2–3 word search keywords.',
        'Currently available AI advertising includes Microsoft Copilot Search placements, Google AI-integrated Search campaigns, and select answer-engine sponsorship pilots.',
        'ChatGPT and conversational assistant monetization models continue to evolve—brands should prepare structured data and clear positioning without relying on unverified claims.',
        'AI-assisted creative ideation accelerates testing velocity when guided by strict human brand judgment.'
      ],
      sections: [
        {
          id: 'how-conversational-discovery-changes-search',
          level: 'h2',
          heading: '1. How Conversational Discovery Changes Buyer Research',
          paragraphs: [
            'For two decades, consumers translated complex needs into shorthand fragments like "CRM small team pricing." Today, buyers ask full-context prompts: "Compare lightweight B2B CRMs with automated email syncing for a twelve-person consulting firm under $600 a month."',
            'This shift compresses top-of-funnel browsing and comparison reading into a single interactive dialogue—meaning brands need clear, verifiable positioning rather than vague buzzwords.'
          ]
        },
        {
          id: 'currently-available-ai-ad-placements',
          level: 'h2',
          heading: '2. What AI Advertising Opportunities Exist Today',
          paragraphs: [
            'Brands do not need to wait passively for future ecosystems to participate in AI-assisted discovery. Several live environments already connect paid media with conversational and synthesized search experiences:'
          ],
          bulletPoints: [
            'Microsoft Advertising & Copilot Search: Ads integrated alongside conversational search responses and multi-turn Bing/Copilot exploration.',
            'Google Search & AI Overviews Adjacency: High-intent Search and Shopping campaigns positioned directly within AI-assisted query journeys.',
            'Answer-Engine & Publisher Sponsorship Programs: Emerging sponsored follow-up questions and verified brand citations on select AI search platforms.'
          ],
          internalLink: { label: 'Review our ChatGPT & AI Advertising framework', to: '#/services/chatgpt-ai-advertising' }
        },
        {
          id: 'separating-emerging-platforms-from-hype',
          level: 'h2',
          heading: '3. Separating Emerging Platforms From Unsupported Claims',
          paragraphs: [
            'Responsible agencies never promise guaranteed ad placements inside closed conversational interfaces where self-serve buying tools do not yet exist. Platform monetization models—balancing user trust, transparent sponsorship labeling, and citation integrity—are still maturing.',
            'AD FARMS tracks official platform announcements and beta eligibility closely so clients move swiftly as verified placements open, without ever misrepresenting experimental ecosystems.'
          ]
        },
        {
          id: 'preparing-brand-entities-and-structured-data',
          level: 'h2',
          heading: '4. Entity Clarity and Structured Feeds for AI Retrieval',
          paragraphs: [
            'Whether a buyer encounters your business through an organic AI citation or a future sponsored assistant recommendation, clarity wins. AI systems parse structured product specifications, pricing tiers, verified reviews, and comparison documentation.',
            'Auditing Merchant Center feeds, Schema.org markup, and clear plain-language FAQ pages ensures both algorithms and human buyers grasp exactly who you serve.'
          ]
        },
        {
          id: 'writing-ad-copy-for-long-context-intent',
          level: 'h3',
          heading: 'Adapting Ad Messaging to Nuanced Prompts',
          paragraphs: [
            'Generic catchphrases feel jarring alongside nuanced conversational answers. High-performing copy inside AI-assisted placements adopts an informative, transparent tone—highlighting eligibility, specs, and direct next steps cleanly.'
          ]
        },
        {
          id: 'ai-assisted-creative-production-workflows',
          level: 'h2',
          heading: '5. AI-Assisted Creative Strategy vs. Automated Slop',
          paragraphs: [
            'Inside creative workflows, AI tools help strategists synthesize customer review themes, map objection angles, and prototype early storyboard concepts rapidly. However, publishing unedited synthetic visuals damages brand credibility fast.',
            'At AD FARMS, human creative directors govern taste, art direction, brand truth, and visual craft while using analytical tooling to accelerate research.'
          ]
        },
        {
          id: 'attribution-challenges-in-zero-click-journeys',
          level: 'h2',
          heading: '6. Measuring Influence in Zero-Click Research Journeys',
          paragraphs: [
            'When buyers evaluate brands inside conversational summaries before visiting a website directly, traditional click-path attribution captures fewer early touches. Tracking direct traffic lift, branded search queries, and self-reported "How did you hear about us?" insights becomes indispensable.'
          ]
        },
        {
          id: 'brand-safety-and-disclosure-standards',
          level: 'h2',
          heading: '7. Brand Safety, Context Alignment, and Trust',
          paragraphs: [
            'Appearing inside conversational answers carries heightened reputational sensitivity. Clear sponsorship boundaries, accurate product claims, and careful exclusion controls protect long-term brand equity.'
          ]
        },
        {
          id: 'practical-90-day-ai-readiness-roadmap',
          level: 'h2',
          heading: '8. A Practical 90-Day AI Discovery Roadmap',
          paragraphs: [
            'Rather than overhauling budgets overnight, allocate a disciplined test-and-learn slice toward AI-assisted search inventory, audit structured product and service documentation, and test conversational landing pages tailored to high-intent comparison visitors.'
          ]
        },
        {
          id: 'staying-adaptable-without-speculation',
          level: 'h2',
          heading: '9. Staying Prepared as Conversational Media Matures',
          paragraphs: [
            'The core principles of persuasion remain constant even as interfaces evolve: reach the right buyer at a moment of genuine curiosity with an unmistakable, credible offer.'
          ],
          internalLink: { label: 'Discuss AI discovery readiness with our team', to: '#/contact' }
        }
      ],
      relatedServiceSlugs: ['chatgpt-ai-advertising', 'google-ads', 'linkedin-b2b-ads']
    },
    {
      slug: 'how-to-build-a-winning-multi-platform-advertising-strategy',
      title: 'How to Build a Winning Multi-Platform Advertising Strategy',
      metaDescription: 'Learn how to orchestrate Google Ads, Meta, TikTok, LinkedIn, and Display into a single cohesive growth architecture without wasted overlap.',
      category: 'Omnichannel Growth',
      readingTime: '7 min read',
      authorPlaceholder: 'AD FARMS Strategy Desk (Sample Author)',
      authorRolePlaceholder: 'Omnichannel Architecture',
      datePlaceholder: 'Sample Date · November 2026',
      heroImage: './assets/images/portfolio_realestate_arch_1796191337050.webp',
      heroImageAlt: 'Architectural showcase symbolizing structured multi-platform advertising systems',
      secondaryImage: './assets/images/blog_creative_studio_1796191336867.webp',
      secondaryImageAlt: 'Multi-format campaign storyboards and digital layouts organized on dark slate surface',
      excerpt: 'Running ads across multiple channels only compounds growth when each platform plays a distinct, coordinated role rather than competing for the same last-click credit.',
      introduction: [
        'Real buyer journeys rarely follow a straight line inside one app. A decision-maker might spot a short vertical video on LinkedIn or Instagram, read an editorial guide days later, compare options through Google Search, and convert only after seeing a calm retargeting reminder.',
        'Yet many businesses manage each advertising platform in isolation—with contradictory messaging, disconnected creative teams, and overlapping retargeting pools. A winning multi-platform strategy gives every channel a clear job inside one unified system.'
      ],
      keyTakeaways: [
        'Assign distinct funnel responsibilities to each channel instead of duplicating identical campaigns everywhere.',
        'Maintain cohesive brand identity while tailoring creative pacing and formats natively to each feed.',
        'Centralize naming conventions, UTM parameters, and blended efficiency metrics across all platforms.',
        'Scale sequentially: prove unit economics on one or two core channels before expanding footprint.'
      ],
      sections: [
        {
          id: 'assigning-clear-roles-to-each-channel',
          level: 'h2',
          heading: '1. Assigning Distinct Roles Across Your Media Mix',
          paragraphs: ['Multi-platform efficiency starts with clear role definitions. Every channel should justify its place in the budget by performing a distinct task:'],
          bulletPoints: [
            'Awareness & Demand Spark: TikTok, Instagram Reels, and YouTube Shorts introduce the brand story natively.',
            'Consideration & Social Proof: Meta Feeds, LinkedIn Document Ads, and Display units deepen product conviction.',
            'High-Intent Capture: Google Search, Shopping, and AI-assisted search capture buyers actively evaluating solutions.'
          ]
        },
        {
          id: 'sequencing-expansion-based-on-budget',
          level: 'h2',
          heading: '2. Why Sequential Expansion Beats Simultaneous Sprawl',
          paragraphs: [
            'Launching five platforms on day one with fragmented budgets prevents any single algorithm from gathering reliable conversion momentum. Instead, anchor performance on one primary acquisition engine and one capture/retargeting layer.',
            'Once creative winners and landing conversion rates stabilize, expand deliberately into adjacent channels using battle-tested messaging.'
          ]
        },
        {
          id: 'adapting-creative-natively-without-losing-brand-unity',
          level: 'h2',
          heading: '3. Native Format Adaptation With Shared Brand DNA',
          paragraphs: [
            'Cross-posting a widescreen corporate commercial directly onto TikTok rarely performs well, just as casual handheld clips can feel out of place in high-end programmatic display. Multi-platform craft means preserving consistent typography, color discipline, and core value propositions while adapting aspect ratios and pacing natively.'
          ],
          internalLink: { label: 'Explore our multi-format Creative & Display systems', to: '#/services/creative-display-advertising' }
        },
        {
          id: 'preventing-audience-overlap-and-retargeting-bloat',
          level: 'h2',
          heading: '4. Preventing Retargeting Overlap and Ad Fatigue',
          paragraphs: [
            'Without clean exclusion rules, a single site visitor can be bombarded simultaneously by Meta, Google Display, YouTube, and LinkedIn retargeting—burning goodwill and inflating frequency.',
            'Establish strict frequency caps, 7-to-30-day recency windows, and customer-list exclusions so existing buyers never waste prospecting impressions.'
          ]
        },
        {
          id: 'unified-utm-and-tracking-hygiene',
          level: 'h2',
          heading: '5. Unified Tracking Hygiene Across Networks',
          paragraphs: [
            'Clean multi-channel decisions depend on consistent data structure. Enforce standardized UTM taxonomy across every campaign, synchronize server-side conversion events across Google and Meta, and validate firing accuracy after every website update.'
          ]
        },
        {
          id: 'reading-blended-performance-signals',
          level: 'h2',
          heading: '6. Evaluating Blended Efficiency Alongside Channel Metrics',
          paragraphs: [
            'Platform ad managers naturally claim overlapping credit for shared conversions. Rather than adding up self-reported platform conversions—which often double-counts—pair channel diagnostics with blended business ratios comparing total ad spend against total qualified pipeline or new-customer revenue.'
          ]
        },
        {
          id: 'cross-pollination-between-search-and-social',
          level: 'h2',
          heading: '7. Cross-Pollinating Insights Across Teams',
          paragraphs: [
            'When search strategists and creative directors share weekly findings, performance accelerates across the entire account. High-converting Google search themes inspire fresh Meta and TikTok video scripts; viral short-video hooks reveal new messaging angles for landing-page hero headlines.'
          ],
          internalLink: { label: 'See how Google Ads and Meta Ads work together', to: '#/services/google-ads' }
        },
        {
          id: 'building-consistent-landing-experiences',
          level: 'h2',
          heading: '8. Synchronizing Ads With High-Converting Landing Pages',
          paragraphs: [
            'Multi-platform traffic deserves message-matched destinations. Sending LinkedIn executives, TikTok shoppers, and Google comparison searchers to identical generic pages leaves conversion potential on the table.'
          ]
        },
        {
          id: 'quarterly-budget-rebalancing-cadence',
          level: 'h2',
          heading: '9. Quarterly Rebalancing and Creative Refresh Cadence',
          paragraphs: [
            'Market seasonality, auction competition, and buyer habits shift continuously. Reviewing channel efficiency monthly and rebalancing creative plus media investment quarterly keeps budgets focused on highest marginal return.'
          ]
        },
        {
          id: 'architecting-your-omnichannel-engine',
          level: 'h2',
          heading: '10. Building a Cohesive Advertising System',
          paragraphs: [
            'Great multi-platform advertising feels effortless to the customer: wherever they encounter your brand, the story feels unmistakable, honest, and directly relevant to what they care about next.'
          ],
          internalLink: { label: 'Plan your multi-platform campaign with AD FARMS', to: '#/contact' }
        }
      ],
      relatedServiceSlugs: ['google-ads', 'meta-ads', 'tiktok-short-video-ads', 'linkedin-b2b-ads']
    }
  ];

  var PROCESS_STEPS = [
    { number: '01', title: 'Discover', icon: 'Compass', description: 'Understand the business, product, audience and goals.' },
    { number: '02', title: 'Strategize', icon: 'Map', description: 'Research competitors, define targeting and select advertising channels.' },
    { number: '03', title: 'Create', icon: 'Palette', description: 'Develop compelling ad creatives, copy and campaign assets.' },
    { number: '04', title: 'Launch', icon: 'Rocket', description: 'Set up and launch advertising campaigns.' },
    { number: '05', title: 'Optimize', icon: 'LineChart', description: 'Monitor performance, test variations and improve campaign efficiency.' }
  ];

  var WHY_REASONS = [
    { title: 'Strategic Campaign Planning', description: 'Every dollar is assigned to a clear funnel role—balancing immediate commercial intent capture with longer-term demand generation.', icon: 'Compass' },
    { title: 'Creative-First Advertising', description: 'In modern ad auctions, visual clarity and message resonance determine who pauses, clicks, and remembers your brand.', icon: 'Sparkles' },
    { title: 'Audience-Focused Targeting', description: 'We align keyword intent, B2B buying-committee profiles, and creative hooks directly with real customer objections.', icon: 'Target' },
    { title: 'Data-Driven Optimization', description: 'Structured testing sprints isolate winning angles and prune wasted spend without reactive guesswork.', icon: 'BarChart3' },
    { title: 'Multi-Platform Advertising', description: 'Cohesive execution across Google, Meta, TikTok, LinkedIn, Display, and emerging AI discovery ecosystems.', icon: 'Globe' },
    { title: 'Transparent Reporting', description: 'Clear communication around campaign health, creative learnings, and qualified business outcomes without vanity inflation.', icon: 'FileCheck2' }
  ];

  var ABOUT_PILLARS = [
    { icon: 'Palette', title: 'Crafted Creative Direction', body: 'Ads compete against cinema, news, and culture—not just rival advertisers. We produce editorial-grade visuals engineered to earn attention.' },
    { icon: 'Target', title: 'Buyer-Intent Architecture', body: 'We align search queries, social hooks, and landing-page promises around genuine buyer questions rather than broad vanity traffic.' },
    { icon: 'LineChart', title: 'Disciplined Iteration', body: 'Every test has a clear hypothesis: opening frame, angle, offer framing, or audience exclusion. Winners scale cleanly.' },
    { icon: 'ShieldCheck', title: 'Honest Measurement', body: 'We never inflate reports with meaningless impressions or fabricated claims. Reporting ties cleanly to qualified leads and sales signals.' },
    { icon: 'Layers', title: 'Full-Funnel Cohesion', body: 'Search, short video, paid social, B2B ABM, and AI discovery share unified positioning so prospects experience one confident brand.' },
    { icon: 'Compass', title: 'Channel Realism', body: 'We recommend the channels that genuinely match your unit economics and sales cycle—including realistic readiness for emerging AI platforms.' }
  ];

  /* =========================================================
     6. APPLICATION STATE & SEO HELPER
     ========================================================= */
  var state = {
    portfolioCategory: 'All',
    processIndex: 0,
    testimonialIndex: 0,
    blogCategory: 'All',
    formValues: {
      fullName: '',
      email: '',
      phone: '',
      businessName: '',
      websiteUrl: '',
      industry: '',
      description: '',
      platforms: [],
      budget: '',
      targetAudience: '',
      goals: '',
      additionalRequirements: ''
    },
    formErrors: {},
    formStatus: 'idle'
  };

  function updateSeo(title, description, type) {
    document.title = title;
    var setMeta = function (sel, attr, key, content) {
      var el = document.querySelector(sel);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type || 'website');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  }

  /* =========================================================
     7. SHARED COMPONENT RENDERERS
     ========================================================= */
  function renderServiceCard(service) {
    return (
      '<a href="#/services/' +
      esc(service.slug) +
      '" class="service-card af-neon-card bg-af-maroon-surface reveal">' +
      '<div>' +
      '<div class="service-card-top">' +
      '<div class="icon-box">' +
      icon(service.iconName, 20) +
      '</div>' +
      '<span class="font-mono-tabular" style="font-size:0.75rem;color:var(--af-muted);">' +
      esc(service.index) +
      '</span>' +
      '</div>' +
      '<h3 class="service-card-title">' +
      esc(service.title) +
      '</h3>' +
      '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
      esc(service.tagline) +
      '</p>' +
      '</div>' +
      '<div class="service-card-foot">' +
      '<span>Learn More</span>' +
      icon('ArrowUpRight', 16) +
      '</div>' +
      '</a>'
    );
  }

  function renderBlogCard(article) {
    return (
      '<article class="media-card af-neon-card reveal">' +
      '<div>' +
      '<a href="#/blogs/' +
      esc(article.slug) +
      '" style="display:block;overflow:hidden;">' +
      renderResilientImage(article.heroImage, article.heroImageAlt, 'aspect-16-10', article.title, false) +
      '</a>' +
      '<div class="media-card-body">' +
      '<div class="meta-inline">' +
      '<span class="text-neon" style="font-weight:500;">' +
      esc(article.category) +
      '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      esc(article.readingTime) +
      '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      esc(article.datePlaceholder) +
      '</span>' +
      '</div>' +
      '<h3 class="media-card-title">' +
      '<a href="#/blogs/' +
      esc(article.slug) +
      '" class="media-card-title-link">' +
      esc(article.title) +
      '</a>' +
      '</h3>' +
      '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
      esc(article.excerpt) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="media-card-foot">' +
      '<span style="font-size:0.75rem;color:var(--af-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
      esc(article.authorRolePlaceholder) +
      '</span>' +
      '<a href="#/blogs/' +
      esc(article.slug) +
      '" class="action-link-sm">' +
      '<span>Read Article</span>' +
      icon('ArrowUpRight', 14) +
      '</a>' +
      '</div>' +
      '</article>'
    );
  }

  function renderPortfolioGridHTML() {
    var list =
      state.portfolioCategory === 'All'
        ? PORTFOLIO_CONCEPTS
        : PORTFOLIO_CONCEPTS.filter(function (c) {
            return c.category === state.portfolioCategory;
          });

    return list
      .map(function (item) {
        var mediaHtml = '';
        if (item.image) {
          mediaHtml =
            '<div style="position:relative;overflow:hidden;">' +
            renderResilientImage(item.image, item.imageAlt, 'aspect-4-3', item.conceptName, false) +
            '<div class="hero-media-scrim" style="background:linear-gradient(to top,#101112,transparent 60%);"></div>' +
            '</div>';
        } else {
          mediaHtml =
            '<div class="editorial-card-thumb">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;color:var(--af-muted);">' +
            '<span>' +
            esc(item.sampleLabel) +
            '</span>' +
            '<span class="text-neon">' +
            icon('Sparkles', 16) +
            '</span>' +
            '</div>' +
            '<div>' +
            '<p class="font-display" style="font-size:1.25rem;font-weight:700;color:var(--af-white);line-height:1.3;margin-bottom:0.5rem;">' +
            esc(item.adHeadline) +
            '</p>' +
            '<p style="font-size:0.75rem;color:rgba(245,245,240,0.75);line-height:1.5;">' +
            esc(item.adSubcopy) +
            '</p>' +
            '</div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.1);">' +
            '<span class="text-neon" style="font-size:0.75rem;font-weight:500;">' +
            esc(item.adCta) +
            '</span>' +
            '<span style="font-size:0.75rem;color:var(--af-muted);">' +
            esc(item.platformFocus[0]) +
            '</span>' +
            '</div>' +
            '</div>';
        }

        return (
          '<article class="media-card af-neon-card">' +
          '<div>' +
          mediaHtml +
          '<div class="media-card-body">' +
          '<div class="meta-inline">' +
          '<span class="text-neon" style="font-weight:500;">' +
          esc(item.sampleLabel) +
          '</span>' +
          '<span aria-hidden="true">·</span>' +
          '<span>' +
          esc(item.platformFocus.join(' / ')) +
          '</span>' +
          '</div>' +
          '<h3 class="media-card-title">' +
          esc(item.conceptName) +
          '</h3>' +
          '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
          esc(item.objective) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<div class="media-card-foot">' +
          '<span style="font-size:0.75rem;color:var(--af-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
          esc(item.formatType) +
          '</span>' +
          '<button type="button" class="action-link-sm portfolio-inspect-btn" data-concept-id="' +
          esc(item.id) +
          '">' +
          icon('Eye', 14) +
          '<span>Inspect Concept</span>' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderProcessSectionHTML() {
    return (
      '<section class="section-pad bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<div style="max-width:42rem;margin-bottom:3.5rem;">' +
      '<p class="kicker">How We Work</p>' +
      '<h2 class="section-title" style="margin-bottom:1rem;">A Five-Step System Built for Compounding Clarity</h2>' +
      '<p class="muted-copy">Every campaign moves through a structured creative and analytical cadence—eliminating guesswork before spend scales.</p>' +
      '</div>' +
      '<div class="process-wrap">' +
      '<div class="process-line" aria-hidden="true"><div class="process-line-fill"></div></div>' +
      '<div class="grid-5" id="process-steps-grid">' +
      PROCESS_STEPS.map(function (step, idx) {
        var activeClass = idx === state.processIndex ? ' active' : '';
        return (
          '<button type="button" class="process-step-btn' +
          activeClass +
          '" data-step-index="' +
          idx +
          '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem;">' +
          '<div class="process-step-icon">' +
          icon(step.icon, 20) +
          '</div>' +
          '<span class="font-mono-tabular" style="font-size:0.75rem;font-weight:500;color:var(--af-muted);">' +
          esc(step.number) +
          '</span>' +
          '</div>' +
          '<h3 style="font-size:1.125rem;font-weight:700;color:var(--af-white);margin-bottom:0.5rem;">' +
          esc(step.title) +
          '</h3>' +
          '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
          esc(step.description) +
          '</p>' +
          '</button>'
        );
      }).join('') +
      '</div></div></div></section>'
    );
  }

  function renderTestimonialsSectionHTML() {
    var active = TESTIMONIALS[state.testimonialIndex];
    var stars = '';
    for (var i = 0; i < active.rating; i++) {
      stars += '<span class="text-neon">' + icon('Star', 16, '', true) + '</span>';
    }

    return (
      '<section class="section-pad bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div class="section-header-sm">' +
      '<div>' +
      '<p class="kicker">Client Perspectives · Sample Demo Content</p>' +
      '<h2 class="section-title-md">How Stakeholders Experience Our Workflow</h2>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;">' +
      '<button type="button" id="testimonial-prev" class="slider-nav-btn" aria-label="Previous sample testimonial">' +
      icon('ChevronLeft', 20) +
      '</button>' +
      '<button type="button" id="testimonial-next" class="slider-nav-btn" aria-label="Next sample testimonial">' +
      icon('ChevronRight', 20) +
      '</button>' +
      '</div></div>' +
      '<div class="testimonial-box bg-af-maroon-surface">' +
      '<div class="split-12" style="align-items:center;">' +
      '<div class="col-span-4" style="display:flex;align-items:center;gap:1rem;">' +
      '<div class="testimonial-avatar" aria-hidden="true">' +
      esc(active.initials) +
      '</div>' +
      '<div>' +
      '<p class="font-display" style="font-size:1.125rem;font-weight:700;color:var(--af-white);">' +
      esc(active.clientName) +
      '</p>' +
      '<p style="font-size:0.75rem;color:var(--af-muted);margin-top:0.2rem;">' +
      esc(active.role) +
      ' · ' +
      esc(active.companyName) +
      '</p>' +
      '<p class="text-neon" style="font-size:0.75rem;margin-top:0.25rem;">' +
      esc(active.industry) +
      '</p>' +
      '</div></div>' +
      '<div class="col-span-8" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">' +
      '<div style="display:flex;align-items:center;gap:0.25rem;" aria-label="' +
      active.rating +
      ' out of 5 stars (sample rating)">' +
      stars +
      '</div>' +
      '<span style="font-size:0.75rem;color:var(--af-muted);">' +
      esc(active.demoNotice) +
      '</span>' +
      '</div>' +
      '<blockquote style="margin:0;font-size:1.125rem;line-height:1.65;color:var(--af-white);">' +
      '<div style="color:rgba(183,255,53,0.6);margin-bottom:0.5rem;">' +
      icon('Quote', 20) +
      '</div>' +
      '&ldquo;' +
      esc(active.quote) +
      '&rdquo;' +
      '</blockquote>' +
      '</div></div>' +
      '<div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;gap:1rem;">' +
      '<div class="slider-dots">' +
      TESTIMONIALS.map(function (t, idx) {
        return (
          '<button type="button" class="slider-dot' +
          (idx === state.testimonialIndex ? ' active' : '') +
          '" data-testimonial-dot="' +
          idx +
          '" aria-label="View sample testimonial ' +
          (idx + 1) +
          '"></button>'
        );
      }).join('') +
      '</div>' +
      '<span class="font-mono-tabular" style="font-size:0.75rem;color:var(--af-muted);">0' +
      (state.testimonialIndex + 1) +
      ' / 0' +
      TESTIMONIALS.length +
      '</span>' +
      '</div></div></div></section>'
    );
  }

  /* =========================================================
     8. PAGE RENDERERS
     ========================================================= */
  function renderHomePage() {
    updateSeo(
      'AD FARMS – Performance Marketing & Digital Advertising Agency',
      "We Don't Just Run Ads. We Grow Businesses. Strategic campaign planning, creative production, and multi-platform advertising by AD FARMS."
    );

    var heroHtml =
      '<section class="hero-section bg-af-hero">' +
      '<div class="hero-backdrop" aria-hidden="true">' +
      '<svg class="hero-lines-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 900">' +
      '<defs><linearGradient id="hero-line-1" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="rgba(183, 255, 53, 0)"/>' +
      '<stop offset="50%" stop-color="rgba(183, 255, 53, 0.55)"/>' +
      '<stop offset="100%" stop-color="rgba(112, 24, 43, 0.25)"/>' +
      '</linearGradient></defs>' +
      '<path d="M-60 220 C 320 140, 740 340, 1500 180" stroke="url(#hero-line-1)" stroke-width="1.2" fill="none"/>' +
      '<path d="M-60 660 C 420 560, 960 760, 1500 580" stroke="rgba(112, 24, 43, 0.55)" stroke-width="1.2" fill="none"/>' +
      '<line x1="180" y1="0" x2="180" y2="900" stroke="rgba(245, 245, 240, 0.04)" stroke-width="1"/>' +
      '<line x1="1260" y1="0" x2="1260" y2="900" stroke="rgba(245, 245, 240, 0.04)" stroke-width="1"/>' +
      '</svg>' +
      '<div class="hero-orb-maroon"></div>' +
      '<div class="hero-orb-neon"></div>' +
      '</div>' +
      '<div class="container" style="position:relative;">' +
      '<div class="hero-grid">' +
      '<div class="hero-col-left">' +
      '<div class="hero-breadcrumb">' +
      '<span class="text-neon" style="font-weight:500;">AD FARMS</span>' +
      '<span aria-hidden="true">/</span>' +
      '<span>Performance Marketing &amp; Creative Advertising</span>' +
      '</div>' +
      '<h1 class="hero-headline">WE MAKE YOUR BRAND <span class="text-neon" style="display:inline-block;">IMPOSSIBLE TO IGNORE.</span></h1>' +
      '<p class="lead-copy" style="max-width:36rem;">From strategic ad campaigns to high-converting creatives, AD FARMS helps businesses reach the right audience, attract customers and scale with smarter advertising.</p>' +
      '<div class="hero-cta-row">' +
      '<a href="#/contact" class="btn btn-primary"><span>Start Your Campaign</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '<a href="#/services" class="btn btn-outline"><span>Explore Our Services</span></a>' +
      '</div>' +
      '<div class="hero-tagline-strip">' +
      '<span style="color:var(--af-white);font-weight:500;">We Don&apos;t Just Run Ads. We Grow Businesses.</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>Search, Social, Video &amp; AI Discovery</span>' +
      '</div>' +
      '</div>' +
      '<div class="hero-col-right">' +
      '<div class="hero-media-frame" id="hero-parallax-media">' +
      renderResilientImage(
        './assets/images/hero_campaign_studio_1796191335211.webp',
        'AD FARMS performance advertising studio displaying calibrated product campaign creative',
        'aspect-16-10',
        'AD FARMS Campaign Studio',
        true
      ) +
      '<div class="hero-media-scrim"></div>' +
      '<div class="hero-media-caption">' +
      '<div>' +
      '<p class="text-neon" style="font-size:0.75rem;font-weight:500;">Creative &amp; Media Studio</p>' +
      '<p class="font-display" style="font-size:1rem;font-weight:600;color:var(--af-white);">Multi-Platform Campaign Architecture</p>' +
      '</div>' +
      '<span style="font-size:0.75rem;color:var(--af-muted);">Sample Production Frame</span>' +
      '</div></div>' +
      '<div class="hero-float-top" id="hero-parallax-card">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.625rem;">' +
      '<span class="text-neon" style="font-size:0.75rem;font-weight:500;">Audience Targeting</span>' +
      '<span class="text-neon">' +
      icon('Target', 16) +
      '</span>' +
      '</div>' +
      '<p style="font-size:0.75rem;color:rgba(245,245,240,0.9);font-weight:500;line-height:1.4;">Intent-segmented Search &amp; creative-led social discovery loops</p>' +
      '<div class="hero-bars">' +
      '<div class="hero-bar" style="background-color:var(--af-neon);"></div>' +
      '<div class="hero-bar" style="background-color:var(--af-dark-maroon);"></div>' +
      '<div class="hero-bar" style="background-color:rgba(255,255,255,0.2);"></div>' +
      '</div></div>' +
      '<div class="hero-float-bottom">' +
      '<div style="width:2.25rem;height:2.25rem;border-radius:0.5rem;background:rgba(183,255,53,0.15);border:1px solid rgba(183,255,53,0.4);display:flex;align-items:center;justify-content:center;color:var(--af-neon);flex-shrink:0;">' +
      icon('Play', 16) +
      '</div>' +
      '<div>' +
      '<p style="font-size:0.75rem;font-weight:600;color:var(--af-white);">Creative Testing Matrix</p>' +
      '<p style="font-size:0.75rem;color:var(--af-muted);">Hook · Narrative · Offer Clarity</p>' +
      '</div></div>' +
      '<div class="hero-mobile-cards">' +
      '<div class="surface-card"><span class="text-neon">' +
      icon('Compass', 16) +
      '</span><p style="font-size:0.75rem;font-weight:600;margin-top:0.375rem;">Channel Precision</p><p style="font-size:0.75rem;color:var(--af-muted);margin-top:0.15rem;">Google, Meta, TikTok &amp; LinkedIn</p></div>' +
      '<div class="surface-card"><span class="text-neon">' +
      icon('Sparkles', 16) +
      '</span><p style="font-size:0.75rem;font-weight:600;margin-top:0.375rem;">Creative First</p><p style="font-size:0.75rem;color:var(--af-muted);margin-top:0.15rem;">Built to stop scrolling</p></div>' +
      '</div>' +
      '</div></div>' +
      '<div class="hero-scroll-row">' +
      '<a href="#services-preview" class="scroll-cue-link" data-scroll-target="services-preview">' +
      '<span class="text-neon">' +
      icon('ArrowDown', 16) +
      '</span>' +
      '<span>Scroll to explore capabilities</span>' +
      '</a>' +
      '<span>Strategy · Creative Production · Performance Optimization</span>' +
      '</div></div></section>';

    var servicesPreviewHtml =
      '<section id="services-preview" class="section-pad bg-af-black">' +
      '<div class="container">' +
      '<div class="section-header-row">' +
      '<div style="max-width:42rem;">' +
      '<p class="kicker">Our Capabilities</p>' +
      '<h2 class="section-title">Six Specialized Channels. One Unified Growth Engine.</h2>' +
      '</div>' +
      '<a href="#/services" class="btn btn-outline btn-sm"><span>Explore All Services</span>' +
      icon('ArrowUpRight', 16) +
      '</a>' +
      '</div>' +
      '<div class="grid-3">' +
      SERVICES.map(renderServiceCard).join('') +
      '</div></div></section>';

    var aboutPreviewHtml =
      '<section class="section-pad bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<div class="split-12" style="align-items:stretch;">' +
      '<div class="col-span-6 reveal" style="display:flex;flex-direction:column;justify-content:space-between;gap:1.5rem;">' +
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<p class="kicker" style="margin-bottom:0;">About AD FARMS</p>' +
      '<h2 class="section-title">Advertising That Moves Businesses Forward.</h2>' +
      '<p class="lead-copy">AD FARMS combines strategic thinking, creative advertising and performance-driven campaigns to help businesses grow in a competitive digital world.</p>' +
      '<p class="muted-copy">Too often, creative studios ignore unit economics while media buyers treat ads like disposable spreadsheets. Our agency bridges both disciplines—pairing art-directed storytelling with rigorous audience targeting and conversion measurement.</p>' +
      '</div>' +
      '<div class="grid-2 grid-2-sm" style="gap:1rem;">' +
      '<div class="surface-card"><h3 style="font-size:1rem;font-weight:700;margin-bottom:0.4rem;">Our Philosophy</h3><p style="font-size:0.8125rem;color:var(--af-muted);line-height:1.6;">Respect human attention first; earn the click through clarity, relevance, and genuine product truth.</p></div>' +
      '<div class="surface-card"><h3 style="font-size:1rem;font-weight:700;margin-bottom:0.4rem;">Why Teams Choose Us</h3><p style="font-size:0.8125rem;color:var(--af-muted);line-height:1.6;">Senior strategic rigor, crisp multi-format creative velocity, and zero opaque reporting jargon.</p></div>' +
      '</div>' +
      '<div>' +
      '<a href="#/about" class="btn btn-primary"><span>About Us</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '</div></div>' +
      '<div class="col-span-6 reveal" style="border-radius:1rem;border:1px solid rgba(255,255,255,0.15);overflow:hidden;background:var(--af-deep-black);">' +
      renderResilientImage(
        './assets/images/about_agency_war_room_1796191335814.webp',
        'AD FARMS creative directors reviewing campaign storyboards and strategic plans',
        'aspect-16-11 lg-full-height',
        'AD FARMS Agency Strategy Table',
        false
      ) +
      '</div></div></div></section>';

    var portfolioHtml =
      '<section class="section-pad bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div class="section-header-row">' +
      '<div style="max-width:42rem;">' +
      '<p class="kicker">Advertising Showcase · Sample Campaign Concepts</p>' +
      '<h2 class="section-title">Creative Direction Built Across Industries</h2>' +
      '</div>' +
      '<p class="muted-copy" style="max-width:28rem;">Illustrative creative concepts demonstrating how AD FARMS tailors visual storytelling, copy hierarchy, and ad placement to each business model.</p>' +
      '</div>' +
      '<div class="filter-tabs" role="tablist" aria-label="Filter sample campaign concepts by industry">' +
      PORTFOLIO_CATEGORIES.map(function (cat) {
        var active = state.portfolioCategory === cat;
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" class="filter-tab' +
          (active ? ' active' : '') +
          '" data-portfolio-cat="' +
          esc(cat) +
          '">' +
          esc(cat) +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div id="portfolio-grid" class="grid-3">' +
      renderPortfolioGridHTML() +
      '</div></div></section>';

    var whyHtml =
      '<section class="section-pad bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div class="split-12" style="align-items:start;">' +
      '<div class="col-span-5 sticky-aside" style="display:flex;flex-direction:column;gap:1.5rem;">' +
      '<div>' +
      '<p class="kicker">The AD FARMS Standard</p>' +
      '<h2 class="section-title" style="margin-bottom:1rem;">Why Choose AD FARMS?</h2>' +
      '<p class="muted-copy">We build advertising systems engineered for durability—prioritizing qualified customer acquisition, editorial craft, and honest visibility into every campaign decision.</p>' +
      '</div>' +
      '<div style="border-radius:1rem;overflow:hidden;border:1px solid var(--af-border);background:var(--af-deep-black);">' +
      renderResilientImage(
        './assets/images/blog_creative_studio_1796191336867.webp',
        'AD FARMS creative direction storyboards and studio production desk',
        'aspect-4-3',
        'Creative Direction Studio',
        false
      ) +
      '</div></div>' +
      '<div class="col-span-7 grid-2">' +
      WHY_REASONS.map(function (r) {
        return (
          '<div class="service-card bg-af-maroon-surface reveal" style="gap:0.75rem;justify-content:flex-start;">' +
          '<div class="icon-box">' +
          icon(r.icon, 20) +
          '</div>' +
          '<h3 style="font-size:1.125rem;font-weight:700;color:var(--af-white);margin-top:0.25rem;">' +
          esc(r.title) +
          '</h3>' +
          '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
          esc(r.description) +
          '</p>' +
          '</div>'
        );
      }).join('') +
      '</div></div></div></section>';

    var blogPreviewHtml =
      '<section class="section-pad bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<div class="section-header-sm">' +
      '<div>' +
      '<p class="kicker">Advertising Journal</p>' +
      '<h2 class="section-title-md">Insights on Strategy &amp; Creative Growth</h2>' +
      '</div>' +
      '<a href="#/blogs" class="action-link-sm" style="font-size:0.875rem;">' +
      '<span>Explore All Articles</span>' +
      icon('ArrowUpRight', 16) +
      '</a>' +
      '</div>' +
      '<div class="grid-3">' +
      BLOG_ARTICLES.slice(0, 3).map(renderBlogCard).join('') +
      '</div></div></section>';

    var finalCtaHtml =
      '<section class="section-pad-sm bg-af-black border-top-subtle">' +
      '<div class="container" style="max-width:60rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.5rem;">' +
      '<p class="kicker" style="margin-bottom:0;">Ready to Scale Smarter?</p>' +
      '<h2 class="section-title">Let&apos;s Build Campaigns Your Market Can&apos;t Scroll Past.</h2>' +
      '<p class="muted-copy" style="max-width:42rem;">Share your business model, target audience, and advertising goals—our strategists will outline a tailored channel and creative roadmap.</p>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;padding-top:0.5rem;">' +
      '<a href="#/contact" class="btn btn-primary btn-lg"><span>Start Your Campaign</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '<a href="#/services" class="btn btn-outline btn-lg"><span>Review Services</span></a>' +
      '</div></div></section>';

    return (
      '<main class="page-enter">' +
      heroHtml +
      servicesPreviewHtml +
      aboutPreviewHtml +
      portfolioHtml +
      '<div id="process-mount">' +
      renderProcessSectionHTML() +
      '</div>' +
      whyHtml +
      '<div id="testimonials-mount">' +
      renderTestimonialsSectionHTML() +
      '</div>' +
      blogPreviewHtml +
      finalCtaHtml +
      '</main>'
    );
  }

  function renderAboutPage() {
    updateSeo(
      'About Us – AD FARMS Performance Advertising Agency',
      'Discover the creative-first advertising philosophy, strategic rigor, and multi-platform methodology behind AD FARMS.'
    );

    return (
      '<main class="page-top-offset page-enter">' +
      '<section class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container">' +
      '<div class="split-12" style="align-items:center;">' +
      '<div class="col-span-6" style="display:flex;flex-direction:column;gap:1.5rem;">' +
      '<p class="kicker" style="margin-bottom:0;">About AD FARMS</p>' +
      '<h1 class="page-hero-title">We Don&apos;t Just Run Ads. <span class="text-neon">We Grow Businesses.</span></h1>' +
      '<p class="lead-copy">AD FARMS is an independent performance marketing and digital advertising studio founded on a simple conviction: effective advertising requires equal mastery of persuasive art direction and disciplined media engineering.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;padding-top:0.25rem;">' +
      '<a href="#/contact" class="btn btn-primary"><span>Start Your Campaign</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '<a href="#/services" class="btn btn-outline"><span>Explore Services</span></a>' +
      '</div></div>' +
      '<div class="col-span-6" style="border-radius:1rem;border:1px solid rgba(255,255,255,0.15);overflow:hidden;background:var(--af-deep-black);">' +
      renderResilientImage(
        './assets/images/about_agency_war_room_1796191335814.webp',
        'AD FARMS creative directors and media planners collaborating on brand campaign storyboards',
        'aspect-16-10',
        'AD FARMS Strategy Desk',
        true
      ) +
      '</div></div></div></section>' +
      '<section class="section-pad bg-af-black">' +
      '<div class="container">' +
      '<div style="max-width:42rem;margin-bottom:3.5rem;display:flex;flex-direction:column;gap:0.75rem;">' +
      '<p class="kicker" style="margin-bottom:0;">Our Principles</p>' +
      '<h2 class="section-title-md">Where Creative Craft Meets Commercial Accountability</h2>' +
      '<p class="muted-copy">Every campaign we build is guided by six operational standards designed to protect brand equity while compounding acquisition efficiency.</p>' +
      '</div>' +
      '<div class="grid-3">' +
      ABOUT_PILLARS.map(function (p) {
        return (
          '<div class="service-card bg-af-maroon-surface reveal" style="gap:0.75rem;justify-content:flex-start;">' +
          '<div class="icon-box">' +
          icon(p.icon, 20) +
          '</div>' +
          '<h3 style="font-size:1.125rem;font-weight:700;color:var(--af-white);margin-top:0.25rem;">' +
          esc(p.title) +
          '</h3>' +
          '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
          esc(p.body) +
          '</p>' +
          '</div>'
        );
      }).join('') +
      '</div></div></section>' +
      '<div id="process-mount">' +
      renderProcessSectionHTML() +
      '</div>' +
      '<section class="section-pad-sm bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div class="surface-card-lg" style="background:linear-gradient(135deg,rgba(75,16,30,0.5),#101112,#080909);border-color:rgba(255,255,255,0.15);">' +
      '<div class="split-12" style="align-items:center;">' +
      '<div class="col-span-7" style="display:flex;flex-direction:column;gap:0.875rem;">' +
      '<p class="kicker" style="margin-bottom:0;">Partner With AD FARMS</p>' +
      '<h2 class="section-title-md">Ready for Advertising Built Around Real Business Growth?</h2>' +
      '<p class="muted-copy">Tell us about your products, target buyers, and current marketing bottlenecks. We&apos;ll map out a clear multi-platform strategy tailored to your goals.</p>' +
      '</div>' +
      '<div class="col-span-5" style="display:flex;justify-content:flex-start;">' +
      '<a href="#/contact" class="btn btn-primary btn-lg"><span>Submit Campaign Inquiry</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '</div></div></div></div></section></main>'
    );
  }

  function renderServicesPage() {
    updateSeo(
      'Advertising Services – Google, Meta, TikTok, LinkedIn & AI Ads | AD FARMS',
      'Explore AD FARMS advertising services across Google Ads, Meta Ads, ChatGPT & AI Advertising Strategy, TikTok Short Video, LinkedIn B2B, and Creative Display.'
    );

    return (
      '<main class="page-top-offset page-enter">' +
      '<section class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container">' +
      '<div style="max-width:48rem;display:flex;flex-direction:column;gap:1.25rem;">' +
      '<p class="kicker" style="margin-bottom:0;">Advertising Capabilities</p>' +
      '<h1 class="page-hero-title">Performance Channels &amp; Creative Systems Built to Scale.</h1>' +
      '<p class="lead-copy">Every service category below opens an in-depth blueprint covering campaign architecture, creative direction, measurement discipline, and ideal business fit.</p>' +
      '</div></div></section>' +
      '<section class="section-pad bg-af-black">' +
      '<div class="container" style="display:flex;flex-direction:column;gap:2.5rem;">' +
      SERVICES.map(function (service) {
        var noteHtml =
          service.slug === 'chatgpt-ai-advertising'
            ? '<div style="border-radius:0.75rem;background:rgba(8,9,9,0.85);border:1px solid rgba(183,255,53,0.3);padding:1rem;font-size:0.75rem;color:rgba(245,245,240,0.85);line-height:1.6;"><strong class="text-neon">Transparency Note:</strong> We clearly distinguish live AI-integrated search placements (Microsoft Copilot Search, Google AI Search adjacency, and available answer-engine pilots) from emerging conversational ad placements still rolling out across platforms.</div>'
            : '';

        return (
          '<article class="category-card af-neon-card bg-af-maroon-surface reveal">' +
          '<div class="split-12" style="align-items:start;">' +
          '<div class="col-span-5" style="display:flex;flex-direction:column;gap:1.25rem;">' +
          '<div style="display:flex;align-items:center;gap:0.875rem;">' +
          '<div class="icon-box" style="width:3rem;height:3rem;">' +
          icon(service.iconName, 22) +
          '</div>' +
          '<div>' +
          '<p class="font-mono-tabular text-neon" style="font-size:0.75rem;font-weight:500;">Category ' +
          esc(service.index) +
          '</p>' +
          '<h2 style="font-size:1.75rem;font-weight:700;color:var(--af-white);">' +
          esc(service.title) +
          '</h2>' +
          '</div></div>' +
          '<p style="font-size:0.9375rem;color:rgba(245,245,240,0.85);line-height:1.65;">' +
          esc(service.summary) +
          '</p>' +
          noteHtml +
          '<div style="padding-top:0.25rem;">' +
          '<a href="#/services/' +
          esc(service.slug) +
          '" class="btn btn-primary btn-sm" style="padding:0.75rem 1.25rem;">' +
          '<span>View ' +
          esc(service.shortTitle) +
          ' Blueprint</span>' +
          icon('ArrowUpRight', 16) +
          '</a></div></div>' +
          '<div class="col-span-7 grid-2" style="gap:1rem;">' +
          service.offerings
            .map(function (off) {
              return (
                '<div class="offering-item">' +
                '<div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.375rem;">' +
                '<span class="text-neon" style="flex-shrink:0;">' +
                icon('CheckCircle2', 16) +
                '</span>' +
                '<h3 style="font-size:0.9375rem;font-weight:700;color:var(--af-white);">' +
                esc(off.name) +
                '</h3>' +
                '</div>' +
                (off.availabilityNote
                  ? '<p class="text-neon" style="font-size:0.75rem;font-weight:500;padding-left:1.5rem;margin-bottom:0.25rem;">' +
                    esc(off.availabilityNote) +
                    '</p>'
                  : '') +
                '<p style="font-size:0.8125rem;color:var(--af-muted);line-height:1.55;padding-left:1.5rem;">' +
                esc(off.description) +
                '</p></div>'
              );
            })
            .join('') +
          '</div></div></article>'
        );
      }).join('') +
      '</div></section>' +
      '<section class="section-pad-sm bg-af-maroon-deep border-top-subtle">' +
      '<div class="container" style="max-width:54rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.25rem;">' +
      '<h2 class="section-title-md">Unsure Which Channel Mix Fits Your Stage?</h2>' +
      '<p class="muted-copy">Share your business goals and monthly budget range—we&apos;ll help prioritize the highest-leverage starting channels.</p>' +
      '<a href="#/contact" class="btn btn-primary btn-lg"><span>Request Channel Recommendation</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '</div></section></main>'
    );
  }

  function renderInteractiveServiceChartSVG(chartData) {
    var width = 620;
    var height = 250;
    var padLeft = 42;
    var padBottom = 38;
    var padTop = 18;
    var padRight = 16;
    var plotW = width - padLeft - padRight;
    var plotH = height - padTop - padBottom;
    var groupW = plotW / chartData.length;
    var barW = Math.min(54, groupW * 0.45);

    var gridLines = [0, 25, 50, 75, 100]
      .map(function (val) {
        var y = padTop + plotH - (val / 100) * plotH;
        return (
          '<line x1="' +
          padLeft +
          '" x2="' +
          (width - padRight) +
          '" y1="' +
          y +
          '" y2="' +
          y +
          '" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 3"/>' +
          '<text x="' +
          (padLeft - 8) +
          '" y="' +
          (y + 4) +
          '" text-anchor="end" fill="#A5A5A5" font-size="11" font-family="JetBrains Mono, monospace">' +
          val +
          '%</text>'
        );
      })
      .join('');

    var bars = chartData
      .map(function (d, i) {
        var cx = padLeft + groupW * i + groupW / 2;
        var x = cx - barW / 2;

        var hStrat = (d.strategyWeight / 100) * plotH;
        var hCreat = (d.creativeWeight / 100) * plotH;
        var hOpt = (d.optimizationWeight / 100) * plotH;

        var yStrat = padTop + plotH - hStrat;
        var yCreat = yStrat - hCreat;
        var yOpt = yCreat - hOpt;

        return (
          '<g class="chart-bar-group" data-stage="' +
          esc(d.stage) +
          '" data-strategy="' +
          d.strategyWeight +
          '" data-creative="' +
          d.creativeWeight +
          '" data-opt="' +
          d.optimizationWeight +
          '" style="cursor:pointer;">' +
          '<rect x="' +
          (x - 8) +
          '" y="' +
          padTop +
          '" width="' +
          (barW + 16) +
          '" height="' +
          plotH +
          '" fill="transparent"/>' +
          '<rect x="' +
          x +
          '" y="' +
          yStrat +
          '" width="' +
          barW +
          '" height="' +
          hStrat +
          '" fill="#70182B"/>' +
          '<rect x="' +
          x +
          '" y="' +
          yCreat +
          '" width="' +
          barW +
          '" height="' +
          hCreat +
          '" fill="#B7FF35"/>' +
          '<rect x="' +
          x +
          '" y="' +
          yOpt +
          '" width="' +
          barW +
          '" height="' +
          hOpt +
          '" rx="3" fill="#F5F5F0"/>' +
          '<text x="' +
          cx +
          '" y="' +
          (height - 12) +
          '" text-anchor="middle" fill="#A5A5A5" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">' +
          esc(d.stage) +
          '</text>' +
          '</g>'
        );
      })
      .join('');

    return (
      '<div class="chart-container" id="service-chart-box">' +
      '<svg viewBox="0 0 ' +
      width +
      ' ' +
      height +
      '" width="100%" height="auto" role="img" aria-label="Illustrative Strategy Effort Distribution Chart">' +
      gridLines +
      bars +
      '</svg>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1.25rem;margin-top:0.75rem;font-size:0.75rem;color:var(--af-white);">' +
      '<span style="display:inline-flex;align-items:center;gap:0.4rem;"><span style="width:10px;height:10px;border-radius:2px;background:#70182B;display:inline-block;"></span>Strategy &amp; Targeting %</span>' +
      '<span style="display:inline-flex;align-items:center;gap:0.4rem;"><span style="width:10px;height:10px;border-radius:2px;background:#B7FF35;display:inline-block;"></span>Creative Craft %</span>' +
      '<span style="display:inline-flex;align-items:center;gap:0.4rem;"><span style="width:10px;height:10px;border-radius:2px;background:#F5F5F0;display:inline-block;"></span>Optimization %</span>' +
      '</div>' +
      '<div id="service-chart-tooltip" class="chart-tooltip hidden"></div>' +
      '</div>'
    );
  }

  function renderServiceDetailPage(slug) {
    var service = SERVICES.find(function (s) {
      return s.slug === slug;
    });

    if (!service) {
      updateSeo('Service Not Found – AD FARMS', 'Explore AD FARMS performance advertising services.');
      return (
        '<main class="page-top-offset section-pad bg-af-black page-enter">' +
        '<div class="container" style="max-width:36rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.25rem;">' +
        '<h1 class="section-title-md">Service Blueprint Not Found</h1>' +
        '<p class="muted-copy">The advertising service route you requested does not exist. Explore all six service blueprints below.</p>' +
        '<a href="#/services" class="btn btn-primary"><span>Return to Services</span>' +
        icon('ArrowRight', 16) +
        '</a></div></main>'
      );
    }

    updateSeo(service.title + ' Advertising Service – AD FARMS', service.summary);

    var related = SERVICES.filter(function (s) {
      return service.relatedSlugs.indexOf(s.slug) !== -1;
    });

    return (
      '<main class="page-top-offset page-enter">' +
      '<section class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container">' +
      '<a href="#/services" class="scroll-cue-link" style="margin-bottom:2rem;">' +
      icon('ArrowLeft', 16) +
      '<span>Back to All Services</span></a>' +
      '<div class="split-12" style="align-items:center;">' +
      '<div class="col-span-6" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="meta-inline text-neon" style="margin-bottom:0;font-size:0.8125rem;font-weight:500;">' +
      '<span class="font-mono-tabular">Service ' +
      esc(service.index) +
      '</span><span aria-hidden="true">·</span><span>AD FARMS Blueprint</span>' +
      '</div>' +
      '<h1 class="page-hero-title">' +
      esc(service.title) +
      '</h1>' +
      '<p class="lead-copy" style="color:var(--af-white);font-weight:500;">' +
      esc(service.tagline) +
      '</p>' +
      '<p class="muted-copy">' +
      esc(service.summary) +
      '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;padding-top:0.25rem;">' +
      '<a href="#/contact" class="btn btn-primary"><span>Start ' +
      esc(service.shortTitle) +
      ' Campaign</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '<a href="#service-process" class="btn btn-outline" data-scroll-target="service-process"><span>See Workflow</span></a>' +
      '</div></div>' +
      '<div class="col-span-6" style="display:flex;flex-direction:column;gap:0.75rem;">' +
      '<div style="border-radius:1rem;overflow:hidden;border:1px solid rgba(255,255,255,0.15);background:var(--af-deep-black);">' +
      renderResilientImage(service.heroVisualImage, service.heroVisualAlt, 'aspect-16-10', service.title, true) +
      '</div>' +
      '<p style="font-size:0.75rem;color:var(--af-muted);">' +
      esc(service.platformVisualCaption) +
      '</p>' +
      '</div></div></div></section>' +
      '<section class="section-pad bg-af-black">' +
      '<div class="container">' +
      '<div style="max-width:42rem;margin-bottom:3rem;">' +
      '<p class="kicker">Scope &amp; Deliverables</p>' +
      '<h2 class="section-title-md">What ' +
      esc(service.title) +
      ' Includes</h2>' +
      '</div>' +
      '<div class="grid-3">' +
      service.offerings
        .map(function (off) {
          return (
            '<div class="service-card bg-af-maroon-surface" style="justify-content:flex-start;gap:0.625rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
            '<h3 style="font-size:1.125rem;font-weight:700;color:var(--af-white);">' +
            esc(off.name) +
            '</h3>' +
            '<span class="text-neon">' +
            icon('CheckCircle2', 16) +
            '</span>' +
            '</div>' +
            (off.availabilityNote
              ? '<p class="text-neon" style="font-size:0.75rem;font-weight:500;">' + esc(off.availabilityNote) + '</p>'
              : '') +
            '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.6;">' +
            esc(off.description) +
            '</p></div>'
          );
        })
        .join('') +
      '</div></div></section>' +
      '<section class="section-pad bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<div class="split-12">' +
      '<div class="col-span-6 surface-card-lg" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div style="display:flex;align-items:center;gap:0.75rem;">' +
      '<span class="text-neon">' +
      icon('Sparkles', 20) +
      '</span><h2 style="font-size:1.5rem;font-weight:700;">Key Campaign Features</h2></div>' +
      '<ul style="display:flex;flex-direction:column;gap:0.875rem;">' +
      service.keyFeatures
        .map(function (f) {
          return (
            '<li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.875rem;color:rgba(245,245,240,0.85);line-height:1.6;">' +
            '<span class="text-neon" style="margin-top:2px;flex-shrink:0;">' +
            icon('CheckCircle2', 16) +
            '</span><span>' +
            esc(f) +
            '</span></li>'
          );
        })
        .join('') +
      '</ul></div>' +
      '<div class="col-span-6 surface-card-lg" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div style="display:flex;align-items:center;gap:0.75rem;">' +
      '<span class="text-neon">' +
      icon('Building2', 20) +
      '</span><h2 style="font-size:1.5rem;font-weight:700;">Ideal Business Types</h2></div>' +
      '<ul style="display:flex;flex-direction:column;gap:0.875rem;">' +
      service.idealBusinesses
        .map(function (b) {
          return (
            '<li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.875rem;color:rgba(245,245,240,0.85);line-height:1.6;">' +
            '<span class="text-neon" style="margin-top:2px;flex-shrink:0;">' +
            icon('ArrowUpRight', 16) +
            '</span><span>' +
            esc(b) +
            '</span></li>'
          );
        })
        .join('') +
      '</ul></div></div></div></section>' +
      '<section id="service-process" class="section-pad bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div style="max-width:42rem;margin-bottom:3rem;">' +
      '<p class="kicker">Execution Sequence</p>' +
      '<h2 class="section-title-md">Our ' +
      esc(service.shortTitle) +
      ' Process Flow</h2></div>' +
      '<div class="grid-6">' +
      service.processFlow
        .map(function (node, idx) {
          return (
            '<div class="surface-card reveal" style="display:flex;flex-direction:column;justify-content:flex-start;gap:0.5rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.25rem;">' +
            '<span class="font-mono-tabular text-neon" style="font-size:0.75rem;font-weight:600;">' +
            esc(node.step) +
            '</span>' +
            (idx < service.processFlow.length - 1 ? '<span style="color:var(--af-muted);">' + icon('ArrowRight', 14) + '</span>' : '') +
            '</div>' +
            '<h3 style="font-size:1rem;font-weight:700;color:var(--af-white);">' +
            esc(node.title) +
            '</h3>' +
            '<p style="font-size:0.75rem;color:var(--af-muted);line-height:1.55;">' +
            esc(node.detail) +
            '</p></div>'
          );
        })
        .join('') +
      '</div></div></section>' +
      '<section class="section-pad bg-af-maroon-deep border-top-subtle">' +
      '<div class="container" style="display:flex;flex-direction:column;gap:4rem;">' +
      '<div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;"><span class="text-neon">' +
      icon('Layers', 20) +
      '</span><h2 class="section-title-md" style="font-size:1.75rem;">Campaign Structure Architecture</h2></div>' +
      '<div class="grid-3">' +
      service.campaignStructure
        .map(function (tier) {
          return (
            '<div class="surface-card" style="display:flex;flex-direction:column;gap:1rem;">' +
            '<div><p class="text-neon" style="font-size:0.75rem;font-weight:500;">' +
            esc(tier.level) +
            '</p><h3 style="font-size:1.125rem;font-weight:700;margin-top:0.25rem;">' +
            esc(tier.label) +
            '</h3></div>' +
            '<ul style="display:flex;flex-direction:column;gap:0.5rem;padding-top:0.625rem;border-top:1px solid rgba(255,255,255,0.1);">' +
            tier.items
              .map(function (it) {
                return (
                  '<li style="display:flex;align-items:center;gap:0.5rem;font-size:0.875rem;color:var(--af-muted);">' +
                  '<span style="width:6px;height:6px;border-radius:9999px;background:var(--af-neon);flex-shrink:0;"></span><span>' +
                  esc(it) +
                  '</span></li>'
                );
              })
              .join('') +
            '</ul></div>'
          );
        })
        .join('') +
      '</div></div>' +
      '<div>' +
      '<h2 class="section-title-md" style="font-size:1.75rem;margin-bottom:2rem;">Sample Creative Angles</h2>' +
      '<div class="grid-2">' +
      service.creativeExamples
        .map(function (ex) {
          return (
            '<div class="surface-card-lg" style="background:linear-gradient(135deg,rgba(75,16,30,0.45),#101112);display:flex;flex-direction:column;gap:0.75rem;">' +
            '<p class="text-neon" style="font-size:0.75rem;font-weight:500;">' +
            esc(ex.format) +
            ' · Sample Concept</p>' +
            '<h3 style="font-size:1.25rem;font-weight:700;">' +
            esc(ex.headline) +
            '</h3>' +
            '<p style="font-size:0.875rem;color:rgba(245,245,240,0.82);line-height:1.6;">' +
            esc(ex.angle) +
            '</p>' +
            '<p style="font-size:0.75rem;color:var(--af-muted);padding-top:0.5rem;border-top:1px solid rgba(255,255,255,0.1);">Visual Direction: ' +
            esc(ex.visualCue) +
            '</p></div>'
          );
        })
        .join('') +
      '</div></div></div></section>' +
      '<section class="section-pad bg-af-black border-top-subtle">' +
      '<div class="container">' +
      '<div class="split-12" style="align-items:start;">' +
      '<div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">' +
      '<div style="display:flex;align-items:center;gap:0.625rem;" class="text-neon">' +
      icon('Activity', 20) +
      '<span style="font-size:0.8125rem;font-weight:500;">Measurement Discipline</span></div>' +
      '<h2 class="section-title-md">How We Evaluate ' +
      esc(service.shortTitle) +
      '</h2>' +
      '<p class="muted-copy">We track diagnostic indicators that explain <em>why</em> campaigns convert rather than presenting inflated vanity numbers.</p>' +
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
      service.measurementMetrics
        .map(function (m) {
          return (
            '<div class="surface-card" style="padding:1rem;"><h3 style="font-size:0.875rem;font-weight:700;">' +
            esc(m.metric) +
            '</h3><p style="font-size:0.8125rem;color:var(--af-muted);margin-top:0.25rem;line-height:1.55;">' +
            esc(m.purpose) +
            '</p></div>'
          );
        })
        .join('') +
      '</div></div>' +
      '<div class="col-span-7 surface-card-lg" style="display:flex;flex-direction:column;gap:1rem;">' +
      '<div>' +
      '<p class="text-neon" style="font-size:0.75rem;font-weight:500;">Illustrative Strategy Framework · Effort Distribution (%)</p>' +
      '<h3 style="font-size:1.25rem;font-weight:700;margin-top:0.25rem;">Where Agency Focus Concentrates Across Stages</h3>' +
      '<p style="font-size:0.75rem;color:var(--af-muted);margin-top:0.25rem;">Methodology weight model showing how AD FARMS balances strategy, creative production, and live optimization (not client performance results).</p>' +
      '</div>' +
      renderInteractiveServiceChartSVG(service.strategyAllocationChart) +
      '</div></div></div></section>' +
      '<section class="section-pad-sm bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<div class="section-header-sm" style="margin-bottom:2rem;">' +
      '<h2 class="section-title-md" style="font-size:1.75rem;">Complementary Advertising Services</h2>' +
      '<a href="#/services" class="text-neon" style="font-size:0.875rem;font-weight:500;">All Services</a>' +
      '</div>' +
      '<div class="grid-3">' +
      related.map(renderServiceCard).join('') +
      '</div></div></section>' +
      '<section class="section-pad-sm bg-af-black border-top-subtle">' +
      '<div class="container" style="max-width:54rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.25rem;">' +
      '<h2 class="section-title-md">Ready to Launch Your ' +
      esc(service.shortTitle) +
      ' Program?</h2>' +
      '<p class="muted-copy">Tell us about your products, audience, and budget parameters to receive a structured campaign outline.</p>' +
      '<a href="#/contact" class="btn btn-primary btn-lg"><span>Start Your Campaign</span>' +
      icon('ArrowRight', 16) +
      '</a>' +
      '</div></section></main>'
    );
  }

  function renderBlogsPage() {
    updateSeo(
      'Advertising & Performance Marketing Blog – AD FARMS',
      'In-depth articles on Google Ads vs Meta Ads, qualified lead generation, ad creative psychology, AI advertising readiness, and multi-platform strategy.'
    );

    var categories = ['All'];
    BLOG_ARTICLES.forEach(function (a) {
      if (categories.indexOf(a.category) === -1) categories.push(a.category);
    });

    var visible =
      state.blogCategory === 'All'
        ? BLOG_ARTICLES
        : BLOG_ARTICLES.filter(function (a) {
            return a.category === state.blogCategory;
          });

    return (
      '<main class="page-top-offset page-enter">' +
      '<section class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container">' +
      '<div style="max-width:48rem;display:flex;flex-direction:column;gap:1.25rem;">' +
      '<p class="kicker" style="margin-bottom:0;">AD FARMS Journal</p>' +
      '<h1 class="page-hero-title">Deep Guides on Creative Craft &amp; Performance Media.</h1>' +
      '<p class="lead-copy">Practical essays examining platform strategy, buyer psychology, lead qualification, and emerging conversational discovery channels.</p>' +
      '</div></div></section>' +
      '<section class="section-pad bg-af-black">' +
      '<div class="container">' +
      '<div class="filter-tabs" role="tablist" aria-label="Filter articles by topic">' +
      categories
        .map(function (cat) {
          var active = state.blogCategory === cat;
          return (
            '<button type="button" role="tab" aria-selected="' +
            active +
            '" class="filter-tab' +
            (active ? ' active' : '') +
            '" data-blog-cat="' +
            esc(cat) +
            '">' +
            esc(cat) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div id="blogs-grid" class="grid-3">' +
      visible.map(renderBlogCard).join('') +
      '</div></div></section></main>'
    );
  }

  function renderBlogDetailPage(slug) {
    var article = BLOG_ARTICLES.find(function (a) {
      return a.slug === slug;
    });

    if (!article) {
      updateSeo('Article Not Found – AD FARMS', 'Read AD FARMS marketing articles.');
      return (
        '<main class="page-top-offset section-pad bg-af-black page-enter">' +
        '<div class="container" style="max-width:36rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.25rem;">' +
        '<h1 class="section-title-md">Article Not Found</h1>' +
        '<p class="muted-copy">The article you requested could not be found. Browse our complete library below.</p>' +
        '<a href="#/blogs" class="btn btn-primary"><span>Browse All Articles</span>' +
        icon('ArrowRight', 16) +
        '</a></div></main>'
      );
    }

    updateSeo(article.title + ' | AD FARMS', article.metaDescription, 'article');

    var relatedServices = SERVICES.filter(function (s) {
      return article.relatedServiceSlugs.indexOf(s.slug) !== -1;
    });
    var otherArticles = BLOG_ARTICLES.filter(function (a) {
      return a.slug !== article.slug;
    }).slice(0, 2);

    var splitIndex = Math.floor(article.sections.length / 2);
    var shareUrl = encodeURIComponent(window.location.href);
    var shareTitle = encodeURIComponent(article.title);

    return (
      '<main class="page-top-offset bg-af-black page-enter">' +
      '<article>' +
      '<header class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container" style="max-width:64rem;display:flex;flex-direction:column;gap:1.5rem;">' +
      '<a href="#/blogs" class="scroll-cue-link">' +
      icon('ArrowLeft', 16) +
      '<span>Back to All Articles</span></a>' +
      '<div class="meta-inline" style="margin-bottom:0;font-size:0.875rem;">' +
      '<span class="text-neon" style="font-weight:500;">' +
      esc(article.category) +
      '</span><span aria-hidden="true">·</span><span>' +
      esc(article.readingTime) +
      '</span><span aria-hidden="true">·</span><span>' +
      esc(article.datePlaceholder) +
      '</span></div>' +
      '<h1 class="page-hero-title" style="font-size:clamp(2rem,3.8vw,3.35rem);">' +
      esc(article.title) +
      '</h1>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.1);">' +
      '<div style="font-size:0.875rem;">' +
      '<p style="font-weight:600;color:var(--af-white);">' +
      esc(article.authorPlaceholder) +
      '</p>' +
      '<p style="color:var(--af-muted);">' +
      esc(article.authorRolePlaceholder) +
      '</p></div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">' +
      '<span style="display:inline-flex;align-items:center;gap:0.375rem;font-size:0.75rem;color:var(--af-muted);margin-right:0.25rem;">' +
      icon('Share2', 14) +
      '<span>Share:</span></span>' +
      '<button type="button" id="copy-article-link" class="filter-tab" style="padding:0.4rem 0.75rem;font-size:0.75rem;display:inline-flex;align-items:center;gap:0.375rem;">' +
      icon('Copy', 14) +
      '<span>Copy Link</span></button>' +
      '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' +
      shareUrl +
      '" target="_blank" rel="noreferrer" class="filter-tab" style="padding:0.4rem 0.75rem;font-size:0.75rem;">LinkedIn</a>' +
      '<a href="https://twitter.com/intent/tweet?text=' +
      shareTitle +
      '&url=' +
      shareUrl +
      '" target="_blank" rel="noreferrer" class="filter-tab" style="padding:0.4rem 0.75rem;font-size:0.75rem;">X</a>' +
      '</div></div>' +
      '<div style="border-radius:1rem;overflow:hidden;border:1px solid rgba(255,255,255,0.15);background:var(--af-deep-black);margin-top:0.5rem;">' +
      renderResilientImage(article.heroImage, article.heroImageAlt, 'aspect-16-9', article.title, true) +
      '</div></div></header>' +
      '<div class="container section-pad-sm">' +
      '<div class="split-12" style="align-items:start;">' +
      '<aside class="col-span-4 sticky-aside" style="display:flex;flex-direction:column;gap:1.5rem;">' +
      '<div class="surface-card-lg" style="padding:1.5rem;display:flex;flex-direction:column;gap:1rem;">' +
      '<div class="text-neon" style="display:flex;align-items:center;gap:0.5rem;font-size:0.75rem;font-weight:600;">' +
      icon('BookOpen', 16) +
      '<span>Table of Contents</span></div>' +
      '<nav aria-label="Article sections" style="display:flex;flex-direction:column;gap:0.35rem;">' +
      article.sections
        .map(function (sec) {
          return (
            '<a href="#' +
            esc(sec.id) +
            '" class="toc-link' +
            (sec.level === 'h3' ? ' sub' : '') +
            '" data-scroll-target="' +
            esc(sec.id) +
            '">' +
            esc(sec.heading) +
            '</a>'
          );
        })
        .join('') +
      '</nav></div>' +
      '<div class="surface-card-lg bg-af-maroon-surface" style="padding:1.5rem;display:flex;flex-direction:column;gap:0.75rem;">' +
      '<h2 style="font-size:1rem;font-weight:700;">Need Help Applying This?</h2>' +
      '<p style="font-size:0.875rem;color:var(--af-muted);line-height:1.55;">Share your current campaign challenges with AD FARMS to map out a tailored channel plan.</p>' +
      '<div><a href="#/contact" class="btn btn-primary btn-sm"><span>Start Your Campaign</span>' +
      icon('ArrowRight', 14) +
      '</a></div></div></aside>' +
      '<div class="col-span-8 article-prose" style="display:flex;flex-direction:column;gap:2rem;">' +
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
      article.introduction
        .map(function (p) {
          return '<p class="intro-p">' + esc(p) + '</p>';
        })
        .join('') +
      '</div>' +
      '<section aria-label="Key Takeaways" class="surface-card-lg bg-af-maroon-surface" style="border-color:rgba(183,255,53,0.3);display:flex;flex-direction:column;gap:1rem;">' +
      '<h2 style="font-size:1.25rem;font-weight:700;">Key Takeaways</h2>' +
      '<ul style="display:flex;flex-direction:column;gap:0.75rem;">' +
      article.keyTakeaways
        .map(function (kt) {
          return (
            '<li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.9375rem;color:rgba(245,245,240,0.88);line-height:1.6;">' +
            '<span class="text-neon" style="margin-top:3px;flex-shrink:0;">' +
            icon('CheckCircle2', 16) +
            '</span><span>' +
            esc(kt) +
            '</span></li>'
          );
        })
        .join('') +
      '</ul></section>' +
      '<div style="display:flex;flex-direction:column;gap:2.5rem;">' +
      article.sections
        .map(function (sec, idx) {
          var fig =
            idx === splitIndex
              ? '<figure style="margin:0.5rem 0;display:flex;flex-direction:column;gap:0.625rem;">' +
                '<div style="border-radius:1rem;overflow:hidden;border:1px solid rgba(255,255,255,0.15);background:var(--af-deep-black);">' +
                renderResilientImage(article.secondaryImage, article.secondaryImageAlt, 'aspect-16-10', article.title, false) +
                '</div><figcaption style="font-size:0.75rem;color:var(--af-muted);">' +
                esc(article.secondaryImageAlt) +
                '</figcaption></figure>'
              : '';

          var bullets = sec.bulletPoints
            ? '<ul style="display:flex;flex-direction:column;gap:0.625rem;">' +
              sec.bulletPoints
                .map(function (b) {
                  return (
                    '<li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.9375rem;color:rgba(245,245,240,0.86);line-height:1.65;">' +
                    '<span style="width:6px;height:6px;border-radius:9999px;background:var(--af-neon);margin-top:0.6rem;flex-shrink:0;"></span><span>' +
                    esc(b) +
                    '</span></li>'
                  );
                })
                .join('') +
              '</ul>'
            : '';

          var ilink = sec.internalLink
            ? '<div><a href="' +
              esc(sec.internalLink.to) +
              '" class="text-neon" style="display:inline-flex;align-items:center;gap:0.375rem;font-size:0.875rem;font-weight:600;">' +
              '<span>' +
              esc(sec.internalLink.label) +
              '</span>' +
              icon('ArrowUpRight', 16) +
              '</a></div>'
            : '';

          var headingTag =
            sec.level === 'h2' ? '<h2>' + esc(sec.heading) + '</h2>' : '<h3>' + esc(sec.heading) + '</h3>';

          return (
            fig +
            '<section id="' +
            esc(sec.id) +
            '" style="scroll-margin-top:6rem;display:flex;flex-direction:column;gap:1rem;">' +
            headingTag +
            sec.paragraphs
              .map(function (p) {
                return '<p>' + esc(p) + '</p>';
              })
              .join('') +
            bullets +
            ilink +
            '</section>'
          );
        })
        .join('') +
      '</div></div></div></div></article>' +
      '<section class="section-pad-sm bg-af-maroon-deep border-top-subtle">' +
      '<div class="container">' +
      '<h2 class="section-title-md" style="font-size:1.75rem;margin-bottom:2rem;">Related Advertising Services</h2>' +
      '<div class="grid-3">' +
      relatedServices.map(renderServiceCard).join('') +
      '</div>' +
      '<div style="margin-top:3.5rem;padding-top:3rem;border-top:1px solid rgba(255,255,255,0.1);">' +
      '<h3 style="font-size:1.25rem;font-weight:700;margin-bottom:1.5rem;">Continue Reading</h3>' +
      '<div class="grid-2">' +
      otherArticles
        .map(function (other) {
          return (
            '<a href="#/blogs/' +
            esc(other.slug) +
            '" class="surface-card af-neon-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">' +
            '<div><p class="text-neon" style="font-size:0.75rem;font-weight:500;margin-bottom:0.5rem;">' +
            esc(other.category) +
            ' · ' +
            esc(other.readingTime) +
            '</p><h4 style="font-size:1.125rem;font-weight:700;color:var(--af-white);">' +
            esc(other.title) +
            '</h4></div>' +
            '<span class="text-neon" style="display:inline-flex;align-items:center;gap:0.375rem;font-size:0.75rem;font-weight:600;"><span>Read Article</span>' +
            icon('ArrowUpRight', 14) +
            '</span></a>'
          );
        })
        .join('') +
      '</div></div></div></section></main>'
    );
  }

  function renderContactFormHTML() {
    var v = state.formValues;
    var err = state.formErrors;

    if (state.formStatus === 'success') {
      return (
        '<div class="form-card bg-af-maroon-surface" style="border-color:rgba(183,255,53,0.5);display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="icon-box" style="width:3rem;height:3rem;background:rgba(183,255,53,0.15);border-color:rgba(183,255,53,0.4);">' +
        icon('CheckCircle2', 24) +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:0.5rem;">' +
        '<h3 style="font-size:1.5rem;font-weight:700;">Campaign Brief Validated (Demo Preview)</h3>' +
        '<p class="lead-copy" style="font-size:0.9375rem;">Thank you, <span class="text-neon" style="font-weight:600;">' +
        esc(v.fullName) +
        '</span>. Your campaign brief for <strong style="color:var(--af-white);">' +
        esc(v.businessName) +
        '</strong> has been validated locally in this static browser demonstration.</p>' +
        '<p style="font-size:0.75rem;color:var(--af-muted);">Note: Because this website runs purely in your browser without a backend server, no inquiry data was transmitted to an external agency inbox.</p>' +
        '</div>' +
        '<div class="surface-card" style="background:rgba(8,9,9,0.8);font-size:0.8125rem;color:var(--af-muted);display:flex;flex-direction:column;gap:0.5rem;">' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.5rem 1.5rem;">' +
        '<span><strong style="color:var(--af-white);">Platforms:</strong> ' +
        esc(v.platforms.join(', ')) +
        '</span>' +
        '<span><strong style="color:var(--af-white);">Budget Range:</strong> ' +
        esc(v.budget) +
        '</span></div>' +
        '<p><strong style="color:var(--af-white);">Primary Goal:</strong> ' +
        esc(v.goals) +
        '</p></div>' +
        '<div><button type="button" id="contact-form-reset" class="btn btn-outline btn-sm">Submit Another Sample Inquiry</button></div>' +
        '</div>'
      );
    }

    var PLATFORM_OPTIONS = [
      'Google Ads',
      'Meta Ads (Facebook & Instagram)',
      'ChatGPT & AI Advertising',
      'TikTok & Short Video Ads',
      'LinkedIn & B2B Ads',
      'Creative & Display Advertising'
    ];
    var BUDGET_RANGES = [
      'Under $2,500 / month',
      '$2,500 – $5,000 / month',
      '$5,000 – $15,000 / month',
      '$15,000 – $35,000 / month',
      '$35,000+ / month',
      'Not finalized yet'
    ];
    var INDUSTRY_OPTIONS = [
      'E-commerce & Retail',
      'Beauty & Skincare',
      'Fashion & Apparel',
      'B2B SaaS & Technology',
      'Real Estate & Architecture',
      'Education & Training',
      'Healthcare & Wellness',
      'Local & Hospitality Business',
      'Professional & Financial Services',
      'Other Industry'
    ];
    var GOAL_OPTIONS = [
      'Generate Qualified Leads',
      'Scale E-commerce Sales',
      'Launch a New Product or Brand',
      'Build B2B Sales Pipeline',
      'Improve Creative Performance & CTR',
      'Expand Into Multi-Platform Advertising'
    ];

    var alertHtml =
      state.formStatus === 'error' && Object.keys(err).length > 0
        ? '<div role="alert" class="form-alert">' +
          '<span class="text-neon" style="flex-shrink:0;margin-top:2px;">' +
          icon('AlertCircle', 20) +
          '</span>' +
          '<div><p style="font-weight:600;">Please review the highlighted fields below.</p><p style="font-size:0.75rem;color:rgba(245,245,240,0.8);margin-top:2px;">Complete all required business and campaign requirements before submitting.</p></div></div>'
        : '';

    return (
      '<form id="adfarms-contact-form" class="form-card" novalidate style="display:flex;flex-direction:column;gap:1.5rem;">' +
      alertHtml +
      '<div class="grid-2" style="gap:1.25rem;">' +
      '<div><label for="fullName" class="form-label">Full Name <span class="text-neon">*</span></label>' +
      '<input id="fullName" name="fullName" type="text" value="' +
      esc(v.fullName) +
      '" placeholder="Alex Morgan" class="form-control' +
      (err.fullName ? ' invalid' : '') +
      '"/>' +
      (err.fullName ? '<p class="field-error">' + esc(err.fullName) + '</p>' : '') +
      '</div>' +
      '<div><label for="email" class="form-label">Email Address <span class="text-neon">*</span></label>' +
      '<input id="email" name="email" type="email" value="' +
      esc(v.email) +
      '" placeholder="alex@company.com" class="form-control' +
      (err.email ? ' invalid' : '') +
      '"/>' +
      (err.email ? '<p class="field-error">' + esc(err.email) + '</p>' : '') +
      '</div></div>' +
      '<div class="grid-2" style="gap:1.25rem;">' +
      '<div><label for="phone" class="form-label">Phone / WhatsApp Number <span class="text-neon">*</span></label>' +
      '<input id="phone" name="phone" type="tel" value="' +
      esc(v.phone) +
      '" placeholder="+1 (555) 234-5678" class="form-control' +
      (err.phone ? ' invalid' : '') +
      '"/>' +
      (err.phone ? '<p class="field-error">' + esc(err.phone) + '</p>' : '') +
      '</div>' +
      '<div><label for="businessName" class="form-label">Business Name <span class="text-neon">*</span></label>' +
      '<input id="businessName" name="businessName" type="text" value="' +
      esc(v.businessName) +
      '" placeholder="Northbridge Studio" class="form-control' +
      (err.businessName ? ' invalid' : '') +
      '"/>' +
      (err.businessName ? '<p class="field-error">' + esc(err.businessName) + '</p>' : '') +
      '</div></div>' +
      '<div class="grid-2" style="gap:1.25rem;">' +
      '<div><label for="websiteUrl" class="form-label">Website URL <span class="text-neon">*</span></label>' +
      '<input id="websiteUrl" name="websiteUrl" type="url" value="' +
      esc(v.websiteUrl) +
      '" placeholder="https://yourbusiness.com" class="form-control' +
      (err.websiteUrl ? ' invalid' : '') +
      '"/>' +
      (err.websiteUrl ? '<p class="field-error">' + esc(err.websiteUrl) + '</p>' : '') +
      '</div>' +
      '<div><label for="industry" class="form-label">Business Industry <span class="text-neon">*</span></label>' +
      '<select id="industry" name="industry" class="form-control' +
      (err.industry ? ' invalid' : '') +
      '">' +
      '<option value="">Select industry...</option>' +
      INDUSTRY_OPTIONS.map(function (opt) {
        return '<option value="' + esc(opt) + '"' + (v.industry === opt ? ' selected' : '') + '>' + esc(opt) + '</option>';
      }).join('') +
      '</select>' +
      (err.industry ? '<p class="field-error">' + esc(err.industry) + '</p>' : '') +
      '</div></div>' +
      '<div><label for="description" class="form-label">Product or Service Description <span class="text-neon">*</span></label>' +
      '<textarea id="description" name="description" rows="3" placeholder="Describe what you sell, average order/contract value context, and your primary geographic markets." class="form-control' +
      (err.description ? ' invalid' : '') +
      '">' +
      esc(v.description) +
      '</textarea>' +
      (err.description ? '<p class="field-error">' + esc(err.description) + '</p>' : '') +
      '</div>' +
      '<div>' +
      '<span class="form-label" style="margin-bottom:0.625rem;">Advertising Platforms Interested In <span class="text-neon">*</span> <span style="color:var(--af-muted);font-weight:400;">(Select all that apply)</span></span>' +
      '<div class="platform-grid">' +
      PLATFORM_OPTIONS.map(function (p) {
        var selected = v.platforms.indexOf(p) !== -1;
        return (
          '<button type="button" class="platform-chip-btn' +
          (selected ? ' selected' : '') +
          '" data-platform-option="' +
          esc(p) +
          '" aria-pressed="' +
          selected +
          '">' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
          esc(p) +
          '</span>' +
          (selected ? '<span class="text-neon">' + icon('CheckCircle2', 16) + '</span>' : '') +
          '</button>'
        );
      }).join('') +
      '</div>' +
      (err.platforms ? '<p class="field-error">' + esc(err.platforms) + '</p>' : '') +
      '</div>' +
      '<div class="grid-2" style="gap:1.25rem;">' +
      '<div><label for="budget" class="form-label">Monthly Advertising Budget Range <span class="text-neon">*</span></label>' +
      '<select id="budget" name="budget" class="form-control' +
      (err.budget ? ' invalid' : '') +
      '">' +
      '<option value="">Select budget range...</option>' +
      BUDGET_RANGES.map(function (opt) {
        return '<option value="' + esc(opt) + '"' + (v.budget === opt ? ' selected' : '') + '>' + esc(opt) + '</option>';
      }).join('') +
      '</select>' +
      (err.budget ? '<p class="field-error">' + esc(err.budget) + '</p>' : '') +
      '</div>' +
      '<div><label for="goals" class="form-label">Business Goals <span class="text-neon">*</span></label>' +
      '<select id="goals" name="goals" class="form-control' +
      (err.goals ? ' invalid' : '') +
      '">' +
      '<option value="">Select primary goal...</option>' +
      GOAL_OPTIONS.map(function (opt) {
        return '<option value="' + esc(opt) + '"' + (v.goals === opt ? ' selected' : '') + '>' + esc(opt) + '</option>';
      }).join('') +
      '</select>' +
      (err.goals ? '<p class="field-error">' + esc(err.goals) + '</p>' : '') +
      '</div></div>' +
      '<div><label for="targetAudience" class="form-label">Target Audience <span class="text-neon">*</span></label>' +
      '<input id="targetAudience" name="targetAudience" type="text" value="' +
      esc(v.targetAudience) +
      '" placeholder="e.g. Operations Directors at mid-market logistics firms, or skincare buyers aged 25–45" class="form-control' +
      (err.targetAudience ? ' invalid' : '') +
      '"/>' +
      (err.targetAudience ? '<p class="field-error">' + esc(err.targetAudience) + '</p>' : '') +
      '</div>' +
      '<div><label for="additionalRequirements" class="form-label">Additional Requirements <span style="color:var(--af-muted);font-weight:400;">(Optional)</span></label>' +
      '<textarea id="additionalRequirements" name="additionalRequirements" rows="3" placeholder="Share launch timelines, current ad account context, or creative preferences." class="form-control">' +
      esc(v.additionalRequirements) +
      '</textarea></div>' +
      '<div style="padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">' +
      '<p style="font-size:0.75rem;color:var(--af-muted);">Frontend demonstration form — validates inputs locally without transmitting to an external server.</p>' +
      '<button type="submit" id="contact-submit-btn" class="btn btn-primary" style="min-height:44px;">' +
      (state.formStatus === 'submitting' ? '<span>Validating Inquiry...</span>' : '<span>Submit My Inquiry</span>' + icon('Send', 16)) +
      '</button></div></form>'
    );
  }

  function renderContactPage() {
    updateSeo(
      'Contact Us – Start Your Campaign With AD FARMS',
      'Tell AD FARMS about your business, advertising goals, budget range, and target audience to begin planning your next digital campaign.'
    );

    return (
      '<main class="page-top-offset bg-af-black page-enter">' +
      '<section class="section-pad-sm bg-af-hero border-bottom-subtle">' +
      '<div class="container">' +
      '<div style="max-width:48rem;display:flex;flex-direction:column;gap:1.25rem;">' +
      '<p class="kicker" style="margin-bottom:0;">Start a Conversation</p>' +
      '<h1 class="page-hero-title">Let&apos;s Build Your Next Winning Campaign.</h1>' +
      '<p class="lead-copy">Tell us about your business, your advertising goals and the challenges you want to solve. Our team will review your requirements and get back to you.</p>' +
      '</div></div></section>' +
      '<section class="section-pad">' +
      '<div class="container">' +
      '<div class="split-12" style="align-items:start;">' +
      '<div class="col-span-4" style="display:flex;flex-direction:column;gap:1.75rem;">' +
      '<div class="surface-card-lg bg-af-maroon-surface" style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<h2 style="font-size:1.25rem;font-weight:700;">What Happens After You Submit</h2>' +
      '<ul style="display:flex;flex-direction:column;gap:1rem;font-size:0.875rem;color:var(--af-muted);">' +
      '<li style="display:flex;align-items:flex-start;gap:0.75rem;"><span class="text-neon" style="margin-top:2px;">' +
      icon('CheckCircle2', 16) +
      '</span><span><strong style="color:var(--af-white);">01. Funnel &amp; Channel Review:</strong> We examine your website offer, landing flow, and selected platforms.</span></li>' +
      '<li style="display:flex;align-items:flex-start;gap:0.75rem;"><span class="text-neon" style="margin-top:2px;">' +
      icon('CheckCircle2', 16) +
      '</span><span><strong style="color:var(--af-white);">02. Creative Angle Audit:</strong> We identify immediate hook and visual positioning opportunities for your buyers.</span></li>' +
      '<li style="display:flex;align-items:flex-start;gap:0.75rem;"><span class="text-neon" style="margin-top:2px;">' +
      icon('CheckCircle2', 16) +
      '</span><span><strong style="color:var(--af-white);">03. Structured Roadmap:</strong> Receive a clear channel prioritization plan aligned with your monthly budget range.</span></li>' +
      '</ul></div>' +
      '<div class="surface-card-lg" style="display:flex;flex-direction:column;gap:1rem;">' +
      '<h2 style="font-size:1.125rem;font-weight:700;">Agency Contact (Sample Info)</h2>' +
      '<div style="display:flex;flex-direction:column;gap:0.75rem;font-size:0.875rem;color:var(--af-muted);">' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span class="text-neon">' +
      icon('Mail', 16) +
      '</span><span>hello@adfarms.example</span></div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span class="text-neon">' +
      icon('Phone', 16) +
      '</span><span>+1 (555) 019-4820 (Sample)</span></div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span class="text-neon">' +
      icon('MapPin', 16) +
      '</span><span>New York · London · Dubai (Demo)</span></div>' +
      '</div></div>' +
      '<div class="surface-card-lg" style="display:flex;flex-direction:column;gap:0.75rem;">' +
      '<h2 style="font-size:1rem;font-weight:700;">Explore Specific Services</h2>' +
      '<div style="display:flex;flex-direction:column;gap:0.35rem;">' +
      SERVICES.map(function (s) {
        return (
          '<a href="#/services/' +
          esc(s.slug) +
          '" style="display:flex;align-items:center;justify-content:space-between;font-size:0.875rem;color:var(--af-muted);padding:0.25rem 0;">' +
          '<span>' +
          esc(s.index) +
          '. ' +
          esc(s.title) +
          '</span>' +
          icon('ArrowUpRight', 14) +
          '</a>'
        );
      }).join('') +
      '</div></div></div>' +
      '<div class="col-span-8" id="contact-form-mount">' +
      renderContactFormHTML() +
      '</div></div></div></section></main>'
    );
  }

  /* =========================================================
     9. ROUTER & INTERACTIVE HANDLERS
     ========================================================= */
  function getRoutePath() {
    var hash = window.location.hash || '#/';
    if (hash.indexOf('#/') === 0) {
      return hash.slice(1);
    }
    var pathname = window.location.pathname || '/';
    return pathname === '/index.html' ? '/' : pathname;
  }

  function updateActiveNav(path) {
    var navLinks = document.querySelectorAll('.nav-link[data-nav]');
    navLinks.forEach(function (el) {
      var target = el.getAttribute('data-nav');
      var isMatch =
        (target === 'home' && path === '/') ||
        (target === 'about' && path === '/about') ||
        (target === 'services' && path.indexOf('/services') === 0) ||
        (target === 'blogs' && path.indexOf('/blogs') === 0) ||
        (target === 'contact' && path === '/contact');
      el.classList.toggle('active', isMatch);
    });
  }

  function observeReveals() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function bindDynamicViewEvents() {
    /* Portfolio filter tabs */
    document.querySelectorAll('[data-portfolio-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.portfolioCategory = btn.getAttribute('data-portfolio-cat');
        document.querySelectorAll('[data-portfolio-cat]').forEach(function (b) {
          var active = b.getAttribute('data-portfolio-cat') === state.portfolioCategory;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        var grid = document.getElementById('portfolio-grid');
        if (grid) {
          grid.innerHTML = renderPortfolioGridHTML();
          bindConceptButtons();
        }
      });
    });

    bindConceptButtons();
    bindProcessEvents();
    bindTestimonialEvents();
    bindBlogFilterEvents();
    bindServiceChartEvents();
    bindBlogShareEvents();
    bindContactFormEvents();
    bindScrollTargetLinks();
  }

  function bindConceptButtons() {
    document.querySelectorAll('.portfolio-inspect-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-concept-id');
        var concept = PORTFOLIO_CONCEPTS.find(function (c) {
          return c.id === id;
        });
        if (concept) openConceptModal(concept);
      });
    });
  }

  function bindProcessEvents() {
    var mount = document.getElementById('process-mount');
    if (!mount) return;
    mount.querySelectorAll('.process-step-btn').forEach(function (btn) {
      var activate = function () {
        state.processIndex = Number(btn.getAttribute('data-step-index')) || 0;
        mount.querySelectorAll('.process-step-btn').forEach(function (b, idx) {
          b.classList.toggle('active', idx === state.processIndex);
        });
      };
      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
    });
  }

  function bindTestimonialEvents() {
    var mount = document.getElementById('testimonials-mount');
    if (!mount) return;
    var prevBtn = document.getElementById('testimonial-prev');
    var nextBtn = document.getElementById('testimonial-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.testimonialIndex = (state.testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
        mount.innerHTML = renderTestimonialsSectionHTML();
        bindTestimonialEvents();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.testimonialIndex = (state.testimonialIndex + 1) % TESTIMONIALS.length;
        mount.innerHTML = renderTestimonialsSectionHTML();
        bindTestimonialEvents();
      });
    }
    mount.querySelectorAll('[data-testimonial-dot]').forEach(function (dot) {
      dot.addEventListener('click', function () {
        state.testimonialIndex = Number(dot.getAttribute('data-testimonial-dot')) || 0;
        mount.innerHTML = renderTestimonialsSectionHTML();
        bindTestimonialEvents();
      });
    });
  }

  function bindBlogFilterEvents() {
    document.querySelectorAll('[data-blog-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.blogCategory = btn.getAttribute('data-blog-cat');
        document.querySelectorAll('[data-blog-cat]').forEach(function (b) {
          var active = b.getAttribute('data-blog-cat') === state.blogCategory;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        var grid = document.getElementById('blogs-grid');
        if (grid) {
          var visible =
            state.blogCategory === 'All'
              ? BLOG_ARTICLES
              : BLOG_ARTICLES.filter(function (a) {
                  return a.category === state.blogCategory;
                });
          grid.innerHTML = visible.map(renderBlogCard).join('');
          observeReveals();
        }
      });
    });
  }

  function bindServiceChartEvents() {
    var box = document.getElementById('service-chart-box');
    var tooltip = document.getElementById('service-chart-tooltip');
    if (!box || !tooltip) return;

    box.querySelectorAll('.chart-bar-group').forEach(function (group) {
      group.addEventListener('mousemove', function (e) {
        var rect = box.getBoundingClientRect();
        var stage = group.getAttribute('data-stage');
        var strat = group.getAttribute('data-strategy');
        var creat = group.getAttribute('data-creative');
        var opt = group.getAttribute('data-opt');

        tooltip.innerHTML =
          '<p style="font-weight:700;margin-bottom:4px;color:var(--af-neon);">' +
          esc(stage) +
          '</p>' +
          '<p>Strategy &amp; Targeting: <strong class="font-mono-tabular">' +
          esc(strat) +
          '%</strong></p>' +
          '<p>Creative Craft: <strong class="font-mono-tabular">' +
          esc(creat) +
          '%</strong></p>' +
          '<p>Optimization: <strong class="font-mono-tabular">' +
          esc(opt) +
          '%</strong></p>';
        tooltip.classList.remove('hidden');

        var left = e.clientX - rect.left + 12;
        if (left + 185 > rect.width) left = e.clientX - rect.left - 190;
        var top = Math.max(8, e.clientY - rect.top - 48);
        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
      });
      group.addEventListener('mouseleave', function () {
        tooltip.classList.add('hidden');
      });
    });
  }

  function bindBlogShareEvents() {
    var copyBtn = document.getElementById('copy-article-link');
    if (!copyBtn) return;
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          copyBtn.innerHTML = icon('Check', 14, 'text-neon') + '<span>Copied</span>';
          window.setTimeout(function () {
            copyBtn.innerHTML = icon('Copy', 14) + '<span>Copy Link</span>';
          }, 2000);
        });
      }
    });
  }

  function bindScrollTargetLinks() {
    document.querySelectorAll('[data-scroll-target]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('data-scroll-target');
        var el = document.getElementById(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* =========================================================
     10. CONTACT FORM VALIDATION & STATE
     ========================================================= */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function isValidUrl(url) {
    var trimmed = url.trim();
    if (!trimmed) return false;
    try {
      var normalized = /^https?:\/\//i.test(trimmed) ? trimmed : 'https://' + trimmed;
      var parsed = new URL(normalized);
      return parsed.hostname.indexOf('.') !== -1;
    } catch (e) {
      return false;
    }
  }

  function validateContactForm() {
    var v = state.formValues;
    var err = {};

    if (!v.fullName.trim()) err.fullName = 'Please enter your full name.';
    if (!v.email.trim()) err.email = 'Please enter your email address.';
    else if (!isValidEmail(v.email)) err.email = 'Please enter a valid email address.';

    if (!v.phone.trim() || v.phone.replace(/\D/g, '').length < 7) {
      err.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!v.businessName.trim()) err.businessName = 'Please enter your business name.';
    if (!v.websiteUrl.trim()) err.websiteUrl = 'Please enter your website URL.';
    else if (!isValidUrl(v.websiteUrl)) {
      err.websiteUrl = 'Please enter a valid domain or URL (e.g. https://yourbrand.com).';
    }
    if (!v.industry) err.industry = 'Please select your business industry.';
    if (!v.description.trim() || v.description.trim().length < 15) {
      err.description = 'Please describe your product or service (at least 15 characters).';
    }
    if (v.platforms.length === 0) err.platforms = 'Select at least one advertising platform of interest.';
    if (!v.budget) err.budget = 'Please choose an estimated monthly advertising budget range.';
    if (!v.targetAudience.trim()) err.targetAudience = 'Please describe your target audience.';
    if (!v.goals) err.goals = 'Please choose your primary business goal.';

    return err;
  }

  function bindContactFormEvents() {
    var mount = document.getElementById('contact-form-mount');
    if (!mount) return;

    var resetBtn = document.getElementById('contact-form-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.formValues = {
          fullName: '',
          email: '',
          phone: '',
          businessName: '',
          websiteUrl: '',
          industry: '',
          description: '',
          platforms: [],
          budget: '',
          targetAudience: '',
          goals: '',
          additionalRequirements: ''
        };
        state.formErrors = {};
        state.formStatus = 'idle';
        mount.innerHTML = renderContactFormHTML();
        bindContactFormEvents();
      });
      return;
    }

    var form = document.getElementById('adfarms-contact-form');
    if (!form) return;

    ['fullName', 'email', 'phone', 'businessName', 'websiteUrl', 'industry', 'description', 'budget', 'goals', 'targetAudience', 'additionalRequirements'].forEach(function (field) {
      var input = document.getElementById(field);
      if (!input) return;
      var evtName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(evtName, function () {
        state.formValues[field] = input.value;
        if (state.formErrors[field]) {
          delete state.formErrors[field];
          input.classList.remove('invalid');
          var errEl = input.parentNode.querySelector('.field-error');
          if (errEl) errEl.remove();
        }
      });
    });

    form.querySelectorAll('[data-platform-option]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-platform-option');
        var idx = state.formValues.platforms.indexOf(val);
        if (idx === -1) state.formValues.platforms.push(val);
        else state.formValues.platforms.splice(idx, 1);
        delete state.formErrors.platforms;
        mount.innerHTML = renderContactFormHTML();
        bindContactFormEvents();
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var validationErrors = validateContactForm();
      if (Object.keys(validationErrors).length > 0) {
        state.formErrors = validationErrors;
        state.formStatus = 'error';
        mount.innerHTML = renderContactFormHTML();
        bindContactFormEvents();
        return;
      }

      state.formErrors = {};
      state.formStatus = 'submitting';
      mount.innerHTML = renderContactFormHTML();

      window.setTimeout(function () {
        state.formStatus = 'success';
        mount.innerHTML = renderContactFormHTML();
        bindContactFormEvents();
      }, 650);
    });
  }

  /* =========================================================
     11. MODALS (Portfolio Concept & Legal Notices)
     ========================================================= */
  function openConceptModal(concept) {
    var modal = document.getElementById('concept-modal');
    var mediaEl = document.getElementById('concept-modal-media');
    var metaEl = document.getElementById('concept-modal-meta');
    var titleEl = document.getElementById('concept-modal-title');
    var detailsEl = document.getElementById('concept-modal-details');
    var headEl = document.getElementById('concept-modal-headline');
    var subEl = document.getElementById('concept-modal-subcopy');
    var ctaEl = document.getElementById('concept-modal-cta');

    mediaEl.innerHTML = concept.image
      ? renderResilientImage(concept.image, concept.imageAlt, 'aspect-16-9', concept.conceptName, false)
      : '';
    metaEl.textContent = concept.sampleLabel + ' · ' + concept.platformFocus.join(', ');
    titleEl.textContent = concept.conceptName;
    detailsEl.innerHTML =
      '<div><strong style="color:var(--af-white);">Campaign Objective: </strong>' +
      esc(concept.objective) +
      '</div>' +
      '<div><strong style="color:var(--af-white);">Creative Direction: </strong>' +
      esc(concept.creativeDirection) +
      '</div>';
    headEl.textContent = concept.adHeadline;
    subEl.textContent = concept.adSubcopy;
    ctaEl.textContent = 'CTA: ' + concept.adCta;

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeConceptModal() {
    var modal = document.getElementById('concept-modal');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  function openLegalModal(type) {
    var modal = document.getElementById('legal-modal');
    var titleEl = document.getElementById('legal-modal-title');
    var textEl = document.getElementById('legal-modal-text');

    if (type === 'privacy') {
      titleEl.textContent = 'Privacy Policy (Demo Notice)';
      textEl.textContent =
        'This AD FARMS showcase operates entirely client-side as a static frontend presentation. Inquiry form inputs are validated locally in your browser and are never stored in a database or transmitted to external servers.';
    } else {
      titleEl.textContent = 'Terms & Conditions (Demo Notice)';
      textEl.textContent =
        'All case concepts, testimonial entries, and strategy framework charts presented on this website are illustrative demonstration materials designed to showcase AD FARMS capabilities without claiming verified client performance statistics.';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeLegalModal() {
    var modal = document.getElementById('legal-modal');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  /* =========================================================
     12. ROUTE DISPATCHER & CHROME INITIALIZATION
     ========================================================= */
  function renderCurrentRoute() {
    var path = getRoutePath();
    var view = document.getElementById('app-view');
    if (!view) return;

    var html = '';
    if (path === '/' || path === '') {
      html = renderHomePage();
    } else if (path === '/about') {
      html = renderAboutPage();
    } else if (path === '/services') {
      html = renderServicesPage();
    } else if (path.indexOf('/services/') === 0) {
      html = renderServiceDetailPage(path.replace('/services/', ''));
    } else if (path === '/blogs') {
      html = renderBlogsPage();
    } else if (path.indexOf('/blogs/') === 0) {
      html = renderBlogDetailPage(path.replace('/blogs/', ''));
    } else if (path === '/contact') {
      html = renderContactPage();
    } else {
      html = renderHomePage();
    }

    view.innerHTML = html;
    updateActiveNav(path);
    closeMobileMenu();
    closeServicesDropdown();
    window.scrollTo({ top: 0, behavior: 'auto' });
    observeReveals();
    bindDynamicViewEvents();
  }

  function closeMobileMenu() {
    var drawer = document.getElementById('mobile-nav-drawer');
    var toggle = document.getElementById('mobile-menu-toggle');
    var openIcon = document.getElementById('icon-menu-open');
    var closeIcon = document.getElementById('icon-menu-close');
    if (!drawer || !toggle) return;
    drawer.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    if (openIcon) openIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
    updateHeaderScrollState();
  }

  function closeServicesDropdown() {
    var dd = document.getElementById('services-dropdown');
    var trig = document.getElementById('services-dropdown-trigger');
    if (dd) dd.classList.remove('open');
    if (trig) trig.setAttribute('aria-expanded', 'false');
  }

  function updateHeaderScrollState() {
    var header = document.getElementById('site-header');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!header) return;
    var isDrawerOpen = drawer && !drawer.classList.contains('hidden');
    header.classList.toggle('scrolled', window.scrollY > 24 || isDrawerOpen);
  }

  function initChrome() {
    /* Populate header Services dropdown & mobile submenu */
    var dropdownList = document.getElementById('dropdown-services-list');
    if (dropdownList) {
      dropdownList.innerHTML = SERVICES.map(function (s) {
        return (
          '<a href="#/services/' +
          esc(s.slug) +
          '" class="dropdown-item" role="menuitem">' +
          '<div><div class="dropdown-item-title">' +
          esc(s.index) +
          '. ' +
          esc(s.title) +
          '</div><div class="dropdown-item-sub">' +
          esc(s.tagline) +
          '</div></div>' +
          icon('ArrowUpRight', 16) +
          '</a>'
        );
      }).join('');
    }

    var mobileSub = document.getElementById('mobile-services-list');
    if (mobileSub) {
      mobileSub.innerHTML =
        '<a href="#/services" class="mobile-sublink mobile-sublink-highlight">All Services Overview</a>' +
        SERVICES.map(function (s) {
          return (
            '<a href="#/services/' +
            esc(s.slug) +
            '" class="mobile-sublink">' +
            esc(s.index) +
            '. ' +
            esc(s.title) +
            '</a>'
          );
        }).join('');
    }

    /* Populate Footer lists & year */
    var footerServices = document.getElementById('footer-services-list');
    if (footerServices) {
      footerServices.innerHTML = SERVICES.map(function (s) {
        return '<li><a href="#/services/' + esc(s.slug) + '">' + esc(s.shortTitle) + '</a></li>';
      }).join('');
    }

    var footerBlogs = document.getElementById('footer-blogs-list');
    if (footerBlogs) {
      footerBlogs.innerHTML = BLOG_ARTICLES.map(function (a) {
        return (
          '<li><a href="#/blogs/' +
          esc(a.slug) +
          '" class="footer-list-clamp">' +
          esc(a.title) +
          '</a></li>'
        );
      }).join('');
    }

    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* Desktop Services Dropdown interactions */
    var dd = document.getElementById('services-dropdown');
    var ddTrig = document.getElementById('services-dropdown-trigger');
    if (dd && ddTrig) {
      dd.addEventListener('mouseenter', function () {
        dd.classList.add('open');
        ddTrig.setAttribute('aria-expanded', 'true');
      });
      dd.addEventListener('mouseleave', function () {
        closeServicesDropdown();
      });
      ddTrig.addEventListener('click', function () {
        var willOpen = !dd.classList.contains('open');
        dd.classList.toggle('open', willOpen);
        ddTrig.setAttribute('aria-expanded', String(willOpen));
      });
      document.addEventListener('mousedown', function (e) {
        if (!dd.contains(e.target)) closeServicesDropdown();
      });
    }

    /* Mobile drawer toggle */
    var mobileBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    var openIcon = document.getElementById('icon-menu-open');
    var closeIcon = document.getElementById('icon-menu-close');
    if (mobileBtn && drawer) {
      mobileBtn.addEventListener('click', function () {
        var isHidden = drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden', !isHidden);
        mobileBtn.setAttribute('aria-expanded', String(isHidden));
        if (openIcon) openIcon.classList.toggle('hidden', isHidden);
        if (closeIcon) closeIcon.classList.toggle('hidden', !isHidden);
        updateHeaderScrollState();
      });
    }

    var mobileSvcToggle = document.getElementById('mobile-services-toggle');
    if (mobileSvcToggle && mobileSub) {
      mobileSvcToggle.addEventListener('click', function () {
        var isHidden = mobileSub.classList.contains('hidden');
        mobileSub.classList.toggle('hidden', !isHidden);
        mobileSvcToggle.setAttribute('aria-expanded', String(isHidden));
      });
    }

    /* Modals */
    var cModal = document.getElementById('concept-modal');
    var cClose = document.getElementById('concept-modal-close');
    var cAction = document.getElementById('concept-modal-action');
    if (cClose) cClose.addEventListener('click', closeConceptModal);
    if (cAction) cAction.addEventListener('click', closeConceptModal);
    if (cModal) {
      cModal.addEventListener('click', function (e) {
        if (e.target === cModal) closeConceptModal();
      });
    }

    var lModal = document.getElementById('legal-modal');
    var lClose = document.getElementById('legal-modal-close');
    var lOk = document.getElementById('legal-modal-ok');
    if (lClose) lClose.addEventListener('click', closeLegalModal);
    if (lOk) lOk.addEventListener('click', closeLegalModal);
    if (lModal) {
      lModal.addEventListener('click', function (e) {
        if (e.target === lModal) closeLegalModal();
      });
    }
    document.querySelectorAll('.legal-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLegalModal(btn.getAttribute('data-legal'));
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeConceptModal();
        closeLegalModal();
        closeServicesDropdown();
      }
    });

    /* Scroll handler for header & hero parallax */
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            updateHeaderScrollState();
            if (!prefersReducedMotion) {
              var heroMedia = document.getElementById('hero-parallax-media');
              var heroCard = document.getElementById('hero-parallax-card');
              var y = Math.min(window.scrollY, 700);
              if (heroMedia) heroMedia.style.transform = 'translate3d(0,' + (y * 0.06).toFixed(1) + 'px,0)';
              if (heroCard) heroCard.style.transform = 'translate3d(0,' + (-y * 0.04).toFixed(1) + 'px,0)';
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    updateHeaderScrollState();
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initChrome();
    renderCurrentRoute();
    window.addEventListener('hashchange', renderCurrentRoute);
  });
})();
