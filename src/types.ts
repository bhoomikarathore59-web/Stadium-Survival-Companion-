export interface StadiumData {
  id: string;
  name: string;
  location: string;
  city: string;
  capacity: string;
  metroStation: string;
  climateProfile: string;
  tips: {
    food: string[];
    seating: string[];
    whatToBring: string[];
    parking: string[];
    weather: string[];
  };
  pricing: {
    item: string;
    price: number;
    issue: string;
  }[];
  worstSeatingAreas: {
    standName: string;
    problem: string;
    impact: "High" | "Medium" | "Low";
  }[];
}

export interface SecurityChecklistItem {
  name: string;
  category: "Allowed" | "Strictly Forbidden" | "Highly Restricted";
  reason: string;
  hack?: string;
}

export interface StadiumReport {
  id: string;
  stadiumId: string;
  category: "Food & Water" | "Seating & Dirty Facilities" | "Police & Entry Gates" | "Parking & Traffic" | "Weather & Heat" | "General";
  stand: string;
  title: string;
  description: string;
  severity: "Critical" | "High" | "Warning" | "Info";
  timestamp: string;
  upvotes: number;
}
