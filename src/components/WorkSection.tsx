"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { Search, ChevronLeft, ChevronRight, X, MapPin } from "lucide-react";

type FilterType =
  | "ALL"
  | "SPORTS ARENA & EVENTS"
  | "ARCHITECTURAL & WAYFINDING"
  | "TRAFFIC & HIGHWAY SIGNAGE"
  | "VEHICLE & TRANSIT FLEET";

interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<FilterType, "ALL">;
  subtitle: string;
  image: string;
  location: string;
  description: string;
  featured?: boolean;
  objectPosition?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "f1-indian-gp-checkered-flag-highlight",
    title: "FORMULA 1 INDIAN GRAND PRIX — START/FINISH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Iconic Checkered Flag Stand & FIA Trackside Branding",
    image: "/projects/hero-f1-checkered-flag.jpg",
    location: "Buddh International Circuit, Greater Noida",
    description:
      "Signature motorsport trackside branding, FIA pit-wall signage, and start-finish marshal stand execution at the Formula 1 Indian Grand Prix.",
    featured: true,
  },
  {
    id: "arab-games-arena",
    title: "ARAB GAMES INDOOR ARENA",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Broad Panoramic Floor Branding & Venue Graphics",
    image: "/projects/DSCN0819.JPG",
    location: "International Multi-Sport Arena",
    description:
      "Complete indoor arena look & feel including court perimeter wraps, overhead tier branding, and broadcast-ready venue graphics.",
  },
  {
    id: "arab-games-court",
    title: "FULL-COURT ARENA PERIMETER LED",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Perimeter Boards & Tier Banner Dressing",
    image: "/projects/DSCN0826.JPG",
    location: "Arab Games Indoor Stadium",
    description:
      "Full-court broadcast perspective showcasing synchronized perimeter signage, tier banners, and spectator zone dressing.",
  },
  {
    id: "arab-games-entrance",
    title: "BROADCAST ENTRANCE & VENUE LOOK",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Ceremonial Portals & Event Graphics",
    image: "/projects/DSCN0839.JPG",
    location: "Arab Games Main Concourse",
    description:
      "High-visibility broadcast entrance graphics and modular structural framing engineered for rapid multi-venue deployment.",
  },
  {
    id: "tata-prima-t1",
    title: "TATA PRIMA T1 TRUCK RACING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Motorsport Trackside & Pit Lane Branding",
    image: "/projects/BL11_TATA_1837362f.jpg",
    location: "Buddh International Circuit",
    description:
      "Dynamic high-energy motorsport trackside signage, bridge banners, and championship paddock branding.",
  },
  {
    id: "jk-tyre-racing",
    title: "JK TYRE NATIONAL RACING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Victory Podium & Trackside Branding",
    image: "/projects/IMG_20131201_065452.jpg",
    location: "National Motorsport Circuit",
    description:
      "Precision-fabricated victory podium backdrop, sponsor branding boards, and pit-lane visual systems.",
  },
  {
    id: "fih-hockey-wc",
    title: "FIH HOCKEY WORLD CUP",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Illuminated Scoreboards, Welcome Portals & Tier Branding",
    image: "/projects/Sports_Hockey_WC.jpg",
    location: "Major Dhyan Chand National Stadium, New Delhi",
    description:
      "Complete stadium look & feel featuring illuminated scoreboards, spectator welcome portals, and tier perimeter branding for Hero Honda, SAIL, and ABN AMRO.",
  },
  {
    id: "cwg-2010-pitch",
    title: "DELHI 2010 XIX COMMONWEALTH GAMES",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Stadium Pitch Perimeter, Airport Green Channel & City Wraps",
    image: "/projects/SDC11952.JPG",
    location: "New Delhi (Stadiums, Airport & Nizamuddin Station)",
    description:
      "Multi-venue execution across Delhi 2010 Commonwealth Games: field-of-play perimeter boards, Delhi Tourism bus wraps, Airport Green Channel floor graphics, and Nizamuddin Railway Station murals.",
  },
  {
    id: "nba-basketball-school",
    title: "NBA BASKETBALL SCHOOL INDIA",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Branded Court & Event Backdrop",
    image: "/projects/NBA-Basketball-IOT-School.jpg",
    location: "India On Track Sports Complex",
    description:
      "Grassroots & school sports program branding for NBA Basketball School India On Track with custom court & backdrop graphics.",
  },
  {
    id: "f1-wayfinding-totems",
    title: "BUDDH INTERNATIONAL CIRCUIT TOTEMS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "High-Spec Outdoor Architectural Wayfinding Totems",
    image: "/projects/IMG-20111103-00076.jpg",
    location: "Formula 1 Indian GP Track",
    description:
      "Premium outdoor architectural wayfinding totem structures installed at Buddh International Circuit for the Formula 1 Indian Grand Prix.",
  },
  {
    id: "concourse-totems",
    title: "MULTI-LINGUAL STADIUM TOTEMS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Interior Concourse Directional Totems (Gate 4 & 5)",
    image: "/projects/DSCN0845.JPG",
    location: "Stadium Concourse Plaza",
    description:
      "Clean multi-lingual architectural directional totems ('You are the Star', Gate 4 & 5) engineered for high-volume pedestrian flow.",
  },
  {
    id: "yamuna-exit-3",
    title: "YAMUNA EXPRESSWAY EXIT-3 GANTRY",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Overhead Highway Directional Gantry (Bulandshahr / Jewar)",
    image: "/projects/IMG_20140528_145056.jpg",
    location: "Yamuna Expressway",
    description:
      "Engineering-grade retro-reflective overhead highway gantry directional signage fabricated to IRC & MoRTH standards.",
  },
  {
    id: "yamuna-multi-lane",
    title: "MULTI-LANE EXPRESSWAY GANTRY",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Full-Span Structural Highway Gantry",
    image: "/projects/IMG_20140528_145032.jpg",
    location: "Yamuna Expressway Corridor",
    description:
      "Heavy structural steel gantry spanning multi-lane expressway carriageways with microprismatic reflective sheeting.",
  },
  {
    id: "yamuna-distance-board",
    title: "DISTANCE & EXIT GANTRY BOARD",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Highway Public Facility Exit Guide Sign",
    image: "/projects/IMG_20140528_145018.jpg",
    location: "Yamuna Expressway",
    description:
      "High-contrast nighttime legibility distance and exit notification gantry boards installed across active highway lanes.",
  },
  {
    id: "jewar-toll-plaza",
    title: "JEWAR TOLL PLAZA BRANDING",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Jaypee Infratech Expressway Entry Signage",
    image: "/projects/100_3163.JPG",
    location: "Jewar Toll Plaza",
    description:
      "Turnkey toll plaza canopy branding, lane indicator signs, and expressway entry fascia structures.",
  },
  {
    id: "fop-structural-mounting",
    title: "HIGHWAY BILLBOARD MOUNTING",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Heavy Structural Mounting & Crane Rigging",
    image: "/projects/FOP-Mounting-Pics.JPG",
    location: "National Highway Network",
    description:
      "Daylight structural erection and certified crane rigging for large-scale highway billboards and overhead gantry frameworks.",
  },
  {
    id: "ipl-rcb-stadium",
    title: "IPL RCB STADIUM BRANDING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Full-Tier Stadium Canopy & Perimeter Dressing",
    image: "/projects/ipl-rcb-stadium.jpg",
    location: "M. Chinnaswamy Stadium, Bengaluru",
    description:
      "Massive Royal Challengers Bangalore canopy banners, upper & lower tier wraps, and IPL perimeter signage.",
  },
  {
    id: "ipl-cricket-match",
    title: "IPL TWENTY20 CRICKET VENUE",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Stumps, Tri-Vision Boards, Dugouts & Cheer Sticks",
    image: "/projects/ipl-cricket-stadium.jpg",
    location: "IPL Host Stadiums Across India",
    description:
      "Complete cricket tournament branding including stump wraps, signature bats, tri-vision boards, player dugouts, and perimeter signage.",
  },
  {
    id: "hockey-wc-portal",
    title: "HOCKEY WORLD CUP WELCOME PORTAL",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Hero Honda FIH World Cup Entry Arch & Branding",
    image: "/projects/hockey-wc-portal.jpg",
    location: "Major Dhyan Chand National Stadium",
    description:
      "Custom entrance welcome portal and security corridor branding for the Hero Honda FIH Hockey World Cup.",
  },
  {
    id: "hockey-wc-pitch",
    title: "HOCKEY WORLD CUP PITCH PERIMETER",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Broadcast Camera Platform & Sponsor Perimeter Boards",
    image: "/projects/hockey-wc-pitch.jpg",
    location: "Major Dhyan Chand National Stadium",
    description:
      "Field-of-play perimeter sponsor boards for SAIL, Hero Honda, and Sign-Age India Pvt. Ltd. at the Hockey World Cup.",
  },
  {
    id: "golf-johnnie-walker",
    title: "JOHNNIE WALKER CLASSIC GOLF",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Tee Box Backdrops & Course Branding",
    image: "/projects/golf-johnnie-walker.jpg",
    location: "DLF Golf & Country Club",
    description:
      "Premium tee-box branding, Rolex clock surrounds, and championship course signage for Johnnie Walker Classic.",
  },
  {
    id: "golf-johnnie-walker-leaderboard",
    title: "JOHNNIE WALKER LEADERBOARD",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Custom Fabricated Tournament Scoreboard",
    image: "/projects/golf-johnnie-walker-leaderboard.jpg",
    location: "Championship Golf Course",
    description:
      "Large-format outdoor structural leaderboard engineered for live scoring and broadcast visibility.",
  },
  {
    id: "bilt-golf-skins",
    title: "BILT SKINS GOLF TOURNAMENT",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Course Perimeter Boards & Hospitality Signage",
    image: "/projects/bilt-golf-skins.jpg",
    location: "Golf Course Greens",
    description:
      "Clean weather-resistant course perimeter signage, sponsor boards, and hospitality zone umbrellas.",
  },
  {
    id: "bilt-golf-ball",
    title: "BILT GIANT 3D GOLF SCULPTURE",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "3D Fiberglass Brand Installation",
    image: "/projects/bilt-golf-ball.jpg",
    location: "Bilt Golf Championship",
    description:
      "Custom 3D oversized branded golf ball installation serving as an iconic photo point and sponsor landmark.",
  },
  {
    id: "kick-off-goa-backdrop",
    title: "KICK-OFF GOA MEDIA BACKDROP",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Airtel, IMG & Manchester United Soccer Schools",
    image: "/projects/kick-off-goa-backdrop.jpg",
    location: "Goa Football Stadium",
    description:
      "Press conference step-and-repeat wall, player cutouts, and stadium perimeter branding for Kick-Off Goa.",
  },
  {
    id: "maggi-minithon-arch",
    title: "MAGGI MINITHON FINISH ARCH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Inflatable Finish Line Arch & Event Branding",
    image: "/projects/maggi-minithon-arch.jpg",
    location: "Pan-India School Marathon",
    description:
      "Turnkey marathon start/finish inflatable arches, stage backdrops, and promotional event signage for Nestlé India.",
  },
  {
    id: "cwg-airport-green-channel",
    title: "CWG 2010 AIRPORT GREEN CHANNEL",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Custom Terminal Directional & Floor Graphics",
    image: "/projects/cwg-airport-green-channel.jpg",
    location: "Indira Gandhi International Airport, New Delhi",
    description:
      "Illuminated terminal overhead signage and anti-skid floor mascot graphics welcoming CWG 2010 athletes and delegates.",
  },
  {
    id: "cwg-nizamuddin-station",
    title: "CWG 2010 NIZAMUDDIN STATION",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Transit Concourse Wall Murals & Facade Dressing",
    image: "/projects/cwg-nizamuddin-station.jpg",
    location: "Hazrat Nizamuddin Railway Station, New Delhi",
    description:
      "Large-scale architectural wall murals and transit concourse branding for Delhi 2010 Commonwealth Games.",
  },
  {
    id: "cwg-bus-wrap",
    title: "CWG 2010 DELHI TOURISM BUS WRAP",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Full-Body Cast Vinyl Transit Fleet Livery",
    image: "/projects/cwg-bus-wrap.jpg",
    location: "Delhi NCR Transit Network",
    description:
      "Vibrant full-body transit bus wrap featuring Delhi Tourism & CWG 2010 'Come Out and Play' mascot graphics.",
  },
  {
    id: "bic-f1-grandstand-track",
    title: "BUDDH INTERNATIONAL CIRCUIT F1 GRANDSTAND",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Main Grandstand Facade & Trackside Branding",
    image: "/projects/glimpse/glimpse_p1_1.jpg",
    location: "Buddh International Circuit, Greater Noida",
    description:
      "Large-format stadium facade graphics, circuit logo installation, and trackside dressing for Formula 1 Indian Grand Prix.",
  },
  {
    id: "bic-grandstand-checkered-install",
    title: "BIC GRANDSTAND CHECKERED FACADE INSTALL",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "High-Elevation Boom Lift Facade Wrap",
    image: "/projects/glimpse/glimpse_p1_2.jpg",
    location: "Buddh International Circuit, Greater Noida",
    description:
      "Precision high-altitude facade installation of the iconic checkered flag and F1 graphic panels across the main grandstand.",
  },
  {
    id: "fly-emirates-soccer-schools",
    title: "EMIRATES SOCCER SCHOOLS DUBAI",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Press Conference Backdrop & Event Branding",
    image: "/projects/glimpse/glimpse_p2_2.png",
    location: "Dubai, UAE",
    description:
      "Custom curved press backdrop and international football launch branding for Fly Emirates & Arsenal Soccer Schools Dubai.",
  },
  {
    id: "f1-checkered-flag-trackside",
    title: "INDIAN GRAND PRIX TRACKSIDE BRANDING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Pit Wall & Start-Finish Gantry Graphics",
    image: "/projects/glimpse/glimpse_p3_2.jpg",
    location: "Buddh International Circuit",
    description:
      "High-visibility trackside perimeter signage and start-finish gantry branding at the Formula 1 Indian Grand Prix.",
  },
  {
    id: "jk-tyre-fmsci-podium",
    title: "JK TYRE & FMSCI FESTIVAL OF SPEED",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Championship Victory Podium & Backdrop",
    image: "/projects/glimpse/glimpse_p3_3.jpg",
    location: "Buddh International Circuit",
    description:
      "Multi-tier championship victory podium, sponsor branding walls, and national racing backdrop fabrication.",
  },
  {
    id: "hockey-wc-signage-perimeter",
    title: "HOCKEY WORLD CUP PITCH PERIMETER",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Field-Level Broadcast Perimeter Boards",
    image: "/projects/glimpse/glimpse_p4_1.jpg",
    location: "Major Dhyan Chand National Stadium, New Delhi",
    description:
      "Continuous field-level perimeter branding boards and stadium signage engineered for live international hockey broadcasts.",
  },
  {
    id: "yamuna-expressway-welcome-gantry",
    title: "YAMUNA EXPRESSWAY OVERHEAD GANTRY",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Bilingual Steel Truss Highway Portal Sign",
    image: "/projects/glimpse/glimpse_p5_2.jpg",
    location: "Yamuna Expressway, Uttar Pradesh",
    description:
      "Full-span structural steel overhead highway gantry featuring high-intensity retro-reflective bilingual welcome signage.",
  },
  {
    id: "yamuna-expressway-approach-plaza",
    title: "YAMUNA EXPRESSWAY APPROACH & TOLL SIGNAGE",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Multi-Lane Expressway Gantries & Channelization",
    image: "/projects/glimpse/glimpse_p5_3.jpg",
    location: "Yamuna Expressway Corridor",
    description:
      "Integrated expressway corridor welcome portals, lane-guidance gantries, and high-visibility traffic management signage.",
  },
  {
    id: "motorsport-helicopter-livery",
    title: "AERIAL MOTORSPORT HELICOPTER LIVERY",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Aviation-Grade Checkered Vinyl Branding",
    image: "/projects/glimpse/glimpse_p6_2.jpg",
    location: "Buddh International Circuit",
    description:
      "Specialized aviation-grade cast vinyl livery and checkered motorsport markings applied to VIP event helicopters.",
  },
  {
    id: "fedex-express-fleet-wrap",
    title: "FEDEX EXPRESS COMMERCIAL FLEET",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Corporate Delivery Fleet Graphics",
    image: "/projects/glimpse/glimpse_p6_3.jpg",
    location: "Pan-India Logistics Network",
    description:
      "Standardized weather-resistant commercial fleet graphics and corporate identity branding for FedEx Express vehicles.",
  },
  {
    id: "jewar-toll-plaza-emergency-fleet",
    title: "JEWAR TOLL PLAZA & EMERGENCY FLEET",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Plaza Building Fascia & Rescue Vehicle Wraps",
    image: "/projects/glimpse/glimpse_p7_2.jpg",
    location: "Jewar Toll Plaza, Yamuna Expressway",
    description:
      "Turnkey plaza building signage, First Aid facility fascia, and reflective emergency ambulance & fire rescue fleet branding.",
  },
  {
    id: "backlit-taj-silhouette-wall",
    title: "BACKLIT ARCHITECTURAL FEATURE WALL",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "LED Halo-Lit Laser-Cut Interior Mural",
    image: "/projects/glimpse/glimpse_p7_3.jpg",
    location: "VIP Hospitality Lounge",
    description:
      "Custom CNC-cut architectural silhouette wall with warm LED halo backlighting and dimensional geometric mosaic cladding.",
  },
  {
    id: "johnnie-walker-golf-tee-rolex",
    title: "JOHNNIE WALKER CLASSIC GOLF",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Tee-Box Branding & Official Rolex Timepiece",
    image: "/projects/events/event_p2_1.jpg",
    location: "IMG International Golf Tournament",
    description:
      "Complete tee-box perimeter branding, custom sponsor backdrops, and integrated Rolex official tournament clock housing.",
  },
  {
    id: "johnnie-walker-hole-10-markers",
    title: "JOHNNIE WALKER HOLE 10 SIGNAGE",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Yardage & Par-4 Course Backdrops",
    image: "/projects/events/event_p3_2.jpg",
    location: "IMG Golf Championship Course",
    description:
      "High-contrast course yardage walls and hole marker graphics engineered for broadcast camera visibility.",
  },
  {
    id: "johnnie-walker-leaderboard",
    title: "JOHNNIE WALKER TOURNAMENT LEADERBOARD",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Structural Leaderboard & Registration Pavilion",
    image: "/projects/events/event_p4_1.jpg",
    location: "IMG Championship Golf Club",
    description:
      "Large-format tournament scoring leaderboard structure, fairway perimeter boards, and branded hospitality registration desk.",
  },
  {
    id: "kick-off-goa-stadium-cutouts",
    title: "KICK OFF GOA — STADIUM & CUTOUTS",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Manchester United Soccer Schools Pitch Branding",
    image: "/projects/events/event_p5_2.jpg",
    location: "Fatorda Stadium, Goa (IMG / Airtel / AIFF)",
    description:
      "Life-size player training cutouts, Airtel perimeter pitch banners, and full-stadium football clinic dressing for IMG.",
  },
  {
    id: "kick-off-goa-training-pitch",
    title: "KICK OFF GOA — ON-FIELD COLLATERALS",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Branded Training Equipment & Dugout Banners",
    image: "/projects/events/event_p6_2.jpg",
    location: "Goa Football Stadium",
    description:
      "Custom die-cut player training walls, Nike & Airtel pitchside branding, and coaching zone signage.",
  },
  {
    id: "kick-off-goa-press-backdrop",
    title: "KICK OFF GOA — PRESS WALL & PYLONS",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Media Step-and-Repeat & Entrance Totems",
    image: "/projects/events/event_p7_1.jpg",
    location: "Goa Stadium Concourse",
    description:
      "High-impact step-and-repeat media backdrop, roll-up standees, and 3D entrance pylon totems for IMG, Airtel & AIFF.",
  },
  {
    id: "kick-off-goa-entrance-totems",
    title: "KICK OFF GOA — 3D ENTRANCE TOTEMS",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Freestanding Directional Event Pylons",
    image: "/projects/events/event_p7_2.jpg",
    location: "Goa Stadium Approach Road",
    description:
      "Weather-resistant freestanding red aluminum composite entrance totems welcoming players and spectators.",
  },
  {
    id: "bilt-skins-golf-stage",
    title: "BILT SKINS GOLF WITH VIJAY SINGH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Championship Presentation Stage & Backdrops",
    image: "/projects/events/event_p10_1.jpg",
    location: "DLF Golf & Country Club, Gurgaon (IMG)",
    description:
      "Multi-panel press & prize presentation backdrops and stage graphics for the BILT Skins Golf tournament.",
  },
  {
    id: "bilt-golf-dlf-tee-branding",
    title: "BILT GOLF — DLF COURSE BRANDING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Hole-1 Perimeter Boards & Hospitality Tents",
    image: "/projects/events/event_p11_2.jpg",
    location: "DLF Golf & Country Club, Gurgaon",
    description:
      "Turnkey golf course signage including DLF & BILT perimeter boards, directional totems, and branded hospitality umbrellas.",
  },
  {
    id: "bilt-golf-giant-installation",
    title: "BILT GOLF — 3D GIANT GOLF BALL",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Custom 3D Branded Photo-Op Sculpture",
    image: "/projects/events/event_p12_2.jpg",
    location: "DLF Golf & Country Club",
    description:
      "Oversized custom-fabricated 3D golf ball sculpture with BILT branding and course-wide directional signage.",
  },
  {
    id: "bilt-golf-cart-fleet-wayfinding",
    title: "BILT GOLF — CART FLEET & WAYFINDING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "VIP Golf Cart Numbering & Course Totems",
    image: "/projects/events/event_p13_1.jpg",
    location: "DLF Golf & Country Club",
    description:
      "Numbered VIP golf cart fleet decals, marshal bibs, and freestanding directional course totems.",
  },
  {
    id: "maggi-minithon-stadium-booths",
    title: "NESTLÉ MAGGI MINITHON STADIUM",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Athletic Stadium Tiers & Activation Canopies",
    image: "/projects/events/event_p15_1.jpg",
    location: "Nestlé India Ltd. — National School Series",
    description:
      "Full athletic stadium tier banners for Milo & Maggi along with branded activation canopies and crowd barriers.",
  },
  {
    id: "maggi-minithon-finish-arch",
    title: "MAGGI MINITHON — INFLATABLE FINISH ARCH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Road Race Finish Gantry & Route Banners",
    image: "/projects/events/event_p16_2.jpg",
    location: "Nestlé India Ltd. — Multi-City Road Race",
    description:
      "Custom pneumatic finish-line arch, route directional banners, and stage presentation backdrops for Maggi Minithon.",
  },
  {
    id: "maggi-minithon-aerial-venue",
    title: "MAGGI MINITHON — PANORAMIC VENUE LOOK",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "School Ground & Marathon Start-Line Dressing",
    image: "/projects/events/event_p17_1.jpg",
    location: "Ryan International & National Venues",
    description:
      "Large-scale school ground perimeter dressing, stage banners, and high-energy marathon start-finish branding.",
  },
  {
    id: "arab-games-doha-vip-facade",
    title: "ARAB GAMES DOHA 2011 — VIP ENTRANCE",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Bilingual Architectural Glass Facade Wrap",
    image: "/projects/gallery-batch/DSCN0833.JPG",
    location: "Doha, Qatar",
    description:
      "Full-height bilingual VIP entrance facade wrap featuring custom die-cut sport pictograms and ceremonial entrance dressing.",
  },
  {
    id: "fih-world-cup-hero-honda-board",
    title: "HERO HONDA FIH WORLD CUP DELHI 2010",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Freestanding Pitchside Sponsor Board",
    image: "/projects/gallery-batch/SDC11362.JPG",
    location: "Major Dhyan Chand National Stadium, New Delhi",
    description:
      "Heavy-duty weighted freestanding pitchside perimeter board engineered for Hero Honda FIH Hockey World Cup Delhi 2010.",
  },
  {
    id: "fih-hockey-broadcast-perimeter",
    title: "FIH HOCKEY — BROADCAST PERIMETER BOARDS",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Sign-Age India & Official Sponsor Pitch Wrap",
    image: "/projects/gallery-batch/DSCN0269.JPG",
    location: "National Stadium, New Delhi",
    description:
      "Continuous camera-facing pitchside perimeter branding featuring Hero Honda, SAIL, Le Meridien, and Sign-Age India Pvt. Ltd.",
  },
  {
    id: "signage-group-hockey-action",
    title: "HOCKEY WORLD CUP — LIVE ARENA ACTION",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Sports Authority of India & Perimeter Signage",
    image: "/projects/gallery-batch/Signage-Group-Hockey-Event.jpg",
    location: "New Delhi",
    description:
      "Field-level broadcast perimeter signage and spectator gallery graphics executed for international hockey competition.",
  },
  {
    id: "highway-masala-12m-pylon-cad",
    title: "HIGHWAY MASALA — 12M ILLUMINATED PYLON",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Structural Pole, RCC Foundation & 3D LED Letters",
    image: "/projects/gallery-batch/highway-masala-design-2.jpg",
    location: "Allahabad Vikas Pradhikaran",
    description:
      "Turnkey engineering drawing and fabrication of 12-meter structural steel highway pylon with reverse-illuminated 3D aluminium letters.",
  },
  {
    id: "fedex-aviation-ground-fleet",
    title: "FEDEX EXPRESS — AVIATION & GROUND FLEET",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Aircraft & Multi-Vehicle Commercial Fleet Livery",
    image: "/projects/gallery-batch/fleet.jpg",
    location: "Pan-India Logistics & Cargo Hubs",
    description:
      "Standardized high-durability commercial fleet graphics across Express, Freight, Ground, and Custom Critical transport units.",
  },
  {
    id: "rca-curved-team-dugout",
    title: "RAJASTHAN CRICKET ASSOCIATION — DUGOUT",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Custom Curved Steel & Acrylic Player Shelter",
    image: "/projects/gallery-batch/DSC00323.JPG",
    location: "Jaipur, Rajasthan",
    description:
      "Custom-engineered curved team dugout with branded side panels, ergonomic bucket seating, and overhead sponsor fascia.",
  },
  {
    id: "signage-group-expo-pavilion",
    title: "SIGNAGE GROUP — INTERACTIVE EXPO PAVILION",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Modular Exhibition Stall & Digital Display",
    image: "/projects/gallery-batch/IMG-20160807-WA0028.jpg",
    location: "National Trade Exhibition",
    description:
      "Turnkey exhibition pavilion featuring backlit fascia signage, product display towers, and interactive technology demo counters.",
  },
  {
    id: "lions-football-feather-flag",
    title: "LIONS FOOTBALL — FEATHER FLAG & A-FRAME",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Portable Sideline Teardrop Flag & Pop-Up Banner",
    image: "/projects/gallery-batch/feather-flag-1.jpg",
    location: "Football Matchday Sideline",
    description:
      "Wind-resistant dye-sublimated feather flag and horizontal pop-up A-frame sideline banner for field-side sports branding.",
  },
  {
    id: "football-supporter-crowd-flags",
    title: "STADIUM SUPPORTER FLAGS & CROWD BANNER",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Large-Format Fan Stand Banners & Match Flags",
    image: "/projects/gallery-batch/football-supporter-flag.jpg",
    location: "International Football Stadium",
    description:
      "High-impact oversized stadium terrace supporter banners and waving matchday flags engineered for television broadcasts.",
  },
  {
    id: "vodafone-teardrop-feather-flag",
    title: "VODAFONE — TEARDROP FEATHER STAND",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Weighted Base Outdoor Event Feather Flag",
    image: "/projects/gallery-batch/IMG-20170217-WA0050.jpg",
    location: "Retail & Outdoor Sports Activations",
    description:
      "Portable steel-base teardrop feather flag banner engineered for outdoor brand activations and stadium fan zones.",
  },
  {
    id: "bic-paddock-grandstand-panorama",
    title: "BUDDH INTERNATIONAL CIRCUIT — PADDOCK & STAND",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Panoramic Grandstand Roof & Paddock Tower Branding",
    image: "/projects/showcase-batch/BIC_PADDOCK_MGS.jpg",
    location: "Greater Noida, Uttar Pradesh",
    description:
      "Full architectural branding of the iconic wave-roof grandstand and multi-storey Formula 1 race control & paddock tower.",
  },
  {
    id: "qatar-exxonmobil-tennis-mural",
    title: "QATAR EXXONMOBIL OPEN — STADIUM MURAL",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Super-Wide Outdoor Tennis Venue Graphic Wall",
    image: "/projects/showcase-batch/IMG_1811.JPG",
    location: "Khalifa International Tennis Complex, Doha",
    description:
      "High-resolution panoramic athlete mural and tournament entrance fascia engineered for UV weather resistance.",
  },
  {
    id: "adidas-goalkeeper-bridge-arch",
    title: "ADIDAS — OVERSIZED GOALKEEPER BRIDGE ARCH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Monumental Structural Highway Overpass Installation",
    image: "/projects/showcase-batch/soccer-bridge.jpg",
    location: "International Football Activation",
    description:
      "Custom-engineered monumental steel truss & large-format vinyl bridge arch spanning an active multi-lane expressway.",
  },
  {
    id: "cwg-dhyan-chand-pylon",
    title: "CWG 2010 — MAJOR DHYAN CHAND STADIUM PYLON",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Custom Stainless Steel & Acrylic Venue Monolith",
    image: "/projects/showcase-batch/sports-1.jpg",
    location: "Major Dhyan Chand National Stadium, New Delhi",
    description:
      "Signature brushed stainless-steel architectural wayfinding monolith with bilingual athlete & official directional panels.",
    objectPosition: "object-top",
  },
  {
    id: "cwg-stadium-boulevard-totems",
    title: "CWG 2010 — STADIUM BOULEVARD WAYFINDING",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Parking, VIP & Accreditation Directional Monolith",
    image: "/projects/showcase-batch/sports-2.jpg",
    location: "New Delhi Games Precinct",
    description:
      "Coordinated external stadium boulevard wayfinding totems guiding VVIP, family, and media traffic flows.",
  },
  {
    id: "nissan-spg-dealership-fascia",
    title: "NISSAN SPG — AUTOMOTIVE DEALERSHIP FASCIA",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "3D Channel Letters, ACP Cladding & Entry Portal",
    image: "/projects/showcase-batch/DSC00035.JPG",
    location: "Automotive Retail Network",
    description:
      "Turnkey automotive dealership exterior branding featuring dimensional Nissan emblem, ACP facade, and launch arch.",
  },
  {
    id: "yamuna-expressway-toll-fascia",
    title: "YAMUNA EXPRESSWAY — GOLDEN MILES FASCIA",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Toll Administration Building Illuminated Fascia",
    image: "/projects/showcase-batch/100_3099.JPG",
    location: "Yamuna Expressway (165 Km Corridor)",
    description:
      "Large-format illuminated architectural fascia for Jaypee Infratech along the 165-km access-controlled expressway.",
  },
  {
    id: "yamuna-expressway-go-slow-sign",
    title: "YAMUNA EXPRESSWAY — REGULATORY DIVERSION SIGN",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "IRC-Compliant High-Intensity Retro-Reflective Sign",
    image: "/projects/showcase-batch/100_3108.JPG",
    location: "Yamuna Expressway Corridor",
    description:
      "IRC-compliant structural steel pole-mounted 'Go Slow — Diversion 2 km Ahead' safety sign with Type IV/XI sheeting.",
  },
  {
    id: "highway-masala-diamond-sign",
    title: "HIGHWAY MASALA — EXPRESSWAY WAYSIDE SIGN",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Custom Cut-Out Diamond Pylon along Expressway",
    image: "/projects/showcase-batch/20140530_152936.JPG",
    location: "Expressway Wayside Amenity",
    description:
      "Custom-fabricated diamond wayside sign with 3D dimensional lettering installed beside expressway crash barriers.",
  },
  {
    id: "signage-group-b6-expo-booth",
    title: "SIGNAGE GROUP — B6 TRADE EXPO PAVILION",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Turnkey Exhibition Stall, Inflatables & Feather Flags",
    image: "/projects/showcase-batch/20150726_154021.JPG",
    location: "National Brand & Retail Expo",
    description:
      "High-traffic exhibition booth showcasing illuminated signage, pneumatic columns, Lexus/EA displays, and feather flags.",
  },
  {
    id: "signage-group-process-pavilion",
    title: "SIGNAGE GROUP — 4-STAGE EXECUTION PAVILION",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Interactive Brand Wall & Modular Demo Counters",
    image: "/projects/showcase-batch/IMG-20160804-WA0020.jpg",
    location: "Corporate Signage & Retail Summit",
    description:
      "Modular exhibition pavilion highlighting Signage Group's Define/Design, Translate/Estimate, Prototype/Produce, and Install/Monitor workflow.",
  },
  {
    id: "signage-group-vr-kiosk-showcase",
    title: "SIGNAGE GROUP — INTERACTIVE VR & KIOSK LAB",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Digital Experience Kiosks & 3D Prototyping Display",
    image: "/projects/showcase-batch/IMG_6818.JPG",
    location: "Interactive Technologies Showcase",
    description:
      "Custom digital experience kiosk featuring VR headsets, interactive projection demos, and backlit 3D graphic panels.",
  },
  {
    id: "monster-lays-branded-lounge-pop",
    title: "MONSTER ENERGY & LAY'S — BRANDED POP LOUNGE",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Custom Branded Seating, Ottomans & Retail POP",
    image: "/projects/showcase-batch/IMG_6821.JPG",
    location: "Retail & Interactive Experience Zone",
    description:
      "Custom-upholstered branded lounge chairs, cylindrical ottomans, and interactive media display walls for FMCG & beverage brands.",
  },
  {
    id: "maruti-nexa-showroom-furniture",
    title: "MARUTI SUZUKI NEXA — SHOWROOM FURNITURE",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "5–6 Showrooms & 7–10 Studio Showrooms / Month Pan-India",
    image: "/projects/signage-india/si_p4_1.jpg",
    location: "Maruti Suzuki India Ltd. — Pan-India",
    description:
      "Turnkey fabrication & supply of NEXA Showroom modular glass partitions, black monolithic reception desks, and Genuine NEXA Accessories displays.",
  },
  {
    id: "maruti-nexa-accessories-lounge",
    title: "MARUTI SUZUKI NEXA — ACCESSORIES & LOUNGE",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Genuine NEXA Accessories Wall & Customer Lounge",
    image: "/projects/signage-india/si_p5_1.jpg",
    location: "NEXA Flagship Showrooms, Pan-India",
    description:
      "Custom-engineered retail display cabinetry, illuminated slatwall merchandising bays, and premium automotive customer lounge furniture.",
  },
  {
    id: "maruti-nexa-service-workshop",
    title: "MARUTI SUZUKI — NEXA SERVICE WORKSHOPS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "4–5 NEXA Workshops / Month Pan-India Supply",
    image: "/projects/signage-india/si_p6_2.jpg",
    location: "NEXA Service Centers, Pan-India",
    description:
      "Standardized NEXA Service reception desks, backlit logo backdrops, advisor workstations, and customer waiting lounges.",
  },
  {
    id: "grand-vitara-full-vehicle-wrap",
    title: "MARUTI SUZUKI GRAND VITARA — FULL WRAP",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Precision Matte Black Cast Automotive Vinyl Wrap",
    image: "/projects/signage-india/si_p8_1.jpg",
    location: "NEXA Showroom Fleet Rollout",
    description:
      "Seamless full-body matte black automotive vinyl wrapping executed with zero paint damage and precision recessed detailing.",
  },
  {
    id: "sapphire-kfc-turnkey-civil",
    title: "SAPPHIRE FOODS (KFC) — TURNKEY CIVIL & INTERIOR",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "45–60 Days Complete Store Delivery · North Region",
    image: "/projects/signage-india/si_p10_1.jpg",
    location: "Sapphire Foods India Ltd. — North India",
    description:
      "End-to-end civil construction, counter fabrication, ceiling baffles, wall murals, and QSR dining interiors for KFC flagship outlets.",
  },
  {
    id: "sapphire-kfc-qsr-exterior",
    title: "SAPPHIRE FOODS (KFC) — QSR DRIVE-THRU BRANDING",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "48–50 Stores / Year Internal & External Branding",
    image: "/projects/signage-india/si_p11_1.jpg",
    location: "Sapphire Foods India Ltd. — North Region",
    description:
      "Illuminated channel-letter exterior facades, louver cladding, bilingual regional signage, and drive-thru lane portals.",
  },
  {
    id: "sapphire-kfc-pole-pylons",
    title: "SAPPHIRE FOODS (KFC) — HIGHWAY POLE PYLONS",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "18–20 High-Mast Illuminated Pylons / Year",
    image: "/projects/signage-india/si_p13_1.jpg",
    location: "Sapphire Foods India Ltd. — Highway Corridors",
    description:
      "Structural steel lattice & monopole KFC Drive-Thru highway pylons engineered for long-range expressway visibility.",
  },
  {
    id: "sapphire-kfc-ss-dead-equipments",
    title: "SAPPHIRE FOODS — SS DEAD EQUIPMENTS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "28–30 Stores / Year Stainless Steel Kitchen Fabrication",
    image: "/projects/signage-india/si_p14_1.jpg",
    location: "In-House SS Fabrication — Noida Units I & II",
    description:
      "Heavy-duty 304-grade stainless steel exhaust hoods, commercial kitchen tables, triple-compartment sinks, and prep racks.",
  },
  {
    id: "mb-chicken-drive-thru-signage",
    title: "MB CHICKEN — QSR & DRIVE-THRU SIGNAGES",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Complete Exterior Facade & Menu Boards · 6 Stores",
    image: "/projects/signage-india/si_p18_1.jpg",
    location: "North India QSR Network",
    description:
      "Turnkey Drive-Thru height gantries, illuminated 3D channel letters, canopy fascia, and backlit outdoor menu boards.",
  },
  {
    id: "burger-king-rba-drive-thru",
    title: "BURGER KING (RBA) — DRIVE-THRU & BK CAFÉ",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "5–6 Flagship Stores / Year · Restaurant Brand Asia",
    image: "/projects/signage-india/si_p20_1.jpg",
    location: "Restaurant Brand Asia — North Region",
    description:
      "Complete internal & external QSR branding for Burger King and BK Café including Drive-Thru portals and illuminated architectural signage.",
  },
  {
    id: "burger-king-digital-kiosks-interior",
    title: "BURGER KING — ORDER KIOSKS & NEON INTERIORS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Self-Order Kiosk Bays & Illuminated Interior Graphics",
    image: "/projects/signage-india/si_p21_1.jpg",
    location: "Restaurant Brand Asia — North Region",
    description:
      "Custom self-ordering digital kiosk surrounds, BK Café illuminated fascia, and 'Have It Your Way' / 'Home of the Whopper' interior wall signs.",
  },
];

