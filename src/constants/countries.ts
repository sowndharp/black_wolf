export interface Country {
  name: string;
  code: string;
  lat: number;
  lng: number;
  flag: string;
}

export const COUNTRIES: Country[] = [
  { name: "United States", code: "US", lat: 37.0902, lng: -95.7129, flag: "🇺🇸" },
  { name: "China", code: "CN", lat: 35.8617, lng: 104.1954, flag: "🇨🇳" },
  { name: "Russia", code: "RU", lat: 61.5240, lng: 105.3188, flag: "🇷🇺" },
  { name: "Germany", code: "DE", lat: 51.1657, lng: 10.4515, flag: "🇩🇪" },
  { name: "Brazil", code: "BR", lat: -14.2350, lng: -51.9253, flag: "🇧🇷" },
  { name: "United Kingdom", code: "GB", lat: 55.3781, lng: -3.4360, flag: "🇬🇧" },
  { name: "India", code: "IN", lat: 20.5937, lng: 78.9629, flag: "🇮🇳" },
  { name: "Australia", code: "AU", lat: -25.2744, lng: 133.7751, flag: "🇦🇺" },
  { name: "Canada", code: "CA", lat: 56.1304, lng: -106.3468, flag: "🇨🇦" },
  { name: "Japan", code: "JP", lat: 36.2048, lng: 138.2529, flag: "🇯🇵" },
  { name: "France", code: "FR", lat: 46.2276, lng: 2.2137, flag: "🇫🇷" },
  { name: "Netherlands", code: "NL", lat: 52.1326, lng: 5.2913, flag: "🇳🇱" },
  { name: "South Korea", code: "KR", lat: 35.9078, lng: 127.7669, flag: "🇰🇷" },
  { name: "Singapore", code: "SG", lat: 1.3521, lng: 103.8198, flag: "🇸🇬" },
  { name: "Ukraine", code: "UA", lat: 48.3794, lng: 31.1656, flag: "🇺🇦" },
  { name: "Iran", code: "IR", lat: 32.4279, lng: 53.6880, flag: "🇮🇷" },
  { name: "North Korea", code: "KP", lat: 40.3399, lng: 127.5101, flag: "🇰🇵" },
  { name: "Israel", code: "IL", lat: 31.0461, lng: 34.8516, flag: "🇮🇱" },
  { name: "South Africa", code: "ZA", lat: -30.5595, lng: 22.9375, flag: "🇿🇦" },
  { name: "Nigeria", code: "NG", lat: 9.0820, lng: 8.6753, flag: "🇳🇬" },
  { name: "Poland", code: "PL", lat: 51.9194, lng: 19.1451, flag: "🇵🇱" },
  { name: "Turkey", code: "TR", lat: 38.9637, lng: 35.2433, flag: "🇹🇷" },
  { name: "Sweden", code: "SE", lat: 60.1282, lng: 18.6435, flag: "🇸🇪" },
  { name: "Italy", code: "IT", lat: 41.8719, lng: 12.5674, flag: "🇮🇹" },
  { name: "Switzerland", code: "CH", lat: 46.8182, lng: 8.2275, flag: "🇨🇭" },
  { name: "Vietnam", code: "VN", lat: 14.0583, lng: 108.2772, flag: "🇻🇳" },
  { name: "Indonesia", code: "ID", lat: -0.7893, lng: 113.9213, flag: "🇮🇩" },
  { name: "Mexico", code: "MX", lat: 23.6345, lng: -102.5528, flag: "🇲🇽" }
];
