import { StadiumData, SecurityChecklistItem, StadiumReport } from "./types";

export const STADIUMS: StadiumData[] = [
  {
    id: "narendra-modi",
    name: "Narendra Modi Stadium",
    location: "Motera, Ahmedabad",
    city: "Ahmedabad",
    capacity: "132,000",
    metroStation: "Motera Stadium Metro Station (Exit 2 is closest)",
    climateProfile: "Dry Heat & Scorching Afternoon Temperatures (Often exceeds 42°C in summer)",
    tips: {
      food: [
        "Water cups are sold inside at ₹20-40. Expect 15+ minute queues during innings breaks.",
        "Outside food is strictly confiscated at the outer gate. Even empty plastic tumblers aren't allowed.",
        "Food counters are cashless in theory, but servers highly request exact cash due to server/UPI issues inside.",
        "Beware: Samosas and chips are priced at 300% markup (₹120-150 for basic items)."
      ],
      seating: [
        "Presidential/Upper blocks has some shade, but the giant open-air bowl has zero roof coverage in the lower tier.",
        "If your seat is in East or West stands, expect extreme solar heat until 5:30 PM for Day/Night matches.",
        "Dust accumulation is a major issue here; always carry a pocket tissue or a spare newspaper to wipe your seat.",
        "Finding your bay takes a long time. There are blocks A to Z, and walking from one gate to another can be 1.5 km."
      ],
      whatToBring: [
        "Only physically printed tickets are accepted! E-tickets on phones are NOT scanned at gates.",
        "Bring a clean microfiber cloth or wet wipes to dust off plastic bucket seats before sitting.",
        "Strictly carry nothing but your phone, digital wallet/cash, ticket, and house/car keys. Bags are not accepted anywhere near portals."
      ],
      parking: [
        "Parking lots (GCA Ground 1, 2, 3) are located 1.5 to 2.5 km away from the stadium entrances.",
        "Cabs/autos are barred from entering the Motera approach road 3 hours before start time. Expect a grueling walk.",
        "Best strategy: Park at a remote metro station (like APMC or Paldi) and take the Metro directly. It is fully air-conditioned and drops you right outside."
      ],
      weather: [
        "The Ahmedabad heat wave is brutal. Drink at least 3 cups of water before entering.",
        "Apply sweat-proof sunscreen SPF 50+ beforehand since you cannot carry sunscreen bottles inside.",
        "Hot dry winds (Loo) blow during summer afternoon matches. Wear full-sleeve linen or cotton shirt to prevent sunburn."
      ]
    },
    pricing: [
      { item: "Packaged Water Cup / Glass", price: 30, issue: "Cold water runs out by the 15th over of the second innings." },
      { item: "Samosa (Pair)", price: 120, issue: "Soggy and highly markup from local rates (normally ₹30)." },
      { item: "Popcorn Bucket", price: 200, issue: "Extremely long queue; cardboard buckets disintegrate due to sweat." },
      { item: "Cold Drink (Paper Cup, 300ml)", price: 80, issue: "Served lukewarm because ice machines struggle under heavy loads." }
    ],
    worstSeatingAreas: [
      { standName: "Lower Tier Block K-N", problem: "Direct blinding afternoon sun, zero overhead shelter.", impact: "High" },
      { standName: "East Stand Lower", problem: "Facing the setting sun directly, blinding glare until sunset.", impact: "High" },
      { standName: "Pillar adjacent blocks (Upper level)", problem: "Concrete structural pillars obstruct 30% of the pitch view.", impact: "Medium" }
    ]
  },
  {
    id: "wankhede",
    name: "Wankhede Stadium",
    location: "Churchgate, Mumbai",
    city: "Mumbai",
    capacity: "33,000",
    metroStation: "Churchgate Railway Station (Western Line) is 200 meters away",
    climateProfile: "Extremely Humid Coastal Heat (Sweat rate is very high, sea breeze sets in past 7 PM)",
    tips: {
      food: [
        "Banned outside food. Inside foods are heavily priced but feature premium local Mumbai brands (Vada Pav, Frankie).",
        "Free tap water station is available near restrooms under MCA guidelines, but queues are incredibly slow; keep change for mineral cup sellers.",
        "Pre-pandemic cups were better; current cups are paper and leak if not consumed quickly."
      ],
      seating: [
        "Vijay Merchant & Sachin Tendulkar stands are great but East/West stands can be blazing hot in the afternoon.",
        "The view is generally intimate and close, but structural steel beams block views in some lower rows of the Sunil Gavaskar stand.",
        "Seats are relatively clean compared to other cities, but still humid and sticky."
      ],
      whatToBring: [
        "Physical Ticket and ID (essential).",
        "Small paper fan. Cell coverage inside Wankhede drops to zero once the stadium fills up; load your digital ticket offline or print it.",
        "No power banks are allowed. Police rules are absolute. Make sure your phone starts at 100% battery or enable power-saver early!"
      ],
      parking: [
        "No general public parking is available anywhere around the stadium or Churchgate streets.",
        "Do NOT attempt to drive. Traffic is dense and roads are barricaded.",
        "Strategy: Take the local train. Churchgate station drops you at the door. If coming from Central/Harbour line, take a cab from CSMT or hike 1.5 km."
      ],
      weather: [
        "The relative humidity of Mumbai is draining. You will sweat consistently. Wear loose-fitting, light-colored cotton clothes.",
        "Dehydration is a fast threat. Keep drinking water even if you do not feel thirsty."
      ]
    },
    pricing: [
      { item: "Vada Pav", price: 80, issue: "Highly overpriced but decent taste." },
      { item: "Club Sandwich", price: 150, issue: "Kept cold, sometimes stale by the end of evening games." },
      { item: "Water Cup (250ml)", price: 25, issue: "Queue takes an average of 12 minutes during overs." },
      { item: "Popcorn Cup", price: 120, issue: "Prepared in advance, often loses crispness due to coastal humidity." }
    ],
    worstSeatingAreas: [
      { standName: "Sunil Gavaskar Stand Ground Level", problem: "Metal mesh security fencing blocks the lower 2 meters of boundary view.", impact: "High" },
      { standName: "East Stand (Siddharth Block)", problem: "Direct sun glare from 2 PM to 5 PM with high humidity.", impact: "High" },
      { standName: "North Stand Lower Rows", problem: "Player dugout can block the view of the deep third-man boundary.", impact: "Low" }
    ]
  },
  {
    id: "chinnaswamy",
    name: "M. Chinnaswamy Stadium",
    location: "Kubbom Park, Bengaluru",
    city: "Bengaluru",
    capacity: "40,000",
    metroStation: "Cubbon Park Metro Station (Purple Line) is a 1-minute walk",
    climateProfile: "Pleasant evening breeze but highly unpredictable rain logic and sudden temperature drops",
    tips: {
      food: [
        "Bengaluru has free water dispensers in almost every stand. Go early in the innings to avoid the rush.",
        "Famous for local delicacies but priced extremely high. Pizza slices cost up to ₹250.",
        "UPI payment is marginally better here than in other cities due to partial 5G boosters in RCB zone, but still highly inconsistent."
      ],
      seating: [
        "Excellent viewing angles everywhere since there are fewer pillar supports in newer stands.",
        "The P2 Stand and Grand Stand offer the best breeze. Lower stands near the boundary are prone to flying drizzle during rain.",
        "Chairs are generally clean but can get damp quickly when Bengaluru weather takes a turn."
      ],
      whatToBring: [
        "Carry a lightweight windcheater/rain poncho in your pocket if cloud cover forms. Large umbrellas are strictly BANNED by police as they can be thrown or block views.",
        "Print out your ticket; barcode scanning must be crisp."
      ],
      parking: [
        "Zero parking inside. Nearby streets (MG Road, Kasturba Road) are strictly No Parking zones with heavy towing.",
        "Paid parking is available at UB City Mall (1.2 km away) but rate is premium (₹80-100/hr) and fills up instantly.",
        "The Metro is perfect. Trains run until 11:30 PM on match days to clear the crowd."
      ],
      weather: [
        "Even on hot days, the wind can pick up suddenly around 7:30 PM. A small handkerchief or cloth is helpful.",
        "Chinnaswamy uses a state-of-the-art SubAir drainage system. Even if it pours, game usually resumes within 15-20 minutes of rain stopping! Do NOT leave the stadium early if it rains."
      ]
    },
    pricing: [
      { item: "Mineral Water (Glass)", price: 20, issue: "Free filtered water is available but runs slow." },
      { item: "Masala Dosa (Mini)", price: 100, issue: "Highly compromised size and texture." },
      { item: "Personal Pizza Slice", price: 220, issue: "Standard chain pizza marked up heavily." },
      { item: "Soft Drink Cup", price: 70, issue: "Contains excess water-ice to bulk the volume." }
    ],
    worstSeatingAreas: [
      { standName: "East Stand (E-Executive Lower)", problem: "Open to skies; if it rains, you are 100% drenched with no shelter.", impact: "High" },
      { standName: "West Stand Behind Sight Screen", problem: "Black screens block direct straight-line viewing; must look at angle.", impact: "Medium" }
    ]
  },
  {
    id: "eden-gardens",
    name: "Eden Gardens",
    location: "Maidan, Kolkata",
    city: "Kolkata",
    capacity: "66,000",
    metroStation: "Esplanade Metro Station is a 10-minute walk through Maidan.",
    climateProfile: "Intense, sweltering tropical humidity with a high chance of Nor'westers (Kalbaishakhi) storms.",
    tips: {
      food: [
        "Traditional Kolkata Fish Fry and rolls are available in select premium stands but standard stands are limited to chips and cold samosas.",
        "Pricing is relatively moderate compared to Wankhede/Mumbai, but water hygiene is often questioned. Stick to sealed water cups."
      ],
      seating: [
        "Stands B, C, K, L are massive. Middle rows offer the best panoramic views.",
        "Lower tiers are extremely close to the turf but security fences are tall and can impair photography.",
        "The wooden and plastic seats in general stands can get very sticky with humidity."
      ],
      whatToBring: [
        "Disposable plastic fan.",
        "Avoid any bags. Ladies' small clutches are sometimes allowed but highly dependent on the cop at the gate. Better to put money/cards directly in pockets."
      ],
      parking: [
        "Ample space on the Maidan, but it is highly unorganized, dusty, muddy when it rains, and security is sparse.",
        "Traffic congestion around Babu Ghat and Red Road is legendary. Cabs will refuse to go close.",
        "Taking the metro or ferry from Howrah to Fairlie Place Ghat is a highly scenic and stress-free alternative."
      ],
      weather: [
        "Kolkata afternoons can feel like a sauna. Wear breathable, loose materials.",
        "Beware of Kalbaishakhi thunderstorms. They hit suddenly with gale-force winds and heavy rain. Seek shelter under upper concrete tiers immediately if storms approach."
      ]
    },
    pricing: [
      { item: "Egg Roll / Chicken Roll", price: 120, issue: "Very oily, might feel heavy in highly humid environment." },
      { item: "Water Glass (200ml)", price: 20, issue: "Water quality from local dispensers can be questionable." },
      { item: "Kolkata Fish Fry (1 pc)", price: 150, issue: "Oily and serves run out very early in the game." },
      { item: "Packaged Chips", price: 40, issue: "Marked up index on standard ₹20 packets." }
    ],
    worstSeatingAreas: [
      { standName: "Block G & H Lower Tier", problem: "Old concrete seating structure with restricted legroom and highly cramped spacing.", impact: "High" },
      { standName: "Block J Upper (Extreme corners)", problem: "High angle which makes it extremely hard to spot the ball in the air.", impact: "Medium" }
    ]
  },
  {
    id: "arun-jaitley",
    name: "Arun Jaitley Stadium",
    location: "Bahadur Shah Zafar Marg, New Delhi",
    city: "New Delhi",
    capacity: "41,000",
    metroStation: "Delhi Gate Metro Station (Violet Line) is right next to Gate 14",
    climateProfile: "Extreme Sweltering Sun (Summer - May) or severe hazardous smog/chill (Winter - Nov)",
    tips: {
      food: [
        "Historically criticized for food quality. Stick to sealed, globally branded stalls inside.",
        "Pricing is high, Samosa is standard, Chole Bhature is occasionally sold in premium enclosures but of average stadium quality.",
        "Ensure you ask for sealed water cups. Hygiene standards at basic tap water channels have had complaints."
      ],
      seating: [
        "The stadium has a weird 'bento-box' commercial building architecture. The views of the game can feel disconnected compared to traditional stadium shapes.",
        "General stands have historically dusty seats because of construction/Delhi pollution. Bring tissue packets!"
      ],
      whatToBring: [
        "A pack of dry tissues and sanitizing wipes (absolute must-have here for seating/washrooms).",
        "E-ticket is NOT allowed; physical ticket collection is mandatory at nearby booths (usually 1-2 days before the match at Feroz Shah Kotla ground gates)."
      ],
      parking: [
        "No public parking is allowed in or near the stadium outskirts.",
        "Paid parking can be searched near Shaheed Park or ITO, but is extremely congested.",
        "Taking the Delhi Gate Metro is super efficient. Gate 10, 11, 14 have direct egress paths to the metro stairs."
      ],
      weather: [
        "In May matching times, the radiation is brutal. The heat is dry and exhausting.",
        "During winter matches, severe smog can drop visibility. Evening matches become extremely chilly after 8 PM."
      ]
    },
    pricing: [
      { item: "Samosa Pair", price: 100, issue: "Slightly dry, often cold because they are pre-packed hours in advance." },
      { item: "Diet Soda / Soft Drink Can", price: 90, issue: "Cans are poured into paper cups, and can be flat." },
      { item: "Water Cup (200ml)", price: 20, issue: "Must buy multiple cups because size is highly small." },
      { item: "Biryani Cup (Veg/Chicken)", price: 250, issue: "Highly spiced, can generate heartburn in dusty heat." }
    ],
    worstSeatingAreas: [
      { standName: "Old Club House Lower Rows", problem: "Iron pillar pillars directly interrupt view of the pitch and sightline to the pitch.", impact: "High" },
      { standName: "East Stand (Concrete Tiers)", problem: "Cramped stone/concrete seating blocks with no plastic backs, very uncomfortable for 4+ hours.", impact: "High" },
      { standName: "West Stand Upper Rows", problem: "Distant view of the opposite side, high wire mesh shields disrupt clean snaps.", impact: "Medium" }
    ]
  },
  {
    id: "chepauk",
    name: "MA Chidambaram Stadium (Chepauk)",
    location: "Chepauk, Chennai",
    city: "Chennai",
    capacity: "50,000",
    metroStation: "Government Estate Metro Station (10-min walk) or Chepauk MRTS Station",
    climateProfile: "Extreme Coastal Humidity & Heavy Heat. Sweat rate is severe. Evening breeze can offer sudden relief.",
    tips: {
      food: [
        "Free RO drinking water is generally provided in all stands by Tamil Nadu Cricket Association (TNCA).",
        "High quality local snacks like Podi Idli or Filter Coffee are available in select stands but sell out within the powerplay.",
        "Be careful with hot food items; coastal heat makes spoil rates higher."
      ],
      seating: [
        "The stadium has beautiful white canopy pillars that block less sun but allow incredible breeze to flow across Stands I, J, K.",
        "Stands C, D, E are generally shaded in the afternoon, while Lower North and South stands face the severe glare of the sun."
      ],
      whatToBring: [
        "Cotton handkerchief to wipe sweat.",
        "Physical Ticket and ID card. Police are highly strict here and may ask you to throw away even your earplugs (no wires of any kind allowed inside)."
      ],
      parking: [
        "Public parking is close to non-existent around Wallajah Road or Chepauk. Use MRTS railway parking blocks, but they fill up 4 hours before the match.",
        "Use the Chepauk MRTS (train) or government metro which is highly connected."
      ],
      weather: [
        "Dehydration is the biggest silent problem at Chepauk. Fans are highly recommended to drink mineral fluids or buttermilk (if available in stadium) regularly.",
        "Wear loose cotton activewear. Synthetic jerseys can stick to your skin and cause rashes."
      ]
    },
    pricing: [
      { item: "Filter Coffee", price: 60, issue: "Highly requested, but cups are small." },
      { item: "Podi Idli (2 pcs)", price: 90, issue: "Authentic Chennai taste but priced premium." },
      { item: "Sealed Water Cup", price: 20, issue: "Inexpensive, and RO water is free in specific stalls." },
      { item: "Popcorn Tub", price: 150, issue: "Standard butter flavor, tends to go soft due to salt absorbing coastal humidity." }
    ],
    worstSeatingAreas: [
      { standName: "Lower Stand K & L (Front rows)", problem: "Strict safety steel nets are highly tall, hindering pristine photography of cricket actions.", impact: "Medium" },
      { standName: "South Stand General Lower", problem: "Heavy exposure to direct midday solar rays before 5:00 PM.", impact: "High" }
    ]
  }
];

