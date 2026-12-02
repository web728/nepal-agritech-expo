/**
 * The core exhibition and its five concurrent events.
 * Agritech, Poultry & Livestock, Dairytech and Rice & Graintech are transcribed from brochure pages 2–6.
 * Farm Machinery and Vet are named on the brochure cover but have no dedicated brochure page:
 * their copy is a conservative summary of brochure pages 2–4 and is flagged `proposedCopy`
 * for organiser review (see HANDOVER.md).
 */
import type { StaticImageData } from "next/image";
import { logos, photos } from "./images";

export type Sector = {
  slug: string;
  name: string;
  /** Short label for navigation and indexes */
  shortName: string;
  role: "Core exhibition" | "Concurrent event";
  logo: StaticImageData;
  /** Accent derived from the show's official logo colours */
  accent: string;
  /** One line for indexes */
  summary: string;
  /** Large statement on the sector page */
  statement: string;
  intro: string[];
  marketTitle?: string;
  market?: string[];
  focusTitle?: string;
  focus?: string[];
  exhibitors: string[];
  visitors: string[];
  whyParticipate?: string[];
  closing?: { title: string; text: string };
  hero: { src: StaticImageData; alt: string; position?: string };
  gallery: { src: StaticImageData; alt: string; caption?: string }[];
  proposedCopy?: boolean;
};

