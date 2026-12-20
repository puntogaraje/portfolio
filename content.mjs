// All editable site content. Layout lives in build.mjs, styling in src/input.css.
// Media paths are relative to the Drive folder "Punto Garaje Assets". Run `npm run assets -- "<path to downloaded folder>"` to import them.
export const SITE = process.env.SITE_URL || 'https://puntogaraje.netlify.app';
export const EMAIL = 'dorothygeraga@gmail.com';
export const FORM_ENDPOINT = ''; // e.g. 'https://formspree.io/f/xxxxxxx'. Empty = opens the visitor's email app.
export const OWNER = 'Dorothy Mae D. Geraga';
export const TITLE = 'Creative Marketing & Social Media | Brand & Graphic Design';
export const LOCATION = 'Mandaluyong City, Philippines';
export const RESUME = 'Dorothy_Geraga_Resume_2026.pdf';
export const SUMMARY = 'Multidisciplinary creative professional with experience in graphic and brand design, social media management, marketing communications, illustration, and content production. I translate brand and stakeholder goals into clear visual narratives and coordinated campaigns, from concept development and copywriting to asset production, scheduling, quality assurance, and performance review.';

const PEN = 'Penetron PH/', ACU = 'Acuatec Waterproofing Services/', MC = 'Markets_ Choice Chicken Trading/', BQ = 'BioQuick/';
const seq = (dir, a, b, name) => Array.from({ length: b - a + 1 }, (_, i) => `${dir}${a + i}${name}.png`);
const TAGS_P = '#PenetronPhilippines #ConstructionPH';