export const SECURITY_ITEMS: SecurityChecklistItem[] = [
  { name: "Mobile Phone", category: "Allowed", reason: "Standard utility.", hack: "Keep double-factor authentications loaded. Signal blocks are typical." },
  { name: "Physical Ticket", category: "Allowed", reason: "Mandatory in India. Digital barcodes are rarely accepted at outer security perimeters.", hack: "Do not fold or damage the gate barcode. Keep it dry from body sweat." },
  { name: "Cash & Cards", category: "Allowed", reason: "Required for food.", hack: "Keep paper cash denominations (₹20, ₹50, ₹100). Inside systems struggle with UPI/network failure." },
  { name: "Power Bank", category: "Strictly Forbidden", reason: "Clasified as throwing hazard/missile by local police.", hack: "Charge phone to 100% and set it on ultra power saving mode to survive the 6-hour stadium duration." },
  { name: "Water Bottle (Metal/Plastic)", category: "Strictly Forbidden", reason: "Could be thrown onto the turf at players or officials.", hack: "Empty or filled, plastic or premium metal Flasks will be binned outside. Buy plastic water glasses inside instead." },
  { name: "Backpack & Handbags", category: "Strictly Forbidden", reason: "Slows down security pat-downs heavily; bomb prevention protocol.", hack: "Leave bags in your car or at hotel rooms. There are absolutely no storage locker facilities at Indian stadium gates!" },
  { name: "Earphones/Headphones", category: "Highly Restricted", reason: "Wired earphones are often banned to prevent field throwing or smuggling communication assets.", hack: "Keep them strictly in your vehicle. If you must have them, conceal wireless earbuds in your pocket, but pass police scans carefully." },
  { name: "Coins", category: "Strictly Forbidden", reason: "High risk of fans throwing coins at outfield boundaries or players if a bad decision happens.", hack: "Only bring paper money! Police will empty your pockets of all standard ₹1, ₹2, ₹5, ₹10 coins at the gateway scan." },
  { name: "Helmet", category: "Strictly Forbidden", reason: "Heavy security threat and sitting barrier.", hack: "Motorcycle parkings usually have local vendors who rent out makeshift helmet lockers for ₹50. Use at your own risk, or slide it in the scooter's seat boot." },
  { name: "Umbrella", category: "Strictly Forbidden", reason: "Metal tips are dangerous, and opening them blocks views of the people behind you.", hack: "Wear a cheap pocket plastic rain poncho instead of carrying an umbrella." },
  { name: "Flag Poles (Metal/Wooden)", category: "Strictly Forbidden", reason: "Can be used as sticks or weapons in crowd clashes.", hack: "Remove the pole! Security will allow you to take the cloth flag inside. You can wave it with your hands." },
  { name: "Lighter & Cigarettes", category: "Strictly Forbidden", reason: "Fire safety hazards in crowded stands.", hack: "Leave them outside. Match days are strict non-smoking environments." },
  { name: "Cosmetics & Perfumes", category: "Highly Restricted", reason: "Pressurized deodorant cans and glass bottles are strictly banned.", hack: "Apply lip balm and deodorant before embarking; do not bring them in your pockets." }
];

