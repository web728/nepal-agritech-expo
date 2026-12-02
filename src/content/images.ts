/**
 * Central registry of local imagery. All files live in src/assets and are optimised
 * at request time by next/image (AVIF/WebP, responsive sizes, blur placeholders).
 *
 * Provenance (see ASSETS.md):
 *  - expo-*    genuine photographs from previous editions, printed on pages 7–8 of the 2027 brochure
 *  - sector-*  sector photography printed on pages 3–6 of the 2027 brochure
 *  - logos     cropped from the official 2027 brochure artwork (main logo background removed)
 */
import expoMachineryDemonstration from "@/assets/photos/expo-machinery-demonstration.jpg";
import expoFarmVehicles from "@/assets/photos/expo-farm-vehicles.jpg";
import expoStandDiscussion from "@/assets/photos/expo-stand-discussion.jpg";
import expoExhibitionAisle from "@/assets/photos/expo-exhibition-aisle.jpg";
import expoExhibitorMeeting from "@/assets/photos/expo-exhibitor-meeting.jpg";
import expoDelegationTools from "@/assets/photos/expo-delegation-tools.jpg";
import expoVisitorConversation from "@/assets/photos/expo-visitor-conversation.jpg";
import expoInauguration from "@/assets/photos/expo-inauguration.jpg";
import expoRefrigerationStand from "@/assets/photos/expo-refrigeration-stand.jpg";
import expoEquipmentStand from "@/assets/photos/expo-equipment-stand.jpg";
import expoProductDemonstration from "@/assets/photos/expo-product-demonstration.jpg";
import expoPowerToolsDemo from "@/assets/photos/expo-power-tools-demo.jpg";
import expoBusinessDiscussion from "@/assets/photos/expo-business-discussion.jpg";
import expoPoultryStand from "@/assets/photos/expo-poultry-stand.jpg";
import expoStudentVisitors from "@/assets/photos/expo-student-visitors.jpg";
import expoOutdoorDisplay from "@/assets/photos/expo-outdoor-display.jpg";

import sectorAgritechLab from "@/assets/photos/sector-agritech-lab.jpg";
import sectorPoultryHouse from "@/assets/photos/sector-poultry-house.jpg";
import sectorPoultryFeeding from "@/assets/photos/sector-poultry-feeding.jpg";
import sectorExpoDairyProcessing from "@/assets/photos/sector-expo-dairy-processing.jpg";
import sectorDairyProducts from "@/assets/photos/sector-dairy-products.jpg";
import sectorDairyBarn from "@/assets/photos/sector-dairy-barn.jpg";
import sectorPoultryLayers from "@/assets/photos/sector-poultry-layers.jpg";
import sectorMilkingEquipment from "@/assets/photos/sector-milking-equipment.jpg";
import sectorRiceGrains from "@/assets/photos/sector-rice-grains.jpg";
import sectorRiceHarvest from "@/assets/photos/sector-rice-harvest.jpg";

import logoMain from "@/assets/logos/nepal-agritech-9th.png";
import logoPoultryLivestock from "@/assets/logos/poultry-livestock.png";
import logoDairytech from "@/assets/logos/dairytech.png";
import logoFarmMachinery from "@/assets/logos/farm-machinery.png";
import logoRiceGraintech from "@/assets/logos/rice-graintech.png";
import logoVet from "@/assets/logos/vet.png";
import logoGovernment from "@/assets/logos/government-of-nepal.png";
import logoNaccfl from "@/assets/logos/naccfl.png";
import logoPoultryFederation from "@/assets/logos/nepal-poultry-federation.png";
import logoFeedIndustry from "@/assets/logos/nepal-feed-industry-association.png";
import logoNfgf from "@/assets/logos/nfgf.png";
import logoNarmin from "@/assets/logos/narmin.png";
import logoMushroom from "@/assets/logos/mushroom-producers-association.png";
import logoFuturex from "@/assets/logos/futurex.png";
import logoMediaSpace from "@/assets/logos/media-space.png";

export const photos = {
  expoMachineryDemonstration,
  expoFarmVehicles,
  expoStandDiscussion,
  expoExhibitionAisle,
  expoExhibitorMeeting,
  expoDelegationTools,
  expoVisitorConversation,
  expoInauguration,
  expoRefrigerationStand,
  expoEquipmentStand,
  expoProductDemonstration,
  expoPowerToolsDemo,
  expoBusinessDiscussion,
  expoPoultryStand,
  expoStudentVisitors,
  expoOutdoorDisplay,
  sectorAgritechLab,
  sectorPoultryHouse,
  sectorPoultryFeeding,
  sectorExpoDairyProcessing,
  sectorDairyProducts,
  sectorDairyBarn,
  sectorPoultryLayers,
  sectorMilkingEquipment,
  sectorRiceGrains,
  sectorRiceHarvest,
} as const;

export const logos = {
  main: logoMain,
  poultryLivestock: logoPoultryLivestock,
  dairytech: logoDairytech,
  farmMachinery: logoFarmMachinery,
  riceGraintech: logoRiceGraintech,
  vet: logoVet,
  government: logoGovernment,
  naccfl: logoNaccfl,
  poultryFederation: logoPoultryFederation,
  feedIndustry: logoFeedIndustry,
  nfgf: logoNfgf,
  narmin: logoNarmin,
  mushroom: logoMushroom,
  futurex: logoFuturex,
  mediaSpace: logoMediaSpace,
} as const;
