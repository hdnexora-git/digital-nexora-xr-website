// One landing page per service, each with its own keyword focus. An entry here creates the route, its meta
// tags and its prerendered HTML; also add the path to vercel.json and public/sitemap.xml.
export type ServicePageContent = {
  path: string;
  // False keeps the page out of search results; leave it out of public/sitemap.xml too.
  indexable: boolean;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  cta: string;
  intro: string[];
  includesTitle: string;
  includesLead: string;
  includes: { title: string; description: string }[];
  details: { title: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  related: { path: string; note: string }[];
};

export const servicePages: ServicePageContent[] = [
  {
    path: "/services/seo-services/",
    indexable: true,
    name: "SEO Services",
    metaTitle: "SEO Services in Coimbatore | SEO Company | HD Nexora",
    metaDescription:
      "Explore SEO services from HD Nexora in Coimbatore, including technical SEO, on-page optimisation, keyword research and performance reporting. Discuss your goals.",
    h1: "SEO Services in Coimbatore to Grow Your Google Visibility",
    cta: "Request an SEO consultation",
    intro: [
      "HD NEXORA WEBTEC is an SEO company in Coimbatore. Our SEO services are for businesses that want to be found by people already searching for what they sell.",
      "We fix what holds your website back, match each page to a real customer search and report on progress every month.",
    ],
    includesTitle: "What Our SEO Services Include",
    includesLead: "The exact scope depends on your website and goals, and is agreed in your proposal before work begins.",
    includes: [
      {
        title: "Website SEO Audit",
        description:
          "We review how search engines crawl, index and understand your website, then list the fixes in order of importance.",
      },
      {
        title: "Technical SEO",
        description: "We resolve the speed, mobile, indexing and structure problems that limit your search visibility.",
      },
      {
        title: "On-Page SEO",
        description: "We improve titles, headings, content, images and internal links so each page answers a clear search.",
      },
      {
        title: "Keyword Strategy and Reporting",
        description: "We study search intent and competitors, then track organic visibility and website traffic monthly.",
      },
    ],
    details: [
      {
        title: "Technical SEO Services",
        paragraphs: [
          "A technical SEO audit shows whether Google can reach and read your pages. We check website crawlability and indexing, the XML sitemap, robots.txt, structured data (schema markup) and the reports in Google Search Console.",
          "We also look at website speed, mobile SEO and Core Web Vitals, because slow or unstable pages frustrate visitors as well as search engines.",
        ],
      },
      {
        title: "On-Page SEO Services",
        paragraphs: [
          "On-page optimisation starts with keyword mapping: one main topic for each page, so your own pages do not compete with each other.",
          "From there we improve the title tag, meta description, headings, image descriptions, internal linking and the content itself, including important landing pages.",
        ],
      },
      {
        title: "Keyword Research and Content Planning",
        paragraphs: [
          "We look at the words your customers use, what they expect to find and which pages already compete for those searches.",
          "That research becomes a practical content plan: which pages to improve first, which questions to answer and which topics are not worth your time.",
        ],
      },
      {
        title: "SEO Reporting and Measurement",
        paragraphs: [
          "No agency controls Google's rankings. What we can control is the quality of the work: a technically sound website, useful content and steady improvement based on search data.",
          "We tell you what was done, what changed and what comes next, in plain language. Small businesses and startups get the same clear reporting as larger companies.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does SEO cost?",
        answer:
          "It depends on the size and condition of your website and on your competition. Share your website and goals, and we will prepare a quotation that lists the work included.",
      },
      {
        question: "Do you offer affordable SEO services for small businesses?",
        answer:
          "Yes. We can begin with the improvements most likely to matter for your website and expand the work later, instead of starting with a large scope.",
      },
      {
        question: "How long does SEO take to improve website ranking?",
        answer:
          "It depends on your website, competition and industry. SEO usually builds over several months, and we do not guarantee specific rankings.",
      },
      {
        question: "How do I choose the best SEO company?",
        answer:
          "Ask what will be done each month, how it will be reported and who will do it. Avoid any company that promises a guaranteed first position on Google.",
      },
    ],
    related: [
      { path: "/services/local-seo/", note: "visibility on Google Maps and in searches from nearby customers." },
      { path: "/services/website-development/", note: "a responsive website that gives your SEO work a sound base." },
    ],
  },
  {
    path: "/services/local-seo/",
    indexable: true,
    name: "Local SEO",
    metaTitle: "Local SEO Services in Coimbatore | HD Nexora",
    metaDescription:
      "Improve local search visibility with HD Nexora's Local SEO services in Coimbatore. Explore Google Business Profile support, local optimisation and reporting.",
    h1: "Local SEO Services in Coimbatore for Google Maps and Search",
    cta: "Discuss your local search visibility",
    intro: [
      "When someone nearby searches for your product or service, local SEO helps your business appear on Google Search and Google Maps.",
      "HD NEXORA WEBTEC provides local SEO services that help Coimbatore businesses turn local searches into calls, visits and enquiries.",
    ],
    includesTitle: "What Our Local SEO Work Covers",
    includesLead: "Local visibility comes from accurate business information, relevant content and genuine customer feedback.",
    includes: [
      {
        title: "Complete Business Profile",
        description:
          "We complete and correct your categories, services, opening hours, photos and description. Many people still know it as Google My Business.",
      },
      {
        title: "Google Business Profile Management",
        description: "We keep your profile accurate and active as your services, offers and opening hours change.",
      },
      {
        title: "Local Keyword Optimisation",
        description: "We align your website content with the services and places your customers actually search for.",
      },
      {
        title: "Business Listing Checks",
        description: "We check that your name, address and phone number match across your website and online listings.",
      },
    ],
    details: [
      {
        title: "Google Business Profile Optimisation",
        paragraphs: [
          "Your profile is often the first thing a nearby customer sees. We choose the most accurate categories, list your services clearly, correct your contact details and opening hours, and organise your photos.",
          "We also suggest a simple way to ask real customers for reviews and reply to them. We never use fake reviews, and Google makes the final decision on how a profile is shown.",
        ],
      },
      {
        title: "Google Maps SEO",
        paragraphs: [
          "Google considers relevance, distance and prominence when it shows local results. We cannot change how far a searcher is from you, so we focus on making your business more relevant and better known.",
          "That means a complete profile, a website that clearly describes your services, and a simple habit of asking real customers for honest reviews.",
        ],
      },
      {
        title: "Local Keyword and Landing Page Planning",
        paragraphs: [
          "We list the services you want to be found for and the areas you actually serve, then match them to the right pages on your website.",
          "We suggest a separate location page only when there is something useful and different to say about that area.",
        ],
      },
      {
        title: "Local Performance Reporting",
        paragraphs: [
          "When we manage your local SEO every month, you receive a monthly report. It explains what was done, what changed and what we suggest next.",
        ],
      },
      {
        title: "How Local SEO Differs From Traditional SEO",
        paragraphs: [
          "Traditional SEO improves how your website ranks for searches made anywhere. Local search optimisation focuses on people near you, including “near me” searches and map results.",
          "Local business SEO services suit any company that serves a particular area, whether customers visit your premises or you travel to them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I get local SEO as a monthly service?",
        answer:
          "Yes. Monthly work can cover local SEO activity and ongoing management of your Google Business Profile. The exact scope is agreed in your proposal.",
      },
      {
        question: "How can I improve my Google Maps ranking?",
        answer:
          "Verify your profile, choose the most accurate category, complete every section, add recent photos, reply to reviews and keep your business details consistent everywhere.",
      },
      {
        question: "Do I need a website for local SEO?",
        answer:
          "You can begin with a Google Business Profile alone. A website gives Google and customers more information, so the two work best together.",
      },
      {
        question: "Can you guarantee the top position on Google Maps?",
        answer:
          "No. Google decides local rankings, and position also varies with the searcher's location. We focus on improvements that support better visibility.",
      },
    ],
    related: [
      { path: "/services/seo-services/", note: "unpaid visibility in Google's organic search results." },
      { path: "/services/google-ads-management/", note: "paid ads on Google, charged separately from SEO work." },
    ],
  },
  {
    path: "/services/social-media-marketing/",
    indexable: true,
    name: "Social Media Marketing",
    metaTitle: "Social Media Marketing Agency in Coimbatore | HD Nexora",
    metaDescription:
      "Plan and manage your social media presence with HD Nexora in Coimbatore. Explore content planning, creative posts, publishing and performance reporting.",
    h1: "Social Media Marketing Agency in Coimbatore",
    cta: "Discuss your social media goals",
    intro: [
      "An active, consistent social media presence helps people recognise and trust your business before they contact you.",
      "As a social media marketing agency in Coimbatore, HD NEXORA WEBTEC handles everything from content planning to publishing and reporting, so you can stay focused on running your business.",
    ],
    includesTitle: "What Our Social Media Marketing Services Include",
    includesLead: "The number of posts and reels each month is agreed in your proposal.",
    includes: [
      {
        title: "Content Planning",
        description: "A monthly content calendar built around your products, audience and business goals.",
      },
      {
        title: "Social Media Content Creation",
        description: "Designed posts and short-form reels that keep your brand visible and consistent.",
      },
      {
        title: "Social Media Management",
        description: "Profile optimisation and regular management of your business accounts.",
      },
      {
        title: "Monthly Performance Report",
        description: "A clear report and strategy review showing what your audience responded to.",
      },
    ],
    details: [
      {
        title: "From Content Calendar to Published Post",
        paragraphs: [
          "Each month starts with a calendar covering themes, posts and reels. We then prepare the creatives, publish them and manage your accounts.",
          "At the end of the month we review the report with you and use it to plan the next calendar.",
        ],
      },
      {
        title: "Instagram and Facebook Marketing",
        paragraphs: [
          "Instagram marketing suits businesses with something to show, while Facebook remains useful for reaching local communities and sharing updates. We agree the right platforms with you before planning content.",
          "Organic content builds recognition over time. To reach new people sooner, it can be combined with paid social media advertising.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the advertising budget included in the monthly fee?",
        answer: "No. Advertising budgets and Meta Ads management fees are separate from the monthly social media fee.",
      },
      {
        question: "Do you shoot photos and videos?",
        answer:
          "We offer product photography as a separate service with its own quotation. Video shoots are not included unless your proposal says so.",
      },
      {
        question: "Is there a long-term contract?",
        answer: "No. Services run month to month unless something different is agreed in writing.",
      },
    ],
    related: [
      { path: "/services/meta-ads-management/", note: "paid advertising on Facebook and Instagram, separate from organic posting." },
      { path: "/services/local-seo/", note: "visibility on Google Maps and in searches from nearby customers." },
      { path: "/services/product-photography/", note: "product images for your posts, online store and catalogue." },
    ],
  },
  {
    path: "/services/google-ads-management/",
    indexable: true,
    name: "Google Ads Management",
    metaTitle: "Google Ads Management in Coimbatore | HD Nexora",
    metaDescription:
      "Explore Google Ads management from HD Nexora in Coimbatore, from campaign planning and setup to optimisation and reporting.",
    h1: "Google Ads Management in Coimbatore",
    cta: "Discuss your Google Ads campaign",
    intro: [
      "Google Ads puts your business in front of people at the moment they search for your product or service.",
      "HD NEXORA WEBTEC provides Google Ads management for businesses in Coimbatore, with campaigns built around relevant enquiries and careful use of your budget.",
    ],
    includesTitle: "What Our Google Ads Services Include",
    includesLead: "Every campaign is planned around your service, location and budget.",
    includes: [
      {
        title: "Campaign Planning",
        description: "We define the goal, target locations, audience and budget before any money is spent.",
      },
      {
        title: "Keywords and Ad Copy",
        description: "We choose searches with buying intent and write ads that describe your offer accurately.",
      },
      {
        title: "Ongoing Optimisation",
        description: "We review search terms, bids and ads, and exclude searches that are not relevant.",
      },
      {
        title: "Performance Reporting",
        description: "You see clicks, costs and enquiries, and what we plan to change next.",
      },
    ],
    details: [
      {
        title: "PPC Management for Your Business",
        paragraphs: [
          "PPC means pay per click: you pay when someone clicks your ad. Good PPC management keeps that spend on searches that can become customers.",
          "Google Search ads suit people who are ready to enquire, while Google Display ads help more people become aware of your business. We recommend the format that fits your goal.",
        ],
      },
      {
        title: "Budget and Management Scope",
        paragraphs: [
          "There are two separate costs. The advertising budget is what you spend on clicks, and the management fee covers our planning, setup, optimisation and reporting.",
          "We quote the management fee for your campaign before work begins. Neither cost is part of a monthly social media or SEO fee.",
        ],
      },
      {
        title: "SEO vs Google Ads: Which Should You Choose?",
        paragraphs: [
          "Ads can bring visitors soon after a campaign is approved, which makes them useful for new businesses, launches and seasonal offers. The traffic stops when the budget stops.",
          "SEO takes longer but does not charge for each click. Many businesses use search engine marketing for immediate reach while SEO builds longer-term visibility.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does Google Ads management cost?",
        answer:
          "Our management fee is quoted separately based on your campaign requirements. Your advertising budget is an additional cost.",
      },
      {
        question: "Can Google Ads generate leads for my business?",
        answer:
          "Yes, when people search for what you offer and your website makes it easy to enquire. Results depend on competition, budget and your offer, so we do not guarantee a number of leads.",
      },
      {
        question: "Do I need a landing page?",
        answer:
          "A focused page that matches the ad usually serves visitors better than a general homepage. We can build one as a separate website project.",
      },
    ],
    related: [
      { path: "/services/meta-ads-management/", note: "paid advertising on Facebook and Instagram, separate from organic posting." },
      { path: "/services/seo-services/", note: "unpaid visibility in Google's organic search results." },
    ],
  },
  {
    path: "/services/meta-ads-management/",
    indexable: true,
    name: "Meta Ads Management",
    metaTitle: "Meta Ads Management in Coimbatore | HD Nexora",
    metaDescription:
      "Explore Facebook and Instagram advertising management with HD Nexora, including audience planning, campaign setup, creative testing and reporting.",
    h1: "Meta Ads Management in Coimbatore for Facebook and Instagram",
    cta: "Discuss your Meta Ads campaign",
    intro: [
      "Facebook and Instagram ads introduce your business to people who match your ideal customer, even before they start searching.",
      "HD NEXORA WEBTEC provides Meta Ads management for businesses in Coimbatore. We plan, set up and manage campaigns that support brand awareness, enquiries and business growth.",
    ],
    includesTitle: "What Meta Ads Management Includes",
    includesLead: "We manage the campaign from the first plan to the final report.",
    includes: [
      {
        title: "Campaign Strategy",
        description: "We match the campaign objective to your goal, such as awareness, messages or lead forms.",
      },
      {
        title: "Audience Targeting",
        description: "We select locations, interests and audiences that fit your customers.",
      },
      {
        title: "Ad Creatives and Copy",
        description: "We prepare clear visuals and messages suited to Facebook and Instagram placements.",
      },
      {
        title: "Testing and Reporting",
        description: "We compare ads, improve what works and report on reach, cost and enquiries.",
      },
    ],
    details: [
      {
        title: "Facebook and Instagram Ads Management",
        paragraphs: [
          "Meta Ads work well for products and services people respond to visually, such as food, interiors, retail, education and real estate.",
          "They are most effective when your profiles also look active and trustworthy, because many people check a profile before they enquire.",
        ],
      },
      {
        title: "Lead Generation on Facebook and Instagram",
        paragraphs: [
          "Facebook lead generation can use an instant form, a WhatsApp conversation or a page on your website. Each has a trade-off: forms are quick to complete, while a website visit often shows stronger interest.",
          "We help you choose the route your team can follow up fastest, because a prompt reply matters as much as the ad itself.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does Meta Ads management cost?",
        answer:
          "The management fee is quoted separately for your campaign, and your advertising budget is an additional cost.",
      },
      {
        question: "What is the difference between Meta Ads and Google Ads?",
        answer:
          "Google Ads mainly reaches people who are actively searching. Meta Ads reaches people by audience and interest while they browse Facebook and Instagram.",
      },
      {
        question: "Can Meta reject an ad?",
        answer:
          "Yes. Meta reviews ads against its own policies and makes the final decision. If an ad is rejected, we review the reason and revise it where possible.",
      },
    ],
    related: [
      { path: "/services/social-media-marketing/", note: "organic content planning, posts, reels and account management." },
      { path: "/services/google-ads-management/", note: "paid ads on Google, charged separately from SEO work." },
    ],
  },
  {
    path: "/services/website-development/",
    indexable: true,
    name: "Website Development",
    metaTitle: "Website Development Company in Coimbatore | HD Nexora",
    metaDescription:
      "Build a responsive business website with HD Nexora in Coimbatore. Explore website planning, design, development, performance foundations and support.",
    h1: "Website Development Company in Coimbatore",
    cta: "Request a website project discussion",
    intro: [
      "Your website is often the first place a customer checks before calling you. It should load quickly, explain what you do and make contact easy.",
      "HD NEXORA WEBTEC is a website development company in Coimbatore. We provide web development services for new businesses and for companies replacing an outdated site.",
    ],
    includesTitle: "Websites We Design and Build",
    includesLead: "Each project is quoted individually, based on its pages, features and content.",
    includes: [
      {
        title: "Business Websites",
        description: "Clear, professional websites that present your services and make it easy to enquire.",
      },
      {
        title: "Corporate Websites",
        description: "Structured, multi-page websites that explain your company, services and credentials.",
      },
      {
        title: "Landing Pages",
        description: "Focused pages for a single service, offer or advertising campaign.",
      },
      {
        title: "Custom Website Development",
        description: "Website solutions planned around features that a standard template does not cover.",
      },
    ],
    details: [
      {
        title: "A Web Design Company That Plans for Search",
        paragraphs: [
          "Good design and search visibility belong together. Because we also provide SEO, we consider page structure, headings, speed and mobile usability from the start.",
        ],
      },
      {
        title: "How Our Web Development Services Work",
        paragraphs: [
          "We begin with your goals and content, agree the scope in a proposal, then design, build, review with you and launch.",
          "The proposal lists the pages, features and content included, so you know what is covered before work begins.",
        ],
      },
      {
        title: "Responsive Website Design and Redesign",
        paragraphs: [
          "Every site uses responsive website design, so it is mobile friendly and adapts to phones, tablets and desktop screens.",
          "If your current site is slow, dated or hard to use, a website redesign can keep what works and fix what does not. Website maintenance is available under a separate quotation.",
        ],
      },
      {
        title: "Website Development for Small Businesses and Startups",
        paragraphs: [
          "A small business website does not need dozens of pages. A few well-written ones that answer customer questions are a sensible start, and you can add more as you grow.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does website development cost?",
        answer:
          "Pricing is project-based and depends on the number of pages, the features and the content you need. Share your requirements and we will prepare a quotation.",
      },
      {
        question: "Is website development included in monthly marketing services?",
        answer: "No. Website development and maintenance are quoted separately from monthly marketing services.",
      },
      {
        question: "Why does a website need SEO?",
        answer:
          "Without SEO, search engines may struggle to understand your pages or see which searches they answer. Planning for it during the build usually avoids rework later.",
      },
    ],
    related: [
      { path: "/services/seo-services/", note: "unpaid visibility in Google's organic search results." },
      { path: "/services/google-ads-management/", note: "paid ads on Google, charged separately from SEO work." },
    ],
  },
  {
    path: "/services/product-photography/",
    indexable: true,
    name: "Product Photography",
    metaTitle: "Product Photography Services in Coimbatore | HD Nexora",
    metaDescription:
      "Product photography services in Coimbatore for online stores, catalogues and social media. Tell HD Nexora about your products and get a quotation.",
    h1: "Product Photography Services in Coimbatore",
    cta: "Discuss your product photography requirements",
    intro: [
      "Online customers cannot pick up your product, so they judge it by its photos. Clear, consistent images help them understand what they are buying.",
      "HD NEXORA WEBTEC provides product photography services for manufacturers, retailers and online sellers in Coimbatore.",
    ],
    includesTitle: "Where You Can Use Your Product Photos",
    includesLead: "Tell us where the images will appear, so we can plan the right angles, backgrounds and sizes.",
    includes: [
      {
        title: "E-commerce Listings",
        description: "Clean images that show the product clearly on your own online store or on a marketplace.",
      },
      {
        title: "Business Catalogues",
        description: "A consistent set of photos for printed catalogues, digital brochures and price lists.",
      },
      {
        title: "Social Media Posts",
        description: "Product images planned for your Instagram and Facebook content.",
      },
      {
        title: "Websites and Ads",
        description: "Photos for your website, landing pages and advertising campaigns.",
      },
    ],
    details: [
      {
        title: "How a Product Shoot Works",
        paragraphs: [
          "Start by sharing your product list, the number of items and a few reference images you like. We then agree the angles, background, editing and file formats in a proposal.",
          "After the shoot, you review the images against what was agreed before they go into your listings or catalogue.",
        ],
      },
      {
        title: "E-commerce Product Photography",
        paragraphs: [
          "Marketplaces set their own rules for image size, background and text. Share the marketplace you sell on, and we will plan the images around its current guidelines.",
          "A good listing usually needs more than one photo: a clear main image, other angles, and a close-up of the detail customers ask about.",
        ],
      },
      {
        title: "How to Prepare Your Products",
        paragraphs: [
          "Send clean, undamaged samples with their final packaging and labels. Mention any colour, texture or feature that must be shown accurately.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does product photography cost?",
        answer:
          "It depends on the number of products, the images needed for each one, and the styling and editing involved. Share your list and we will prepare a quotation.",
      },
      {
        question: "Is product photography included in social media marketing?",
        answer: "No. It is quoted separately, but we can plan both together so your posts use the new photos.",
      },
      {
        question: "What should I send before the shoot?",
        answer:
          "Send your product list, quantities, reference images and where the photos will be used. This helps us confirm the scope before work begins.",
      },
    ],
    related: [
      { path: "/services/social-media-marketing/", note: "organic content planning, posts, reels and account management." },
      { path: "/services/website-development/", note: "a business website that presents your products clearly." },
    ],
  },
];