export const INITIAL_REPORTS: StadiumReport[] = [
  {
    id: "rep-1",
    stadiumId: "narendra-modi",
    category: "Food & Water",
    stand: "Block M - Lower East",
    title: "Drinking water taps are completely dry",
    description: "The free drinking water taps in Block M near washroom 3 have gone completely dry as of the 10th over. Servers are charging ₹50 for cups under the table because of bulk rush. Go to Block L which still has water.",
    severity: "Critical",
    timestamp: "2 hours ago",
    upvotes: 42
  },
  {
    id: "rep-2",
    stadiumId: "wankhede",
    category: "Police & Entry Gates",
    stand: "Gate 4 - Sunil Gavaskar",
    title: "Police seizing coins and power banks ruthlessly",
    description: "Cops at Gate 4 are refusing entry to anyone with car remote keys and metal coin changes. There is a huge argument. Slide your coins into your socks or hide them under the car seat if coming. They also threw a ₹2000 power bank into the trash box!",
    severity: "High",
    timestamp: "1 hour ago",
    upvotes: 89
  },
  {
    id: "rep-3",
    stadiumId: "arun-jaitley",
    category: "Seating & Dirty Facilities",
    stand: "Old Club House Stand",
    title: "Dusty seats - Bring newspaper or tissue",
    description: "Seats in Row J-M are covered in black charcoal dust. The stadium cleaners haven't wiped them since last week. Fans are using their tickets to scrape dust. Bring solid wet wipes if you are entering now!",
    severity: "Warning",
    timestamp: "3 hours ago",
    upvotes: 24
  },
  {
    id: "rep-4",
    stadiumId: "chinnaswamy",
    category: "Parking & Traffic",
    stand: "Gate 1 - Main Entrance",
    title: "Heavy traffic at MG Road, auto surge is high",
    description: "Do not take cabs near Queen's Road. Heavy roadblock by traffic police. Ola/Uber showing ₹500 for 2km. Use the Mahatma Gandhi Road Metro or Walk 1km towards Cubbon Park gate.",
    severity: "Warning",
    timestamp: "30 mins ago",
    upvotes: 15
  },
  {
    id: "rep-5",
    stadiumId: "chepauk",
    category: "Weather & Heat",
    stand: "Lower Stand L - South West",
    title: "Direct scorching sun - High humidity is draining",
    description: "Even at 4 PM, Stand L has direct solar exposure. Two ladies fainted near our row due to humidity. Carry instant hydrating ORS powder to mix with the water cups you get inside. First aid desk is near Gate 7.",
    severity: "High",
    timestamp: "1 hour ago",
    upvotes: 56
  }
];