const filterCategories: FilterType[] = [
  "ALL",
  "SPORTS ARENA & EVENTS",
  "ARCHITECTURAL & WAYFINDING",
  "TRAFFIC & HIGHWAY SIGNAGE",
  "VEHICLE & TRANSIT FLEET",
];

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === "ALL" || item.category === activeFilter
  );

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] || null : null;

  const handlePrevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  return (
    <section id="section-work" className="py-28 bg-white text-[#121417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="OUR PROJECT GALLERY"
          theme="light"
          subtitleReact={
            <span>
              Explore real stadium arenas, motorsport circuits, concourse wayfinding, and expressway gantries executed by{" "}
              <strong className="font-semibold text-black">The Signage Group</strong>.
            </span>
          }
        />

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-5 mb-12 font-oswald text-xs md:text-sm tracking-wider uppercase font-semibold">
          {filterCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-3.5 py-2 rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#121417] text-[#F5B82E]"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-black"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightboxIndex(idx)}
                className={`relative group rounded-2xl overflow-hidden bg-gray-100 cursor-pointer shadow-sm border ${
                  item.featured
                    ? "sm:col-span-2 lg:col-span-3 aspect-[16/9] md:aspect-[21/9] border-[#F5B82E]/70 shadow-lg"
                    : "aspect-[4/3] border-gray-200/80"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={
                    item.featured
                      ? "100vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                    item.featured
                      ? "object-[center_20%]"
                      : item.objectPosition || ""
                  }`}
                />

                {/* Featured Highlight Persistent Caption */}
                {item.featured && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/90 via-[#121417]/25 to-transparent flex flex-col justify-between p-5 md:p-8 text-white group-hover:opacity-0 transition-opacity duration-300">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B82E] text-black font-oswald text-[11px] uppercase font-bold tracking-widest shadow">
                        ★ Featured Highlight · {item.category}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white">
                        <Search size={15} />
                      </div>
                    </div>
                    <div className="max-w-2xl">
                      <h4 className="font-oswald font-bold text-xl md:text-3xl uppercase tracking-wider text-[#F5B82E] leading-tight">
                        {item.title}
                      </h4>
                      <p className="font-roboto text-xs md:text-sm text-gray-200 mt-1.5">
                        {item.subtitle} · {item.location}
                      </p>
                    </div>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/95 via-[#121417]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#F5B82E] text-black font-oswald text-[10px] uppercase font-bold tracking-widest">
                      {item.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white">
                      <Search size={14} />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-oswald font-bold text-lg uppercase tracking-wider text-[#F5B82E] leading-tight">
                      {item.title}
                    </h4>
                    <p className="font-roboto text-xs text-gray-200 mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Modal with Descriptive Caption & Prev/Next */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="relative max-w-5xl w-full bg-[#16191F] rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 p-2 bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black rounded-full transition-colors cursor-pointer"
              >
                <X size={22} />
              </button>

              {/* Image Viewport */}
              <div className="relative w-full h-[55vh] sm:h-[65vh] bg-black">
                <Image
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label="Previous project photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black border border-white/20 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label="Next project photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black border border-white/20 transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Descriptive Caption Footer */}
              <div className="p-5 sm:p-6 border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F5B82E] text-black font-oswald text-[10px] uppercase font-bold tracking-widest">
                      {activeLightboxItem.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-roboto text-gray-400">
                      <MapPin size={12} className="text-[#F5B82E]" />
                      {activeLightboxItem.location}
                    </span>
                  </div>
                  <h3 className="font-oswald text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="font-roboto text-xs sm:text-sm text-gray-300 mt-1">
                    {activeLightboxItem.description}
                  </p>
                </div>

                <div className="font-oswald text-xs text-gray-400 uppercase tracking-widest flex-shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