// media item: { t: title, f: [files] (more than one = carousel), v: true for video, k: kind label, hook, cap, cta, tags, page }
export const PENETRON_MEDIA = [
 { t: 'Now in the Philippines: ISO-certified, 50 years, 120+ countries', f: [PEN + '9-9 Penetron ISO.png'], k: 'Brand authority' },
 { t: 'PENEBAR product education', f: seq(PEN + '9-19 Penebar/', 1, 5, ' Penebar'), k: 'Product & System' },
 { t: 'Project spotlight: protecting a provincial hospital', f: [PEN + '9-21 Josefina Duran.png'], k: 'Philippine Proof' },
 { t: 'A leak is a symptom: the repair has to match the cause', f: seq(PEN + '9-22 Leak Repair/', 1, 7, ' Leak Repair'), k: 'Product & System' },
 { t: 'Global technology, local support: Visayas and Mindanao', f: [PEN + '9-23 Regional Appreciation.png'], k: 'Regional Connection' },
 { t: 'Myth vs fact: waterproofing only after a leak appears', f: [PEN + '9-24 Myth Fact Penetron.png'], k: 'Ask Penetron PH' },
 { t: 'Static post (back-up)', f: [PEN + '9-25 Penetron Back-up Static.png'], k: 'Static' },
 { t: 'Why Penetron', f: ['86', '87', '88', '89', '90', '91'].map(n => `${PEN}9-26 Why Penetron/${n}.png`), k: 'Brand authority' },
 { t: 'Myth vs fact: is a thick surface coating enough?', f: [PEN + '11-17 Myth Fact Penetron.png'], k: 'Ask Penetron PH', page: 'Penetron Philippines',
   hook: 'MYTH: A thick surface coating is enough to protect structural concrete.',
   cap: 'A surface layer protects only as long as it stays intact. Damage, peeling, and age can breach it, and water that gets behind the layer can reach the concrete underneath. Integral protection takes a different route: an admixture like PENETRON ADMIX is added during batching and becomes part of the concrete itself.',
   cta: 'Save this post for your next project planning meeting and message our technical team to evaluate the right application method.',
   tags: '#MythVsFact #PENETRONADMIX #IntegralWaterproofing #PenetronPhilippines #ConcreteProtection #ConstructionPH' },
 { t: 'Your concrete mix has a job to do', f: [PEN + '11-18 Penetron Batching.png'], k: 'Product highlight', page: 'Penetron Philippines',
   hook: 'Your Concrete Mix Has a Job to Do. Give It More Than Strength.',
   cap: 'Concrete protection can start before the concrete even reaches the site. PENETRON ADMIX is introduced during the batching process, becoming part of the concrete itself rather than simply being applied as a surface layer.',
   cta: 'Planning a new concrete project? Send us your project type, location, and construction stage.',
   tags: '#PENETRONADMIX #IntegralWaterproofing #ConcreteProtection #PenetronPhilippines #ConstructionPH #ConcreteDurability' },
 { t: 'Not all cracks are treated equal', f: [PEN + '11-19 Penetron Cracks.png'], k: 'Technical education', page: 'Penetron Philippines',
   hook: 'Not All Cracks Are Treated Equal.',
   cap: 'A crack is a visible sign. But is it the whole story? Before choosing a repair product, consider the crack’s location, width, movement, water condition, and the surrounding concrete.',
   cta: 'Have you encountered concrete cracking on a project? Tell us where it appeared in the comments.',
   tags: '#ConcreteCracks #ConcreteRepair #TechnicalEducation #PenetronPhilippines #ConstructionPH #Waterproofing' },
 { t: 'The joint is small. The consequences may not be.', f: [PEN + '11-21 Penetron SW revised.png'], k: 'Product highlight', page: 'Penetron Philippines',
   hook: 'The Joint Is Small. The Consequences of Ignoring It May Not Be.',
   cap: 'When two concrete pours meet, the construction joint needs attention. PENEBAR SW waterstops are designed to help seal non-moving concrete construction joints. PENEBAR PRIMER supports the specified installation system where applicable.',
   cta: 'Working on a project with construction joints? Message us to discuss the appropriate PENEBAR system and installation requirements.',
   tags: '#PENEBAR #ConstructionJoints #ConcreteWaterproofing #PenetronPhilippines #ConstructionPH #ConcreteProtection' },
 { t: '3 things to check before repairing a concrete leak', f: [PEN + '11-23 Penetron 3 Checklist.png'], k: 'Technical education', page: 'Penetron Philippines',
   hook: '3 Things to Check Before Repairing a Concrete Leak.',
   cap: 'Before reaching for a repair product, take a closer look. Where is the water coming from? What condition is the concrete in? Is the leak active or recurring? Assessment first. Repair strategy second.',
   cta: 'Save this checklist for your next site inspection. For project-specific concerns, send us photos and basic project details.',
   tags: '#ConcreteLeak #SiteInspection #ConcreteRepair #PenetronPhilippines #ConstructionPH #Waterproofing' },
 { t: 'A leak needs more than a quick patch', f: [PEN + '11-24 Peneplug.png'], k: 'Product highlight', page: 'Penetron Philippines',
   hook: 'A Leak Needs More Than a Quick Patch.',
   cap: 'Active water leaks require the right repair approach, not just another layer of surface treatment. PENEPLUG is designed for stopping active leaks in concrete. The first step is understanding the leak condition and confirming the application method.',
   cta: 'Experiencing active water leakage in concrete? Message Penetron Philippines to discuss your site condition.',
   tags: '#PENEPLUG #ActiveLeak #ConcreteRepair #PenetronPhilippines #WaterproofingPH #ConstructionPH' },
 { t: 'Reel: PENETRON INJECT', f: [PEN + '11-28 Reel Penetron Inject.mp4'], v: true, k: 'Reel' },
 { t: 'Localized brand mascot', f: ['penetron thumb up', 'penetron power pose', 'penetron one arm flexing', 'penetron both arms flexing'].map(n => `${PEN}Penetron PH Mascot Package/Penetron PH Mascot Package/${n}.png`), k: 'Brand extension' }];

export const ACUATEC_MEDIA = [
 { t: 'Sunday self-care', f: [ACU + '8-9 Sunday Self-care.png'], k: 'Lighthearted post' },
 { t: 'Myth or fact (story series)', f: ['1.1 myth or fact.png', '1.1.5 myth or fact (story).png', '1.2 myth or fact reveal.png'].map(n => ACU + '8-6 Myth or Fact/' + n), k: 'Educational series' },
 { t: 'Before and after: Aug 10', f: ['8-10 1 Before.png', '8-10 2 After.png'].map(n => ACU + '8-10 & 8-12 Before and After/' + n), k: 'Services' },
 { t: 'Before and after: Aug 12', f: ['8-12 1 Before.png', '8-12 2 After.png'].map(n => ACU + '8-10 & 8-12 Before and After/' + n), k: 'Services' },
 { t: 'Timba commercial reel', f: [ACU + '8-12 Timba Commercial Reel.mp4'], v: true, k: 'Reel' },
 { t: 'Raincoat', f: [ACU + '8-20 Raincoat.png'], k: 'Lighthearted post' },
 { t: 'Myth or fact', f: [1, 2].map(n => `${ACU}9-9 Myth or Fact/${n} myth or fact.png`), k: 'Educational series' },
 { t: '5-point check', f: seq(ACU + '9-9 5-Point Check/', 1, 7, ' 5-Point Check'), k: 'Informative carousel' }];
