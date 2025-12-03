import { Slide, SlideType } from './types';

export const INITIAL_SLIDES: Slide[] = [
  // 1. Title
  {
    id: '1',
    type: SlideType.TITLE,
    title: 'Pudong Shangri-La Hotel',
    subtitle: 'Strategic Marketing Analysis & Brand Essence',
    content: [
      '© Swiss Hotel Management School - Caux 2025',
      'Presented by: Student Name'
    ],
    image: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?q=80&w=2070&auto=format&fit=crop', // Shanghai Skyline/Architecture
    notes: 'Good morning everyone. Today I will be presenting a comprehensive strategic marketing analysis of the Pudong Shangri-La Hotel. Over the next 20 minutes, we will explore how this iconic property maintains its market leadership through specific service marketing strategies, a customer-driven focus, and a unique brand essence that sets it apart in the crowded Shanghai hospitality landscape.'
  },
  // 2. Introduction
  {
    id: '2',
    type: SlideType.SPLIT,
    title: 'Introduction & Purpose',
    subtitle: 'Setting the Stage',
    content: [
      '**Purpose:** To critically analyze the service marketing strategies, brand positioning, and operational excellence of Pudong Shangri-La.',
      '**Organization:** Pudong Shangri-La, East Shanghai. A flagship property consisting of the River Wing and Grand Tower.',
      '**Significance:** It serves as a benchmark for "Asian Hospitality" globally, operating in one of the most competitive districts in the world.',
      '**Presentation Flow:** Context > Core Concepts > Service Characteristics > Strategy (STDP) > Marketing Mix > Synthesis.'
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop', // Hotel Lobby/Luxury
    notes: 'To begin, let me outline the purpose of this presentation. We are not just looking at a hotel; we are analyzing a market leader. The Pudong Shangri-La is significant because it defines the standard for luxury in the Lujiazui district. We will move from the macro context to theoretical concepts, and then apply them directly to the hotel\'s operations.'
  },
  // 3. Market Context (NEW)
  {
    id: '3',
    type: SlideType.SPLIT,
    title: 'Strategic Context',
    subtitle: 'The Lujiazui Battlefield',
    content: [
      '**Location:** Lujiazui Finance & Trade Zone - The "Wall Street" of China. High density of high-net-worth individuals.',
      '**Competitive Set:** Direct competition with the "Vertical Luxury" of Ritz-Carlton (IFC), Park Hyatt (SWFC), and Grand Hyatt (Jin Mao).',
      '**Legacy Advantage:** As one of the first luxury hotels in the district (1998), it commands a prime riverfront location that newer hotels set further back cannot replicate.',
      '**Target Audience:** Global C-Suite executives, MICE (Conferences), and affluent leisure travelers seeking the iconic Bund view.'
    ],
    image: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?q=80&w=2070&auto=format&fit=crop', // Shanghai Skyline
    notes: 'Context is everything. The Pudong Shangri-La operates in perhaps the most competitive square mile of hospitality in China. It competes directly with the Ritz-Carlton and Park Hyatt. However, Shangri-La has a "Legacy Advantage"—its prime waterfront location offers unobstructed views of the Bund. Understanding this competitive battlefield is crucial to understanding why their strategy focuses so heavily on service differentiation.'
  },
  // 4. Core Concepts
  {
    id: '4',
    type: SlideType.CONTENT,
    title: 'Core Frameworks',
    subtitle: 'Defining the Academic Lens',
    content: [
      '**Service Marketing:** Marketing based on relationships and value co-creation, not just transactions. It addresses the "Promise".',
      '**Servuction Model:** The "Service Production" system. It highlights that the customer is present in the "factory" (the hotel) and interacts with the process.',
      '**Customer Driven Strategy:** Reversing the process: identifying customer desires first, then designing the service. (STDP).',
      '**Brand Essence:** The core DNA or "Soul" of the brand that guides every operational decision.'
    ],
    notes: 'Before we analyze the hotel, we must define our academic lens. We are using the "Servuction" model—a term combining Service and Production. Unlike a factory where customers never see the production line, in a hotel, the customer is standing right in the middle of it. This makes Service Marketing fundamentally different from Product Marketing—it is experiential and co-created.'
  },
  // 5. Intangibility & Inseparability (Expanded)
  {
    id: '5',
    type: SlideType.SPLIT,
    title: 'Service Characteristics I',
    subtitle: 'Intangibility & Inseparability',
    content: [
      '**Intangibility:** Guests cannot "test drive" a room before purchase.',
      '**Strategy:** Tangibilize the Intangible. The "Essence of Shangri-La" signature scent (Ginger/Bergamot) acts as a sensory anchor. Opulent visual cues (Chandeliers, Marble) signal quality instantly.',
      '**Inseparability:** Production and consumption happen together.',
      '**Strategy:** Co-Creation Management. The check-in is a performance. Staff are trained to read guest body language immediately—is the guest rushing (business) or relaxing (leisure)? The service pace adapts instantly.'
    ],
    image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?q=80&w=2070&auto=format&fit=crop', // Luxury Interior Detail
    notes: 'Let\'s apply the four characteristics of service. First, Intangibility. You cannot touch the service before you buy it. Shangri-La counters this with strong physical evidence—specifically their signature scent, which triggers an emotional memory of luxury. Second, Inseparability. The staff and guest produce the experience together. If a guest is grumpy, the staff must adapt. This requires high emotional intelligence, not just technical skills.'
  },
  // 6. Variability & Perishability (Expanded)
  {
    id: '6',
    type: SlideType.SPLIT,
    title: 'Service Characteristics II',
    subtitle: 'Variability & Perishability',
    content: [
      '**Variability:** Service quality fluctuates with human performance.',
      '**Strategy:** Standardization via Culture. The "Shangri-La Care" training program ensures that a bellboy in Pudong smiles the same way as one in Paris. It creates a consistent "Software" across the brand.',
      '**Perishability:** An unsold room tonight has a value of $0 tomorrow.',
      '**Strategy:** Revenue Management. Using dynamic pricing algorithms to adjust rates in real-time based on demand. Offering "Staycation" packages to locals during low business travel periods to reduce spoilage.'
    ],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop', // Hotel Staff or Meeting room
    notes: 'Moving to Variability and Perishability. Humans are variable; machines are consistent. To fix this, Shangri-La invests heavily in the "Shangri-La Academy" to standardize behavior without making it robotic. Finally, Perishability. A hotel room is the most perishable product on earth. Once the night ends, the revenue is lost. They combat this with aggressive Yield Management and dynamic pricing strategies, utilizing OTAs for last-minute inventory.'
  },
  // 7. STDP (NEW)
  {
    id: '7',
    type: SlideType.CONTENT,
    title: 'Customer Driven Strategy',
    subtitle: 'STDP Analysis',
    content: [
      '**Segmentation:** Dividing the market into Corporate (Weekdays), Leisure (Weekends), and MICE (Events/Conferences).',
      '**Targeting:** The "Global Achiever". High-net-worth individuals who seek status, efficiency, and Asian warmth.',
      '**Differentiation:** "Hospitality from the Heart". Unlike the "Cool Luxury" of W Hotels or "Western Efficiency" of Marriott, Shangri-La differentiates via **Humility, Warmth, and Tradition**.',
      '**Positioning:** Positioned as the "Sanctuary" in the city. A place where traditional Asian values meet modern luxury.'
    ],
    notes: 'A customer-driven strategy begins with STDP. Shangri-La does not try to be everything to everyone. They Target the "Global Achiever". Their Differentiation is key: while competitors like W Hotels offer "Cool/Edgy" luxury, Shangri-La offers "Warm/Humble" luxury. This Positioning of "Asian Hospitality" is their unique selling proposition in a western-dominated market.'
  },
  // 8. Brand Essence (NEW)
  {
    id: '8',
    type: SlideType.SPLIT,
    title: 'The Brand Essence',
    subtitle: 'The Core of the Strategy',
    content: [
      '**"Hospitality from the Heart"**',
      'This is not just a slogan; it is the operational philosophy.',
      '**Family Values:** Treating strangers as kin. It is an emotional connection rather than a transactional one.',
      '**Asian Heritage:** Pride in cultural roots, reflected in uniforms (Cheongsams) and greetings.',
      '**Sincerity:** Service that anticipates needs rather than just reacting to requests.'
    ],
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop', // Warm lighting/Handshake/Greeting
    notes: 'At the center of everything is the Brand Essence: "Hospitality from the Heart". This defines the "Shangri-La Way". It’s about treating a stranger as family. This specific Asian value proposition allows them to charge a premium because they aren\'t just selling a bed; they are selling a feeling of being cared for and understood.'
  },
  // 9. Marketing Mix - Hardware (Expanded)
  {
    id: '9',
    type: SlideType.CONTENT,
    title: 'Marketing Mix (7Ps): Hardware',
    subtitle: 'Product, Price, Place',
    content: [
      '**Product:** Two distinct experiences. *River Wing* (Classic luxury) vs *Grand Tower* (Modern exclusivity). 10+ F&B outlets creating a "Destination within a Destination".',
      '**Price:** Premium/Prestige Pricing. Rates are kept high to maintain brand equity. Value is added via bundling (e.g., Horizon Club access) rather than discounting rates.',
      '**Place:** Strategic dominance in Lujiazui. Connected to the IFC mall, close to the tunnel, and adjacent to the Huangpu River promenade. Accessibility + View.'
    ],
    notes: 'Now we look at the 7Ps, starting with the Hardware. Product: They smartly segmented their own hotel into two wings—River Wing for classic luxury, Grand Tower for exclusive privacy. Price: They use prestige pricing to signal quality. Place: Their location is their fortress; being on the waterfront ensures their view can never be blocked by future developments.'
  },
  // 10. Marketing Mix - Software (Expanded)
  {
    id: '10',
    type: SlideType.CONTENT,
    title: 'Marketing Mix (7Ps): Software',
    subtitle: 'Promotion, People, Process, Evidence',
    content: [
      '**Promotion:** Heavily digital. WeChat Mini-programs for booking, "Moments" for social proof. Strategic partnerships with luxury airlines (Singapore Airlines).',
      '**People:** The most critical P. Empowerment of frontline staff to resolve guest issues instantly creates "Service Recovery Paradox" opportunities.',
      '**Process:** Seamless technology integration (Keyless entry) blended with high-touch service (Butler greeting).',
      '**Physical Evidence:** The grandeur of the lobby, the smell, the heavy weight of the room key—all confirming the luxury promise.'
    ],
    notes: 'The Software is where the battle is won. People are the ambassadors. If a staff member smiles, the brand smiles. Promotion is increasingly shifting to WeChat and private traffic domains. Process is about removing friction—making the check-in invisible so the guest can get to relaxation faster. Physical evidence acts as the "packaging" for the service.'
  },
  // 11. Connecting the Dots (Existing Diagram)
  {
    id: '11',
    type: SlideType.DIAGRAM,
    title: 'Connecting the Dots',
    subtitle: 'Synthesizing the Models',
    content: [
      '**The Interrelationship:**',
      '1. **Marketing Mix (The Tool):** The 7Ps are the tactical levers we pull to execute strategy.',
      '2. **Capturing Value (The Goal):** We create value FOR customers (Superior Experience) to capture value FROM them (Revenue/Loyalty).',
      '3. **Brand Essence (The Core):** "Hospitality from the Heart" guides how the Mix is applied.',
      '**Synthesis:** The Brand Essence dictates the strategy, which is executed via the Marketing Mix, resulting in Customer Value.'
    ],
    notes: 'Here is the critical academic synthesis. The 7Ps do not exist in a vacuum. They are guided by the Brand Essence. We use the People and Process (Mix) to deliver the "Heart" (Essence). When this works, we create value for the customer, which allows us to capture value from them in the form of high room rates and loyalty.'
  },
  // 12. Capturing Value (NEW)
  {
    id: '12',
    type: SlideType.SPLIT,
    title: 'Capturing Value',
    subtitle: 'Loyalty & Customer Equity',
    content: [
      '**The Exchange:** Creating superior value leads to high customer satisfaction.',
      '**Golden Circle Loyalty:** A tool to increase switching costs. Members get personalized amenities, effectively "locking them in" to the ecosystem.',
      '**Customer Lifetime Value (CLV):** Shangri-La focuses on the long-term relationship. A business traveler today is a family vacationer tomorrow.',
      '**Advocacy:** Delighted customers become brand ambassadors, reducing marketing costs via Word-of-Mouth.'
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2070&auto=format&fit=crop', // Payment/Handshake/Loyalty card abstract
    notes: 'Marketing is not just about getting a customer once; it is about keeping them forever. This is "Capturing Value". Through the Golden Circle program, Shangri-La increases the "switching cost" for guests. By focusing on Customer Lifetime Value (CLV), they justify the high cost of service because they know that guest will return for the next 20 years.'
  },
  // 13. Conclusion
  {
    id: '13',
    type: SlideType.CONCLUSION,
    title: 'Conclusion',
    subtitle: 'Final Reflections',
    content: [
      '**Success Factor:** Pudong Shangri-La wins by balancing "Hardware" (Location/Product) with superior "Software" (Culture/People).',
      '**The Consistency:** The ability to replicate "Hospitality from the Heart" at scale is their core competency.',
      '**Future Outlook:** Must evolve to integrate more technology without losing the human touch (High Tech vs High Touch).',
      '**Final Thought:** In a world of automation, sincere human service becomes the ultimate luxury.'
    ],
    image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0d6b21?q=80&w=2070&auto=format&fit=crop', // Night cityscape
    notes: 'To conclude, Pudong Shangri-La is a masterclass in service marketing. They define the standard for Asian Hospitality. My critical reflection is this: as the world becomes more automated, the sincere, human service that Shangri-La offers will not become obsolete—it will become the ultimate luxury. Thank you.'
  },
  // 14. References
  {
    id: '14',
    type: SlideType.REFERENCES,
    title: 'References',
    subtitle: '',
    content: [
      'Kotler, P., Bowen, J. T., & Makens, J. C. (2014). *Marketing for Hospitality and Tourism*. Pearson.',
      'Lovelock, C., & Wirtz, J. (2016). *Services Marketing: People, Technology, Strategy*. World Scientific.',
      'Shangri-La Group. (2024). *About Us: Our Philosophy*. Retrieved from http://www.shangri-la.com',
      'Zeithaml, V. A., Bitner, M. J., & Gremler, D. D. (2018). *Services Marketing: Integrating Customer Focus Across the Firm*. McGraw-Hill Education.',
      'Pudong Shangri-La, East Shanghai. (2024). *Official Fact Sheet*. Retrieved from http://www.shangri-la.com/shanghai/pudongshangrila'
    ],
    notes: 'Here are the academic and industry sources used for this analysis. Thank you for listening.'
  }
];