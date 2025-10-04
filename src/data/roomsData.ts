
let img = 'https://alexandro.in/image/pune/yourspace-vimannagar/4.jpg';
let img2 = 'https://zolostays.com/blog/wp-content/uploads/2023/11/Zolo_Mustard_PG_in_Marathahalli.webp';
let img3 = 'https://gsh-cdn.sgp1.cdn.digitaloceanspaces.com/assets/img/no-broker-indore/PRT836/room-on-rent-in-indore/pg-in-new-gayatri-nagar_1713338684.jpg';
let img4 = 'https://img.theweek.in/content/dam/week/news/biz-tech/images/2018/7/27/pg-accomodation.jpg';
export interface DetailedRoom {
  id: number;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  roomType: string;
  gender: string;
  available: boolean;
  description: string;
  hostName: string;
  hostPhone: string;
  hostEmail: string;
  features: string[];
  nearbyPlaces: string[];
  rules: string[];
  coordinates?: { lat: number; lng: number };
  propertyType: string;
  area: string;
  furnishing: string;
  deposit: number;
  reviews: {
    id: number;
    userName: string;
    rating: number;
    comment: string;
    date: string;
  }[];
}

export const roomsData: Record<number, DetailedRoom> = {
  1: {
    id: 1,
    name: "Premium Single Room - Koramangala",
    location: "Koramangala",
    price: 18000,
    rating: 4.9,
    reviewCount: 24,
    images: [img, img, img, img, img],
    amenities: ["WiFi", "AC", "Parking", "Food", "Laundry", "Security", "Gym", "Housekeeping"],
    roomType: "Single",
    gender: "Male",
    available: true,
    description: "Spacious and well-furnished single room perfect for working professionals. Located in the heart of Koramangala with easy access to tech parks and metro stations. The room comes with all modern amenities and is ideal for students and young professionals.",
    hostName: "Rajesh Kumar",
    hostPhone: "+91 98765 43210",
    hostEmail: "rajesh.kumar@email.com",
    features: [
      "24/7 Security",
      "Power Backup", 
      "Water Supply",
      "Housekeeping",
      "Common Kitchen",
      "Laundry Service",
      "Recreation Room",
      "Study Area"
    ],
    nearbyPlaces: [
      "Forum Mall - 0.5 km",
      "Koramangala Metro - 0.8 km", 
      "BTM Layout - 2 km",
      "Electronic City - 8 km",
      "Silk Board - 3 km"
    ],
    rules: [
      "No smoking inside premises",
      "No loud music after 10 PM",
      "Visitors allowed till 9 PM",
      "Monthly rent due by 5th",
      "One month security deposit required"
    ],
    coordinates: { lat: 12.9279, lng: 77.6271 },
    propertyType: "Independent House",
    area: "120 sq ft",
    furnishing: "Fully Furnished",
    deposit: 18000,
    reviews: [
      {
        id: 1,
        userName: "Amit Sharma",
        rating: 5,
        comment: "Excellent accommodation with all amenities. Very clean and well-maintained.",
        date: "2024-01-15"
      },
      {
        id: 2,
        userName: "Priya Singh",
        rating: 4,
        comment: "Good location and facilities. Owner is very cooperative.",
        date: "2024-01-10"
      }
    ]
  },
  2: {
    id: 2,
    name: "Cozy Double Room - Whitefield",
    location: "Whitefield",
    price: 15000,
    rating: 4.8,
    reviewCount: 31,
    images: [img2, img2, img2, img2],
    amenities: ["WiFi", "AC", "Parking", "Food", "Laundry"],
    roomType: "Double",
    gender: "Female",
    available: true,
    description: "Comfortable double sharing room in Whitefield, perfect for working women. Close to IT parks and shopping centers.",
    hostName: "Sunita Devi",
    hostPhone: "+91 98765 43211",
    hostEmail: "sunita.devi@email.com",
    features: [
      "24/7 Security",
      "Power Backup",
      "Water Supply",
      "Housekeeping",
      "Common Kitchen",
      "Laundry Service"
    ],
    nearbyPlaces: [
      "Phoenix Marketcity - 1 km",
      "Whitefield Railway Station - 2 km",
      "ITPL - 3 km",
      "Brigade Tech Gardens - 4 km"
    ],
    rules: [
      "No smoking inside premises",
      "No loud music after 10 PM",
      "Visitors allowed till 8 PM",
      "Monthly rent due by 5th"
    ],
    coordinates: { lat: 12.9698, lng: 77.7500 },
    propertyType: "Apartment",
    area: "100 sq ft per person",
    furnishing: "Semi Furnished",
    deposit: 15000,
    reviews: [
      {
        id: 1,
        userName: "Kavya Reddy",
        rating: 5,
        comment: "Great place for working women. Safe and clean environment.",
        date: "2024-01-12"
      }
    ]
  },
  3: {
    id: 3,
    name: "Modern Triple Room - HSR Layout",
    location: "HSR Layout",
    price: 12000,
    rating: 4.6,
    reviewCount: 18,
    images: [img3, img3, img3, img3],
    amenities: ["WiFi", "Parking", "Food", "Laundry", "Security"],
    roomType: "Triple",
    gender: "Male",
    available: true,
    description: "Affordable triple sharing room in HSR Layout. Great for students and budget-conscious professionals.",
    hostName: "Mohan Lal",
    hostPhone: "+91 98765 43212",
    hostEmail: "mohan.lal@email.com",
    features: [
      "24/7 Security",
      "Power Backup",
      "Water Supply",
      "Common Kitchen",
      "Study Area"
    ],
    nearbyPlaces: [
      "HSR Layout BDA Complex - 0.5 km",
      "Bommanahalli Metro - 2 km",
      "BTM Layout - 3 km",
      "Electronic City - 6 km"
    ],
    rules: [
      "No smoking inside premises",
      "Quiet hours after 10 PM",
      "Visitors allowed till 9 PM",
      "Monthly rent due by 5th"
    ],
    coordinates: { lat: 12.9088, lng: 77.6414 },
    propertyType: "Independent House",
    area: "80 sq ft per person",
    furnishing: "Basic Furnished",
    deposit: 12000,
    reviews: [
      {
        id: 1,
        userName: "Rohit Kumar",
        rating: 4,
        comment: "Good value for money. Basic amenities available.",
        date: "2024-01-08"
      }
    ]
  },
  4: {
    id: 4,
    name: "Luxury Single Room - Indiranagar",
    location: "Indiranagar",
    price: 22000,
    rating: 4.9,
    reviewCount: 45,
    images: [img4, img4, img4, img4, img4, img4],
    amenities: ["WiFi", "AC", "Parking", "Food", "Gym", "Pool", "Laundry", "Housekeeping"],
    roomType: "Single",
    gender: "Unisex",
    available: true,
    description: "Luxury single room in prime Indiranagar location. Premium amenities including gym and swimming pool.",
    hostName: "Arjun Mehta",
    hostPhone: "+91 98765 43213",
    hostEmail: "arjun.mehta@email.com",
    features: [
      "24/7 Security with CCTV",
      "Power Backup",
      "Water Supply",
      "Daily Housekeeping",
      "Common Kitchen",
      "Laundry Service",
      "Gym Access",
      "Swimming Pool",
      "Recreation Room",
      "Study Area",
      "Rooftop Garden"
    ],
    nearbyPlaces: [
      "UB City Mall - 2 km",
      "MG Road Metro - 1 km",
      "Commercial Street - 1.5 km",
      "Cubbon Park - 3 km",
      "Brigade Road - 2.5 km"
    ],
    rules: [
      "No smoking inside premises",
      "No loud music after 10 PM",
      "Visitors allowed till 10 PM",
      "Pool timings: 6 AM - 10 PM",
      "Gym timings: 5 AM - 11 PM"
    ],
    coordinates: { lat: 12.9716, lng: 77.6412 },
    propertyType: "Luxury Apartment",
    area: "150 sq ft",
    furnishing: "Fully Furnished Premium",
    deposit: 44000,
    reviews: [
      {
        id: 1,
        userName: "Neha Gupta",
        rating: 5,
        comment: "Amazing property with all luxury amenities. Worth every penny!",
        date: "2024-01-20"
      },
      {
        id: 2,
        userName: "Vikram Singh",
        rating: 5,
        comment: "Best PG in Indiranagar. Excellent facilities and management.",
        date: "2024-01-18"
      }
    ]
  }
 
};

// Export function to get room data
export const getRoomById = (id: number): DetailedRoom | undefined => {
  return roomsData[id];
};

// Export function to get all rooms
export const getAllRooms = (): DetailedRoom[] => {
  return Object.values(roomsData);
};