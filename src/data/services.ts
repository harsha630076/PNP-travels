import srisailam from "@/assets/srisailam.jpg";
import yadagirigutta from "@/assets/yadagirigutta.webp";
import tirupathi from "@/assets/tirupathi.jpg";
import hyderabadLocal from "@/assets/hyderabad-local.avif";

export interface PackageDetails {
  slug: string;
  name: string;
  desc: string;
  img: string;
  gallery?: string[];
  oneDayItinerary?: string[];
  twoDayItinerary?: string[];
  inclusions?: string[];
  exclusions?: string[];
  vehicles?: { name: string; price: string }[];
}

export const servicesData: PackageDetails[] = [
  {
    slug: "hyderabad-to-srisailam",
    name: "Hyderabad to Srisailam",
    desc: "Hyderabad to Srisailam taxi services by PNP Travels – safe, reliable rides always.",
    img: srisailam,
    gallery: [srisailam, yadagirigutta, tirupathi, hyderabadLocal],
    oneDayItinerary: [
      "Mallikarjuna Swamy Temple",
      "Bramarambika Devi Temple",
      "Sakshi Ganapathi Temple",
      "Hatakeshwaram Temple",
      "Paladhara Panchadhara",
      "Dam View Point",
      "Pathala Ganga",
      "Octopus View Point",
    ],
    twoDayItinerary: [
      "Mallikarjuna Swamy Temple",
      "Bramarambika Devi Temple",
      "Sakshi Ganapathi Temple",
      "Hatakeshwaram Temple",
      "Paladhara Panchadhara",
      "Jungle Safari Amrabad",
      "Pathala Ganga",
      "Ropeway & Boating",
      "Akka Mahadevi Caves",
      "Shivaji Spoorthi Kendram",
      "Chechu Laxmi Trible Musium",
      "Mallamma Kanniru Temple",
    ],
    inclusions: [
      "Hyderabad to Srisailam Round Trip",
      "Tolls & Parkings",
      "AP State Permit",
      "Driver Accomodation & Beta",
    ],
    exclusions: [
      "Entry Fee For Tourist Attractions",
      "Lodging & Accomodation",
      "Break Fast & Lunch any Meal",
      "Guide Payments",
    ],
  },
  {
    slug: "hyderabad-to-yadagirigutta",
    name: "Hyderabad to Yadagiri Gutta",
    desc: "Hyderabad to Yadadri taxi services by PNP Travels – safe, reliable rides always.",
    img: yadagirigutta,
    gallery: [yadagirigutta, srisailam, hyderabadLocal, tirupathi],
    oneDayItinerary: [
      "Sri Lakshmi Narasimha Swamy Temple",
      "Surendrapuri Mythological Awareness Center",
      "Bhongir Fort (Optional)",
    ],
    inclusions: [
      "Round Trip Transport",
      "Tolls & Parkings",
      "Driver Beta",
    ],
    exclusions: [
      "Entry Fee For Tourist Attractions",
      "Food and Beverages",
    ],
  },
  {
    slug: "hyderabad-to-tirupathi",
    name: "Hyderabad to Tirupathi",
    desc: "Hyderabad to Tirupathi Cab services by PNP Travels – safe, reliable rides always.",
    img: tirupathi,
    gallery: [tirupathi, yadagirigutta, srisailam, hyderabadLocal],
    twoDayItinerary: [
      "Sri Venkateswara Swamy Vaari Temple",
      "Sri Padmavathi Ammavari Temple, Tiruchanur",
      "Kapila Theertham",
      "Sri Govindaraja Swamy Temple",
      "Chandragiri Fort"
    ],
    inclusions: [
      "Round Trip Transport",
      "Tolls & Parkings",
      "AP State Permit",
      "Driver Accomodation & Beta",
    ],
    exclusions: [
      "Special Darshan Tickets",
      "Entry Fee For Tourist Attractions",
      "Lodging & Accomodation",
      "Food and Beverages",
    ],
  },
  {
    slug: "hyderabad-local",
    name: "Hyderabad Local Sightseeing",
    desc: "Hyderabad Local taxi services by PNP Travels – safe, reliable rides always.",
    img: hyderabadLocal,
    gallery: [hyderabadLocal, srisailam, tirupathi, yadagirigutta],
    oneDayItinerary: [
      "Charminar & Mecca Masjid",
      "Chowmahalla Palace",
      "Salar Jung Museum",
      "Golconda Fort",
      "Qutb Shahi Tombs",
      "Hussain Sagar Lake & Lumbini Park (Evening)"
    ],
    inclusions: [
      "Full Day City Tour",
      "Driver Beta"
    ],
    exclusions: [
      "Entry Fee For Tourist Attractions",
      "Food and Beverages",
      "Parking charges (if not mentioned)"
    ],
  },
];