export const BIOQUICK_MEDIA = [{ t: 'BioQuick brand kit and graphics', f: [4, 5, 6, 7, 8].map(n => `${BQ}${n}.png`), k: 'Brand kit' }];
export const MC_MEDIA = [
 { t: 'Price update', f: [1, 2].map(n => `${MC}price update ${n}.png`), k: 'Graphics' },
 { t: 'Frozen price update', f: [MC + 'frozen price update.png'], k: 'Graphics' },
 { t: 'Meet the face behind MCCT', f: [MC + 'meet the face behind mcct.mp4'], v: true, k: 'Video' }];

export const PILLARS = ['Brand Authority', 'Concrete Academy', 'Product & System', 'Philippine Proof', 'From the Site', 'Ask Penetron PH', 'Conversion', 'Regional Connection'];

// Case studies, in order. group = employer.
export const PROJECTS = [
{ slug: 'penetron-ph', id: 'PG-001', group: 'Blacc Studio', title: 'Penetron PH', sub: 'From a dormant Facebook presence to a B2B discovery engine',
  role: 'Creative Marketing & Social Media, Blacc Studio', period: 'Case study period: Sept 9 to Dec 14, 2026', c: '#ff9000', tray: 'Facebook strategy, calendars, copy, graphics',
  card: '162 content items in about three months; average monthly engagement up 2,796%.',
  facts: [['Client', 'Penetron Philippines Inc., the local office and exclusive distributor of an international crystalline concrete-waterproofing brand'], ['Industry', 'Construction, concrete waterproofing, building materials'], ['Platform', 'Facebook (Instagram is connected through Meta Business Suite)'], ['Scope', 'Social media management, content strategy, graphic design, copywriting, brand communication, performance monitoring']],
  metrics: [['162', 'content items', 'vs 3 in the first eight months of 2026'], ['+96%', 'average monthly views', '4,657 to 9,119 per month'], ['+2,796%', 'average monthly engagement', '26 to 753 per month'], ['+195%', 'monthly follower growth', '4.5 to 13.3 net followers per month']],
  metricNote: 'Source: Facebook Insights, Jan 1 to Sept 8 vs Sept 9 to Dec 14, 2026. The periods differ in length, so monthly averages are used; the after-period covers about three months. 162 vs 3 describes publishing volume, not content quality.',
  tableHead: ['Metric', 'Before', 'After'],
  table: [['Published content', '3', '162'], ['Total views', '37,257', '27,358'], ['Average monthly views', '4,657', '9,119'], ['Engagement', '208', '2,259'], ['Average monthly engagement', '26', '753'], ['Profile visits', '3,171', '1,666'], ['Average monthly profile visits', '396', '555'], ['Net followers', '+36', '+40'], ['Monthly follower growth', '+4.5', '+13.3']],
  blocks: [
   ['The challenge', ['Penetron Philippines had an established Facebook presence but lacked the publishing consistency to sustain discovery, encourage engagement and stay visible in a highly specialized industry. Before the content rollout, the page had published only three items in the first eight months of 2026, and the brand is an international product that many Filipinos did not yet know was available locally.', 'The challenge was not just posting more often. It was to turn a technical product offering into accessible, relevant, shareable content for contractors, engineers, architects, construction professionals, project stakeholders and property owners.']],
   ['The objective', ['Increase brand visibility and organic discovery. Establish Penetron as a credible source of concrete waterproofing information. Make technical products and applications easier to understand. Encourage meaningful engagement and professional sharing. Turn Facebook visibility into potential project inquiries.']],
   ['The strategy', ['The turnaround centered on one principle: stop treating Facebook as a product catalog, and start treating it as a platform for education, discovery and project conversations.', 'Hook-driven educational content: stronger opening statements, myth-versus-fact formats, common construction mistakes and problem-focused questions.', 'System-based product storytelling: explaining how solutions work together, including PENETRON ADMIX, PENECRETE MORTAR, PENEPLUG and injection systems, rather than promoting products in isolation.', 'Industry-relevant communication: real construction concerns, waterproofing applications, technical inquiries and common project challenges.', 'Consistent publishing with inquiry CTAs: a more active schedule, clear contact information and prompts for project photos and location details.']],
   ['What I did', ['I manage the Facebook page and its Instagram account, connected through Meta Business Suite. Posts are scheduled around studied posting hours for general and targeted viewers.', 'I develop each month’s content calendar, write copy with scroll-stopping hooks and a clear call to action, and create the graphics. I analyze performance every month to decide what to do more of, and I run market research on what is working for other businesses.', 'The content is localized so Filipinos know Penetron is available here, and it is educational rather than only promotional: technical facts stay intact but are written for laymen. That is how the page builds authority.']],
   ['How the work is approved', ['Technical claims, product uses and project details are reviewed by Penetron’s authorized representative before posting, so every calendar entry carries a status, hook, caption, CTA, hashtags and asset notes. October planned 12 posts (6 static, 4 carousels, 2 reels). November planned 16: 10 for the Page and 6 discussion posts for a Facebook Group called The Waterproofing Tambayan.']],
   ['What resonated', ['Practical guidance, educational hooks and product explanations tied to real applications earned the most sharing, more than promotional posts.', 'The Technical Inquiry Guide (Sept 28) reached 762 views with 105 shares and 6 comments, the strongest utility-driven post. The Myth vs. Fact post (Nov 17) reached 609 views with 102 shares and 20 reactions. The PENETRON ADMIX product feature (Nov 18) earned 155 shares.']],
   ['Who found it', ['79.7% of discovery came from non-followers, so the content reached beyond the existing audience. Between Nov 17 and 30, the page recorded 907 shares against 94 reactions. For a B2B brand, sharing suggests content circulating among colleagues and project teams, but shares are a distribution signal, not confirmed business leads.']],
   ['Overall impact', ['In about three months the page moved from a minimally active presence to a consistent content operation, publishing 162 items and improving monthly views, engagement, profile visits and follower acquisition. The most important result is the improvement across several indicators at once, not the increase in volume alone. The next priority is bridging the gap between attention and actual project inquiries.']]],
  improve: { title: 'What I would improve next', head: ['Observation', 'Implication', 'Recommended action'], rows: [['Video retention dropped from 100% to 33% by 0:03', 'The opening seconds need work', 'Use stronger visual hooks and faster context-setting'], ['675 November profile visits generated +18 net followers', 'Profile-to-follow conversion has room to improve', 'Strengthen the bio, pinned content and follow proposition'], ['Zero recorded saves in Nov 17 to 30', 'Save-oriented content needs testing', 'Develop technical checklists and reference guides'], ['Zero recorded link clicks in Nov 17 to 30', 'External traffic is unproven', 'Improve link placement and track inquiry pathways']], next: ['Increase qualified Messenger inquiries.', 'Improve profile-to-follow conversion.', 'Develop save-worthy technical resources.', 'Introduce stronger short-form video storytelling.', 'Track inquiry volume and quality alongside engagement.'] },
  pillars: true,
  credit: 'Teammate Samantha Lazaro designed the initial graphics and set the tone of the brand. My job is to keep the feed consistent and cohesive while applying my own creativity and style. For those first designs I edited the packshots to fit the graphics and formatted the client’s photos.',
  links: ['https://www.facebook.com/share/p/1AWuwY9VkA/', 'https://www.facebook.com/share/p/1Gago8zcj3/', 'https://www.facebook.com/share/p/1Cj2u8ZZ6y/', 'https://www.facebook.com/share/p/1DQL2oimEi/', 'https://www.facebook.com/share/p/19s2XzFPrf/'],
  feedNote: 'A mock feed: each tile shows the first slide of a post. Tap or click a post to open the whole carousel in full resolution, with its hook, caption and call to action.',
  media: PENETRON_MEDIA, next: 'acuatec' },
{ slug: 'acuatec', id: 'PG-002', group: 'Blacc Studio', title: 'Acuatec Waterproofing Services', sub: 'Relatable, human content for construction workers and property owners',
  role: 'Creative Marketing & Social Media, Blacc Studio', period: 'Reporting period Sept 9 to 30, 2026', c: '#ffefdd', tray: 'Service content, relatable reels, analytics',
  card: 'Views up 43% and interactions up 568%, all organic.',
  facts: [['Client', 'Acuatec Waterproofing Services'], ['Platform', 'Facebook'], ['My role', 'Content calendar, copywriting, graphics, reels and performance review'], ['Audience', 'Construction workers, waterproofers and property owners']],
  metrics: [['13,743', 'views', '+43% vs 9,617 in the comparison period'], ['882', 'interactions', '+568% vs 132'], ['100%', 'organic views', 'no paid reach'], ['43', 'content pieces', 'up from 17']],
  table: [['Views', '13,743', '+43% vs 9,617'], ['Interactions', '882', '+568% vs 132'], ['Interaction rate by views', '6.4%', 'As reported'], ['Organic views', '100%', 'Reported as fully organic'], ['Visits', '744', 'Down 44% from 1,328'], ['Lifetime followers', '1,114', 'Account total at time of report'], ['Gross new followers', '17', 'Last 28 days, as reported'], ['Content pieces', '43', 'Posts, reels and stories, vs 17']],
  metricNote: 'Source: Facebook account analytics, Sept 9 to 30, 2026, against the prior period. Engagement results, not sales or leads.',
  blocks: [
   ['The challenge', ['Acuatec sells waterproofing services, and its audience is construction workers, waterproofers and property owners. The work was to attract customers to avail of those services and to educate the public along the way.']],
   ['What I did', ['I developed a month of content, wrote copy with scroll-stopping hooks and clear calls to action, and created the graphics. The approach mirrors Penetron PH, but the focus is on services rather than products, so the posts emphasize Acuatec’s selling points.', 'Informative graphics and carousels educate the public, such as the 5-point check, myth-or-fact series and before-and-after posts.']],
   ['What the audience taught me', ['Studying the audience showed that they respond more to entertaining, relatable and light-hearted content. So I made relatable reels and lighthearted posts, and kept the tone organic and human instead of corporate.']],
   ['What I would improve next', ['Profile visits fell 44% while views and interactions rose. The next cycle strengthens profile-visit prompts and pairs educational posts with clear inquiry calls to action.']]],
  media: ACUATEC_MEDIA, next: 'bioquick' },
{ slug: 'bioquick', id: 'PG-003', group: 'Blacc Studio', title: 'BioQuick', sub: 'A brand kit and a logo redesigned for social media',
  role: 'Brand and graphic design', period: '', c: '#342d1f', tray: 'Brand kit, logo redesign',
  card: 'A brand kit with palette, typeface, templates and a redesigned social logo.',
  facts: [['My role', 'Brand kit and logo redesign'], ['Deliverables', 'Palette, typeface, sample template, actual graphics, logo redesigned for social media posting']],
  blocks: [['What I did', ['I designed the brand kit with a color palette, typeface and a sample template, then produced some of the actual graphics to show the kit working. I also redesigned the logo for social media posting so it reads clearly at avatar size and in the feed.']]],
  media: BIOQUICK_MEDIA, next: 'markets-choice' },
{ slug: 'markets-choice', id: 'PG-004', group: 'Blacc Studio', title: 'Markets’ Choice Chicken Trading', sub: 'Graphics and a one-month content calendar',
  role: 'Graphic design and content planning (internship)', period: '', c: '#ff9000', tray: 'Price graphics, calendar, video',
  card: 'Graphics and a month-long content calendar for a chicken trading business.',
  facts: [['My role', 'Graphics and content calendar'], ['Format', 'Price-update graphics and a short video']],
  blocks: [['What I did', ['I designed graphics, including price updates, and developed a month’s worth of content calendar during my internship.']]],
  media: MC_MEDIA, next: 'pup-campus-journalists' },
{ slug: 'pup-campus-journalists', id: 'PG-005', group: 'Campus', title: 'PUP Campus Journalists', sub: 'Layout leadership and illustration for a campus publication',
  role: 'Assistant Head, Layout Department', period: 'January 2024 to March 2025', c: '#ffefdd', tray: 'Layout, illustration, teamwork',
  card: 'Publication layout and illustration, with department leadership.',
  facts: [['Role', 'Assistant Head, Layout Department; layout artist and illustrator'], ['Context', 'Polytechnic University of the Philippines campus publication']],
  metrics: [['~4,200', 'reactions', 'on one Facebook post I contributed to'], ['~1,900', 'shares', 'same post']],
  metricNote: 'Approximate figures for a single post, as reported in my resume.',
  blocks: [['What I did', ['I designed publication materials and created illustrations. As Assistant Head of the Layout Department I worked with teams, and in collaborative projects I followed themed layout designs so each graphic represented the story behind it.', 'I worked with editorial teams to turn written stories into clear, engaging page layouts and to keep the publication consistent.']]],
  media: [], next: 'lynxir' },
{ slug: 'lynxir', id: 'PG-006', group: 'Creator branding', title: 'Lynxir', sub: 'Channel branding, editing and uploads for a creator',
  role: 'Branding and digital content', period: '', c: '#342d1f', tray: 'Twitch and YouTube assets, edits, uploads',
  card: 'Every asset, edit and upload for a channel that passed 1,000 YouTube subscribers.',
  facts: [['Platforms', 'Twitch and YouTube'], ['My role', 'All assets for both platforms, all video edits, all uploads']],
  metrics: [['1,000+', 'YouTube subscribers', 'the channel grew past this mark']],
  metricNote: 'A channel milestone I supported, as stated in my resume; growth has many contributors beyond design.',
  blocks: [['What I did', ['I designed all assets for both Twitch and YouTube, edited all the videos, and managed all the uploads, so the identity stayed consistent across every platform the creator used.']]],
  media: [], next: 'penetron-ph' }];