export const sectors: Sector[] = [
  {
    slug: "agritech",
    name: "Nepal Agritech International Expo",
    shortName: "Agritech",
    role: "Core exhibition",
    logo: logos.main,
    accent: "#158847",
    summary: "Seeds, crop protection, fertilizers, irrigation, protected cultivation, precision farming and post-harvest solutions.",
    statement: "Advancing agriculture through innovation, modern technologies and global business collaboration.",
    intro: [
      "Nepal Agritech International Expo 2027 is a dedicated international B2B platform focused on advancing agriculture through innovation, modern technologies and global business collaboration. The exhibition brings together manufacturers, suppliers, technology providers and industry professionals across the agricultural value chain.",
      "With Nepal’s growing demand for quality agricultural inputs, farm mechanization and sustainable farming solutions, the expo provides an ideal platform for domestic and international companies to showcase their products, connect with potential buyers and establish strategic business partnerships.",
    ],
    marketTitle: "Nepal agriculture market overview",
    market: [
      "Agriculture remains a key contributor to Nepal’s economy, employment and food security.",
      "Increasing demand for modern agricultural machinery and equipment.",
      "Growing emphasis on improved crop productivity and sustainable farming practices.",
      "Expanding opportunities for irrigation and water management solutions.",
      "Market potential for post-harvest, storage and food processing technologies.",
      "Growing focus on technology transfer and agricultural infrastructure development.",
    ],
    focusTitle: "Key focus sectors",
    focus: [
      "Agricultural Seeds & Biotechnology",
      "Agrochemicals & Crop Protection",
      "Fertilizers, Biofertilizers & Soil Nutrition",
      "Agricultural Machinery & Farm Equipment",
      "Irrigation & Water Management Systems",
      "Greenhouse & Protected Cultivation Technologies",
      "Precision Agriculture & Smart Farming",
      "Organic & Sustainable Farming Solutions",
      "Horticulture & Plantation Technologies",
      "Post-Harvest & Storage Solutions",
    ],
    exhibitors: [
      "Seed Manufacturers & Biotechnology Companies",
      "Agrochemical & Crop Protection Companies",
      "Fertilizer & Plant Nutrition Manufacturers",
      "Agricultural Machinery & Equipment Manufacturers",
      "Tractor, Power Tiller & Farm Implement Manufacturers",
      "Irrigation & Water Management Solution Providers",
      "Greenhouse & Horticulture Technology Companies",
      "Agricultural Drone & Smart Farming Technology Providers",
      "Organic Farming & Biological Input Companies",
      "Soil Testing & Agricultural Laboratory Equipment Providers",
      "Post-Harvest & Storage Technology Providers",
      "Agricultural Research Institutions & Industry Associations",
    ],
    visitors: [
      "Farmers & Farm Owners",
      "Agricultural Input Importers & Distributors",
      "Agricultural Machinery Dealers",
      "Agricultural Cooperatives & Farmer Groups",
      "Seed, Fertilizer & Agrochemical Dealers",
      "Horticulture & Commercial Crop Growers",
      "Agronomists & Agricultural Consultants",
      "Government Officials & Policymakers",
      "Agricultural Retailers & Wholesalers",
      "Agricultural Researchers & Educational Institutions",
      "Agribusiness Entrepreneurs & Investors",
      "NGOs & Development Organizations",
    ],
    whyParticipate: [
      "Access Nepal’s growing agricultural market.",
      "Connect with importers, distributors and potential buyers.",
      "Showcase the latest agricultural products and technologies.",
      "Establish strong distribution networks and business partnerships.",
      "Generate quality business leads and enhance brand visibility.",
      "Explore opportunities for market expansion and cross-border trade.",
    ],
    hero: { src: photos.sectorAgritechLab, alt: "Researcher in gloves examining young plants beside rows of sample bottles", position: "50% 40%" },
    gallery: [
      { src: photos.expoEquipmentStand, alt: "Visitors examining agricultural equipment on an exhibition stand", caption: "Equipment on show — previous edition" },
      { src: photos.expoDelegationTools, alt: "A delegation inspecting power tools and equipment at a stand", caption: "Delegation walk-through — previous edition" },
    ],
  },
  {
    slug: "poultry-livestock",
    name: "Nepal Poultry & Livestock International Expo",
    shortName: "Poultry & Livestock",
    role: "Concurrent event",
    logo: logos.poultryLivestock,
    accent: "#d9591a",
    summary: "Farming equipment, hatchery and breeding, feed and nutrition, animal health, automation and processing.",
    statement: "Be a part of Nepal’s poultry and livestock growth story.",
    intro: [
      "Nepal Poultry & Livestock International Expo 2027 is a dedicated international B2B platform bringing together manufacturers, suppliers, technology providers, entrepreneurs and industry professionals across the poultry and livestock value chain.",
      "The exhibition showcases advanced farming equipment, hatchery technologies, feed and nutrition, animal health, breeding, farm automation and processing solutions. It provides domestic and international companies with a focused platform to explore Nepal’s market, develop distribution networks and build lasting business relationships.",
    ],
    marketTitle: "Nepal poultry & livestock market overview",
    market: [
      "Established ecosystem of commercial poultry farms, livestock farms, hatcheries and feed manufacturers.",
      "Growing demand for efficient farming equipment, automation and modern housing systems.",
      "Opportunities in animal feed, nutritional supplements and feed manufacturing technologies.",
      "Increasing focus on animal health, veterinary services, breeding and biosecurity.",
      "Growing opportunities in meat and egg processing, packaging and cold chain technologies.",
      "Scope for farm modernization, productivity enhancement and international business collaboration.",
    ],
    exhibitors: [
      "Poultry & Livestock Farming Equipment",
      "Hatchery & Breeding Technologies",
      "Housing, Cages, Feeders & Drinkers",
      "Feed, Feed Additives & Nutritional Supplements",
      "Feed Manufacturing Machinery & Storage Systems",
      "Veterinary Pharmaceuticals, Vaccines & Diagnostics",
      "Animal Health & Biosecurity Solutions",
      "Livestock Handling & Farm Management Equipment",
      "Milking Machines & Dairy Farm Equipment",
      "Ventilation & Climate Control Systems",
      "Meat & Egg Processing Technologies",
      "Farm Automation & Digital Technologies",
      "Packaging, Refrigeration & Cold Chain Solutions",
      "Waste Management & Allied Services",
    ],
    visitors: [
      "Poultry & Livestock Farm Owners",
      "Dairy Farmers & Animal Husbandry Professionals",
      "Hatchery Owners & Operators",
      "Farm Managers & Integrators",
      "Feed Manufacturers & Feed Millers",
      "Veterinarians & Animal Health Specialists",
      "Importers, Dealers & Distributors",
      "Meat & Egg Processors",
      "Procurement Professionals & Commercial Buyers",
      "Industry Associations & Cooperatives",
      "Government Officials & Policymakers",
      "Researchers & Technical Consultants",
      "Investors & Agribusiness Entrepreneurs",
      "Banks, Financial Institutions & Insurance Providers",
    ],
    whyParticipate: [
      "Access Nepal’s poultry and livestock market.",
      "Connect directly with farmers, buyers and industry professionals.",
      "Showcase innovative products, equipment and technologies.",
      "Identify potential distributors, dealers and strategic partners.",
      "Generate business leads and strengthen brand visibility.",
      "Explore new opportunities for business expansion.",
    ],
    closing: {
      title: "Be a part of Nepal’s poultry & livestock growth story",
      text: "Position your brand at the forefront of Nepal’s evolving poultry and livestock industry and explore new opportunities for business growth.",
    },
    hero: { src: photos.sectorPoultryLayers, alt: "Laying hens feeding along an automated feeder line with eggs on the collection belt", position: "45% 50%" },
    gallery: [
      { src: photos.sectorPoultryHouse, alt: "Interior of a modern poultry house with automated feeding lines" },
      { src: photos.expoPoultryStand, alt: "Visitors in discussion at a poultry genetics stand", caption: "Poultry exhibitor stand — previous edition" },
    ],
  },
  {
    slug: "dairytech",
    name: "Nepal Dairytech",
    shortName: "Dairytech",
    role: "Concurrent event",
    logo: logos.dairytech,
    accent: "#1f4e9a",
    summary: "Milk processing, chilling, pasteurization, dairy products, packaging, cold chain and plant automation.",
    statement: "Showcasing dairy technologies that improve processing efficiency and product quality.",
    intro: [
      "Nepal Dairytech is a dedicated exhibition segment focused on milk processing, dairy products, advanced processing equipment and allied technologies. The exhibition brings together dairy product manufacturers, processors, technology providers, suppliers and industry professionals from across the dairy processing value chain.",
      "The platform offers opportunities to showcase innovative dairy technologies, improve processing efficiency, enhance product quality and explore business opportunities in Nepal’s dairy industry.",
    ],
    exhibitors: [
      "Milk Processing Machinery & Equipment",
      "Milk Collection, Chilling & Storage Systems",
      "Pasteurization, Homogenization & UHT Processing Equipment",
      "Butter, Cheese & Ghee Manufacturing Machinery",
      "Ice Cream & Frozen Dairy Product Technologies",
      "Milk Powder & Condensed Milk Processing Equipment",
      "Yogurt & Fermented Dairy Product Technologies",
      "Dairy Ingredients, Cultures & Enzymes",
      "Dairy Product Manufacturers, Exporters & Suppliers",
      "Food Laboratory & Quality Testing Equipment",
      "Dairy Packaging, Filling & Sealing Machinery",
      "Refrigeration & Cold Chain Technologies",
      "Dairy Plant Cleaning & Sanitation Systems",
      "Water Treatment & Effluent Management Systems",
      "Dairy Processing Plant Automation",
      "Value-Added Dairy Product Technologies",
    ],
    visitors: [
      "Dairy Product Manufacturers & Processors",
      "Milk Processing Plant Owners",
      "Dairy Cooperatives & Milk Collection Centers",
      "Dairy Product Importers & Exporters",
      "Dairy Distributors, Dealers & Stockists",
      "Retailers, Wholesalers & Supermarket Buyers",
      "Ice Cream, Cheese & Butter Manufacturers",
      "Food & Beverage Industry Professionals",
      "Dairy Technologists & Processing Consultants",
      "Food Safety & Quality Control Professionals",
      "Educational & Research Institutions",
      "Government Departments & Industry Associations",
      "Investors & Entrepreneurs",
    ],
    hero: { src: photos.sectorDairyProducts, alt: "Milk, butter, cheese, yogurt and other dairy products arranged on a wooden table", position: "50% 50%" },
    gallery: [
      { src: photos.sectorExpoDairyProcessing, alt: "Officials and visitors viewing a stainless-steel dairy processing control panel at an exhibition", caption: "Processing equipment on an exhibition stand" },
      { src: photos.sectorMilkingEquipment, alt: "Close-up of milking machine clusters in a milking parlour" },
    ],
  },
  {
    slug: "farm-machinery",
    name: "Nepal Farm Machinery Show",
    shortName: "Farm Machinery",
    role: "Concurrent event",
    logo: logos.farmMachinery,
    accent: "#c8262c",
    summary: "Tractors, power tillers, farm implements and the machinery behind Nepal’s farm mechanization.",
    statement: "Putting mechanization within reach of Nepal’s farms and agribusinesses.",
    proposedCopy: true,
    intro: [
      "Nepal Farm Machinery Show International Expo brings agricultural machinery and farm equipment into focus at the 9th Nepal Agritech International Expo. It gives manufacturers, importers and dealers a platform to present tractors, power tillers, farm implements and mechanization solutions to Nepal’s farmers, dealers and agribusinesses.",
      "With a growing focus on agricultural modernization and farm mechanization in Nepal, and increasing demand for modern machinery and equipment, the show is a practical meeting point for machinery suppliers and the buyers they want to reach.",
    ],
    marketTitle: "Why mechanization, why now",
    market: [
      "Growing focus on agricultural modernization and farm mechanization.",
      "Increasing demand for modern agricultural machinery and equipment.",
      "Market potential for international agricultural machinery and input suppliers.",
      "Expanding opportunities for irrigation and water management solutions.",
    ],
    exhibitors: [
      "Agricultural Machinery & Equipment Manufacturers",
      "Tractor, Power Tiller & Farm Implement Manufacturers",
      "Irrigation & Water Management Solution Providers",
      "Agricultural Drone & Smart Farming Technology Providers",
      "Post-Harvest & Storage Technology Providers",
    ],
    visitors: [
      "Farmers & Farm Owners",
      "Agricultural Machinery Dealers",
      "Agricultural Cooperatives & Farmer Groups",
      "Horticulture & Commercial Crop Growers",
      "Agricultural Input Importers & Distributors",
      "Agribusiness Entrepreneurs & Investors",
      "Government Officials & Policymakers",
    ],
    whyParticipate: [
      "Access Nepal’s growing agricultural market.",
      "Connect with importers, distributors and potential buyers.",
      "Showcase the latest agricultural products and technologies.",
      "Establish strong distribution networks and business partnerships.",
    ],
    hero: { src: photos.expoMachineryDemonstration, alt: "Visitors and media examining a power tiller and farm machinery on an exhibition stand", position: "55% 50%" },
    gallery: [
      { src: photos.expoFarmVehicles, alt: "Visitors inspecting a power tiller in front of a commercial farm truck", caption: "Machinery hall — previous edition" },
      { src: photos.expoOutdoorDisplay, alt: "Crowd gathered around farm machinery displayed outdoors", caption: "Outdoor machinery display — previous edition" },
    ],
  },
  {
    slug: "rice-graintech",
    name: "Nepal Rice & Graintech International Expo",
    shortName: "Rice & Graintech",
    role: "Concurrent event",
    logo: logos.riceGraintech,
    accent: "#b07a10",
    summary: "Rice, flour and grain milling, sorting, drying and storage, food processing and packaging.",
    statement: "Transforming Nepal’s rice, grain and food processing industry.",
    intro: [
      "Nepal Rice & Graintech International Expo 2027 is a dedicated international B2B platform focused on rice, grain, milling, food processing, storage, packaging and allied technologies. The exhibition brings together manufacturers, suppliers, technology providers, processors and industry professionals from across the grain and food processing value chain.",
      "Rice, maize and wheat are among Nepal’s principal food grain crops. With the need for efficient grain processing, improved storage infrastructure and reduced post-harvest losses, the sector offers business opportunities for domestic and international technology providers.",
    ],
    marketTitle: "Nepal rice & grain market overview",
    market: [
      "Opportunities for modern rice, flour and grain milling technologies.",
      "Increasing focus on processing efficiency and product quality.",
      "Demand for grain cleaning, grading, sorting and storage solutions.",
      "Opportunities in food processing and value-added agricultural products.",
      "Growing emphasis on reducing post-harvest losses.",
      "Scope for technological modernization and international business collaboration.",
    ],
    exhibitors: [
      "Rice, Flour & Grain Milling Machinery",
      "Grain Cleaning, Grading & Color Sorting Machinery",
      "Pulses, Spices & Oilseed Processing Machinery",
      "Food Processing Machinery & Equipment",
      "Grain Drying, Storage Systems & Silos",
      "Elevators, Conveyors & Material Handling Systems",
      "Rice, Wheat, Cereals & Pulse Product Manufacturers",
      "Food Ingredients, Additives & Processed Food Products",
      "Oilseed Crushing & Edible Oil Extraction Machinery",
      "Packaging, Filling, Sealing & Lamination Machinery",
      "Post-Harvest & Warehousing Technologies",
      "Food Laboratory & Quality Testing Equipment",
      "Food Safety & Quality Certification Services",
      "Processing Plant Automation & Allied Technologies",
    ],
    visitors: [
      "Rice Millers & Grain Processors",
      "Flour Millers & Oil Millers",
      "Food Processing Companies",
      "Agricultural & Food Product Importers and Exporters",
      "Machinery Importers, Dealers & Distributors",
      "Food Product Traders & Wholesalers",
      "Warehouse & Grain Storage Facility Owners",
      "Supermarket & Retail Purchasing Professionals",
      "Food & Snack Product Manufacturers",
      "Farmers & Agricultural Entrepreneurs",
      "Food Technologists & Quality Control Professionals",
      "Government Officials & Industry Associations",
      "Agribusiness Consultants & Investors",
      "Banks & Financial Institutions",
    ],
    whyParticipate: [
      "Access Nepal’s rice, grain and food processing market.",
      "Connect directly with millers, processors, importers and buyers.",
      "Showcase advanced milling and processing technologies.",
      "Establish distribution networks and strategic business partnerships.",
      "Generate quality business leads and enhance brand visibility.",
      "Explore new opportunities for market expansion.",
    ],
    closing: {
      title: "Transforming Nepal’s rice, grain & food processing industry",
      text: "Showcase innovative technologies, connect with industry leaders and unlock new business opportunities across Nepal’s grain and food processing value chain.",
    },
    hero: { src: photos.sectorRiceHarvest, alt: "Ripe rice panicles beside a bowl of polished white rice", position: "60% 50%" },
    gallery: [{ src: photos.sectorRiceGrains, alt: "Close-up of polished long-grain rice on hessian" }],
  },
  {
    slug: "vet",
    name: "Nepal Vet International Expo",
    shortName: "Vet",
    role: "Concurrent event",
    logo: logos.vet,
    accent: "#127a5e",
    summary: "Veterinary pharmaceuticals, vaccines, diagnostics, biosecurity and animal health solutions.",
    statement: "Animal health at the centre of Nepal’s livestock and poultry value chain.",
    proposedCopy: true,
    intro: [
      "Nepal Vet International Expo brings animal health into focus at the 9th Nepal Agritech International Expo, connecting companies offering veterinary pharmaceuticals, vaccines, diagnostics and biosecurity solutions with the professionals who care for Nepal’s poultry and livestock.",
      "With an increasing focus on animal health, veterinary services, breeding and biosecurity across Nepal’s poultry and livestock sector, the show offers animal health companies a direct route to veterinarians, farm owners and distributors.",
    ],
    marketTitle: "Market drivers",
    market: [
      "Increasing focus on animal health, veterinary services, breeding and biosecurity.",
      "Established ecosystem of commercial poultry farms, livestock farms, hatcheries and feed manufacturers.",
      "Opportunities in animal feed, nutritional supplements and feed manufacturing technologies.",
    ],
    exhibitors: [
      "Veterinary Pharmaceuticals, Vaccines & Diagnostics",
      "Animal Health & Biosecurity Solutions",
      "Feed, Feed Additives & Nutritional Supplements",
      "Hatchery & Breeding Technologies",
      "Livestock Handling & Farm Management Equipment",
    ],
    visitors: [
      "Veterinarians & Animal Health Specialists",
      "Poultry & Livestock Farm Owners",
      "Dairy Farmers & Animal Husbandry Professionals",
      "Hatchery Owners & Operators",
      "Importers, Dealers & Distributors",
      "Researchers & Technical Consultants",
      "Government Officials & Policymakers",
    ],
    whyParticipate: [
      "Connect directly with farmers, buyers and industry professionals.",
      "Identify potential distributors, dealers and strategic partners.",
      "Showcase innovative products, equipment and technologies.",
      "Generate business leads and strengthen brand visibility.",
    ],
    hero: { src: photos.sectorDairyBarn, alt: "Dairy cattle in a modern free-stall barn", position: "50% 55%" },
    gallery: [{ src: photos.sectorPoultryFeeding, alt: "Brown laying hens feeding at a poultry farm" }],
  },
];

export const coreSector = sectors[0];
export const concurrentSectors = sectors.slice(1);

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