// Exhibitions of selected works (not case studies)
export const EXHIBITIONS = [
{ slug: 'oneiric-chronicles', title: 'Oneiric Chronicles', sub: 'Selected works', role: '', blurb: 'An exhibition of selected works. More is being hung on the wall.', media: [] },
{ slug: 'soar-up', title: 'Soar UP', sub: 'Illustration, authorship and design for education-focused initiatives', role: 'Illustrator, Author & Graphic Designer · November 2025 to May 2026',
  blurb: 'I designed branding materials, marketing collateral, social media graphics and promotional content, and created original illustrations and digital artwork for children’s storybooks. I supported story development through character design, storyboarding and creative consultation, and contributed to campaign concepts and community engagement.', media: [] },
{ slug: 'switch-asia', title: 'Switch Asia', sub: 'Writing and creative support for marketing', role: 'Creative Writer Intern · March to May 2025',
  blurb: 'I produced marketing copy, social captions, scripts, promotional materials and campaign content for company channels and Zaxy initiatives, helped on pitch decks for prospective clients, and supported pre- and post-production for events and brand shoots.', media: [] }];
export const PLAYGROUND = { slug: 'playground', title: 'The Design Playground', sub: 'Ideas without parking brakes', blurb: 'Self-initiated and personal work, all of it concept rather than commissioned: logofolio, posters, videos, photo manipulation and editing, and other projects I have worked on.', lanes: ['Logofolio', 'Posters', 'Videos', 'Photo manipulation and editing', 'Other projects'], media: [] };

export const SERVICES = [
 { n: 'Brand & Visual Identity', d: ['Brand kits', 'Logo redesign', 'Visual guidelines', 'Templates', 'Creative direction'], p: ['bioquick', 'penetron-ph'] },
 { n: 'Social Media & Content Strategy', d: ['Content calendars', 'Copywriting', 'Scheduling', 'Campaign planning', 'Performance review', 'Marketing research'], p: ['penetron-ph', 'acuatec'] },
 { n: 'Graphic Design & Illustration', d: ['Campaign graphics', 'Carousels', 'Digital illustration', 'Layout design', 'Character design', 'Storyboarding'], p: ['markets-choice', 'pup-campus-journalists'] },
 { n: 'Video & Multimedia', d: ['Short-form reels', 'Video editing', 'Stream and channel assets', 'Uploads'], p: ['acuatec', 'lynxir'] },
 { n: 'Workflow & Quality Assurance', d: ['Multi-brand calendars', 'Creative QA on captions and assets', 'Stakeholder communication', 'Team feedback'], p: ['penetron-ph'] }];
export const FLOW = [['Brief', 'Define the communication problem, the audience and the constraints.'], ['Research', 'Study what works for the audience and for similar businesses.'], ['Create', 'Calendar, copy with a hook and a clear CTA, and graphics.'], ['Check', 'Quality assurance and client approval before anything is scheduled.'], ['Review', 'Analyze performance each month and feed it into the next calendar.']];
export const PRINCIPLES = [['Purpose before pixels.', 'Every design should solve a communication problem, not simply fill an empty space.'], ['Strategy makes creativity stronger.', 'Good visuals need context, direction, and a reason to exist.'], ['Consistency creates recognition.', 'A brand should feel like the same brand wherever people encounter it.'], ['Every idea deserves a build.', 'Experimentation, iteration, and curiosity are part of the creative process.']];
export const JOBS = [
 ['Creative Marketing & Social Media', 'Blacc Studio', 'July 2026 to present', ['Turned Penetron Philippines’ Facebook page from near-inactivity into a consistent B2B discovery channel: 162 content pieces in three months, average monthly engagement up 2,796%, views up 96% and follower growth rate up 195%.', 'Contributed to strategy and performance review for Acuatec Waterproofing Services; its Sept 9 to 30, 2026 report recorded 13,743 views (+43%) and 882 interactions (+568%), all organic.', 'Produced campaign graphics, carousels and short-form videos for Penetron PH, Acuatec and Markets’ Choice Chicken Trading, and managed multi-brand content calendars.', 'Applied quality assurance to captions, visual assets and videos for consistency, accuracy and publishing standards.', 'Guided three intern teams through creative reviews and design feedback.']],
 ['Illustrator, Author & Graphic Designer', 'Soar UP', 'November 2025 to May 2026', ['Designed branding materials, collateral, social graphics and promotional content for education-focused initiatives.', 'Created original illustrations for children’s storybooks and supported story development through character design, storyboarding and consultation.']],
 ['Creative Writer Intern', 'Switch Asia, Inc.', 'March to May 2025', ['Produced marketing copy, captions, scripts and campaign content for company channels and Zaxy initiatives.', 'Collaborated on pitch decks and supported pre- and post-production for events and brand shoots.']],
 ['Assistant Head, Layout Department', 'PUP Campus Journalists', 'January 2024 to March 2025', ['Supported layout and visual production for campus publications and worked with editorial teams on page layouts.', 'Contributed to a Facebook post with about 4,200 reactions and 1,900 shares.']],
 ['Branding & Digital Content', 'Lynxir', 'Additional experience', ['Developed channel branding and digital assets for a creator-led YouTube and Twitch presence; supported a channel that grew past 1,000 YouTube subscribers.']],
 ['Freelance Academic Tutor and Event Support', 'Independent', 'Additional experience', ['Supported early childhood learners, and assisted with registration and coordination for the Pokémon Ball League and the Maya 2025 Year-End Party (outsourced by Switch Asia, Inc.).']]];
export const EDU = 'AB Literary and Cultural Studies, Polytechnic University of the Philippines, 2021 to 2025. Magna Cum Laude.';
export const SKILLS = [['Marketing & Communications', 'Creative Marketing, Social Media Management, Content Strategy, Copywriting, Campaign Planning, Audience Engagement, Marketing Research, Analytics'], ['Design & Production', 'Graphic Design, Brand Design, Visual Communication, Digital Illustration, Layout Design, Storyboarding, Character Design, Creative Direction, Video Editing'], ['Workflow & Collaboration', 'Content Calendars, Creative Quality Assurance, Cross-functional Coordination, Team Feedback, Client and Stakeholder Communication, Event Support']];
export const TOOLS = ['Microsoft Office', 'Google Workspace', 'Meta Business Suite', 'Canva', 'Affinity', 'CapCut', 'DaVinci Resolve', 'ibisPaint X', 'Krita', 'OBS Studio', 'BandLab', 'ChatGPT', 'Claude', 'GitHub'];
export const PALETTE = [['Garage Brown', '#342d1f', 'Dark panels, text, footer'], ['Pumpkin', '#ff9000', 'Accent, CTAs, drips'], ['Cream', '#ffefdd', 'Backgrounds and cards']];

// Captions from the Sept 2026 content calendar (matched by topic; file dates are the posting dates)
const PH = 'Penetron Philippines';
Object.assign(PENETRON_MEDIA[0], { t: 'Meet PENETRON Philippines', page: PH, hook: 'Meet PENETRON Philippines: Global Waterproofing Technology, Local Reliability', cap: 'PENETRON is a construction product brand specializing in integral crystalline waterproofing and concrete protection. Founded in 1978 in Pennsylvania, USA, PENETRON has almost 50 years of experience in the field and is now present in over 120 countries worldwide.', cta: 'Follow Penetron Philippines to learn about PENETRON waterproofing systems, concrete protection, and documented project applications.', tags: '#PenetronPhilippines #PENETRON #ConcreteWaterproofing #ConcreteProtection #WaterproofingPhilippines #ConstructionPH' });
Object.assign(PENETRON_MEDIA[1], { t: 'Construction joints and water ingress', page: PH, hook: 'Where two concrete pours meet, water may find a vulnerable path.', cap: 'Construction joints are part of many concrete projects, but they should never be treated as an afterthought. Where separate concrete pours meet, the joint can become a potential route for water, especially in basements, tanks, retaining structures, and other areas exposed to pressure or constant moisture. The PENEBAR SW system is designed for construction-joint treatment.', cta: 'Save this post for your next construction coordination meeting.', tags: '#ConstructionJoints #PenebarSW #PenetronPhilippines #JointWaterproofing #ConcreteDetailing' });
Object.assign(PENETRON_MEDIA[2], { page: PH, hook: 'Mabuhay, Albay! A Documented PENETRON Project at Josefina Belmonte Duran Albay Provincial Hospital', cap: 'Ano an halaga kan concrete protection sa mga lugar na importante sa komunidad? One of Penetron Philippines’ documented local project references is Josefina Belmonte Duran Albay Provincial Hospital in Ligao, Albay.', cta: 'May proyekto ka sa Bicol? Mag-message sa Penetron Philippines para sa technical discussion.', tags: '#PenetronPhilippines #BicolConstruction #AlbayConstruction #Ligao #ConcreteProtection #WaterproofingPhilippines' });
Object.assign(PENETRON_MEDIA[4], { page: PH, hook: 'Maayong adlaw, Visayas ug Mindanao: global technology, local support for your concrete projects.', cap: 'Maayong adlaw sa atong mga clients, partners, engineers, contractors, ug project teams sa Visayas ug Mindanao! Daghang salamat sa inyong pagsalig ug padayon nga pakig-partner sa Penetron Philippines.', cta: 'Send your Visayas or Mindanao project details through the Penetron Philippines page.', tags: '#VisayasAndMindanao #DaghangSalamat #PenetronPhilippines #ConcreteWaterproofing #LocalTechnicalSupport' });
Object.assign(PENETRON_MEDIA[5], { page: PH, hook: 'MYTH: Waterproofing is only needed after a leak appears.', cap: 'MYTH: Waterproofing becomes important only after a leak appears. FACT: By the time water becomes visible, it may already have travelled through pores, joints, cracks, or other pathways inside the concrete. Waterproofing and durability should be considered during design, detailing, batching, construction, and maintenance, not only during emergency repair.', cta: 'Share this with someone planning a concrete structure.', tags: '#MythVsFact #WaterproofingPlanning #PenetronPhilippines #ConcreteDurability #BuildBetter' });
Object.assign(PENETRON_MEDIA[7], { page: PH, hook: 'Waterproofing that becomes part of the concrete.', cap: 'What makes PENETRON different? The PENETRON system is designed to work with the concrete, not simply sit on top of it.', cta: 'Save this guide and message Penetron Philippines with your project type and application area for a technical discussion.', tags: '#PENETRON #PenetronPhilippines #ConcreteProtection #IntegralWaterproofing #ConcreteDurability #ConstructionPH' });
