export type Brand = {
  name: string;
  logo?: string;
  width?: number;
  height?: number;
};

export const brands: Brand[] = [
  { name: "Toyota", logo: "/rent-by-brand/toyota.svg", width: 55, height: 36 },
  { name: "Ford", logo: "/rent-by-brand/ford.svg", width: 60, height: 26 },
  { name: "Tesla", logo: "/rent-by-brand/tesla.svg", width: 26, height: 34 },
  { name: "Volkswagen", logo: "/rent-by-brand/volkswagen.svg", width: 36, height: 36 },
  { name: "Honda", logo: "/rent-by-brand/honda.svg", width: 43, height: 36 },
  { name: "Nissan", logo: "/rent-by-brand/nissan.svg", width: 60, height: 28 },
  { name: "Chevrolet", logo: "/rent-by-brand/chevrolet.svg", width: 60, height: 24 },
  { name: "BMW", logo: "/rent-by-brand/bmw.svg", width: 40, height: 40 },
  { name: "Mercedes-Benz", logo: "/rent-by-brand/mercedes.svg", width: 36, height: 36 },
  { name: "Hyundai", logo: "/rent-by-brand/hyundai.svg", width: 60, height: 28 },
  { name: "Audi", logo: "/rent-by-brand/audi.svg", width: 60, height: 28 },
  { name: "Kia", logo: "/rent-by-brand/kia.svg", width: 60, height: 28 },
];

export type BodyType = {
  name: string;
  icon: string;
  width: number;
  height: number;
};

export const bodyTypes: BodyType[] = [
  { name: "SUV", icon: "/rent-by-body/suv.svg", width: 86, height: 40 },
  { name: "Crossover", icon: "/rent-by-body/crossover.svg", width: 91, height: 40 },
  { name: "Wagon", icon: "/rent-by-body/wagon.svg", width: 104, height: 40 },
  { name: "Family MBP", icon: "/rent-by-body/family%20MBP.svg", width: 94, height: 38 },
  { name: "Sport Coupe", icon: "/rent-by-body/sport-coupe.svg", width: 103, height: 40 },
  { name: "Compact", icon: "/rent-by-body/compact.svg", width: 69, height: 40 },
  { name: "Coup", icon: "/rent-by-body/coup.svg", width: 101, height: 40 },
  { name: "BMW", icon: "/rent-by-body/bmw.svg", width: 83, height: 40 },
  { name: "Sedan", icon: "/rent-by-body/sedan.svg", width: 103, height: 40 },
  { name: "Limousine", icon: "/rent-by-body/limousine.svg", width: 104, height: 40 },
  { name: "Convertible", icon: "/rent-by-body/convertible.svg", width: 112, height: 40 },
  { name: "Crossover", icon: "/rent-by-body/crossover%20(2).svg", width: 91, height: 40 },
];

export type CarCategory = "popular" | "luxury" | "vintage" | "family" | "offroad";

export type Car = {
  name: string;
  price: string;
  image: string;
  mileage: string;
  transmission: string;
  seats: string;
  fuel: string;
  category: CarCategory;
};

const baseSpecs = {
  mileage: "4,000",
  transmission: "Auto",
  seats: "4 Person",
  fuel: "Electric",
};

export const cars: Car[] = [
  { name: "Audi A8 L 2022", price: "78.90", image: "/car/car-image-1.png", category: "popular", ...baseSpecs },
  { name: "Nissan Maxima Platinum 2022", price: "78.90", image: "/car/car-image-2.png", category: "popular", ...baseSpecs },
  { name: "Porsche Cayenne GTS 2022", price: "78.90", image: "/car/car-image-3.png", category: "popular", ...baseSpecs },
  { name: "BMW M8 Coupe 2022", price: "78.90", image: "/car/car-image-4.png", category: "popular", ...baseSpecs },
  { name: "BMW X7 M50i 2022", price: "78.90", image: "/car/car-image-5.png", category: "popular", ...baseSpecs },
  { name: "Porsche Cayenne GTS 2022", price: "78.90", image: "/car/car-image-6.png", category: "popular", ...baseSpecs },
    { name: "BMW X7 M50i 2022", price: "78.90", image: "/car/car-image-5.png", category: "popular", ...baseSpecs },
  { name: "Porsche Cayenne GTS 2022", price: "78.90", image: "/car/car-image-6.png", category: "popular", ...baseSpecs },

  { name: "Porsche Cayenne GTS 2022", price: "92.00", image: "/car/car-image-3.png", category: "luxury", ...baseSpecs },
  { name: "BMW M8 Coupe 2022", price: "88.50", image: "/car/car-image-4.png", category: "luxury", ...baseSpecs },
  { name: "Porsche 720S 2022", price: "110.00", image: "/car/car-image-7.png", category: "luxury", ...baseSpecs },
  { name: "Audi A8 L 2022", price: "85.00", image: "/car/car-image-1.png", category: "luxury", ...baseSpecs },
  { name: "BMW X7 M50i 2022", price: "95.00", image: "/car/car-image-5.png", category: "luxury", ...baseSpecs },
  { name: "Porsche Cayenne GTS 2022", price: "89.00", image: "/car/car-image-6.png", category: "luxury", ...baseSpecs },

  { name: "Audi A8 L Classic", price: "68.00", image: "/car/car-image-1.png", category: "vintage", ...baseSpecs, fuel: "Petrol" },
  { name: "Nissan Maxima Retro", price: "62.50", image: "/car/car-image-2.png", category: "vintage", ...baseSpecs, fuel: "Petrol" },
  { name: "BMW M8 Heritage", price: "72.00", image: "/car/car-image-4.png", category: "vintage", ...baseSpecs, fuel: "Petrol" },

  { name: "BMW X7 M50i 2022", price: "98.00", image: "/car/car-image-5.png", category: "family", ...baseSpecs, seats: "7 Person" },
  { name: "Porsche Cayenne GTS 2022", price: "94.00", image: "/car/car-image-3.png", category: "family", ...baseSpecs, seats: "5 Person" },
  { name: "Nissan Maxima Platinum 2022", price: "74.00", image: "/car/car-image-2.png", category: "family", ...baseSpecs, seats: "5 Person" },
  { name: "Audi A8 L 2022", price: "82.00", image: "/car/car-image-1.png", category: "family", ...baseSpecs, seats: "5 Person" },

  { name: "BMW X7 M50i Trail", price: "105.00", image: "/car/car-image-5.png", category: "offroad", ...baseSpecs, seats: "7 Person", fuel: "Diesel" },
  { name: "Porsche Cayenne GTS Off-Road", price: "115.00", image: "/car/car-image-3.png", category: "offroad", ...baseSpecs, fuel: "Petrol" },
  { name: "Porsche Cayenne Expedition", price: "108.00", image: "/car/car-image-6.png", category: "offroad", ...baseSpecs, fuel: "Petrol" },
];

export const carCategoryTabs = [
  { value: "popular", label: "Popular Car" },
  { value: "luxury", label: "Luxury Car" },
  { value: "vintage", label: "Vintage Car" },
  { value: "family", label: "Family Car" },
  { value: "offroad", label: "Off-Road Car" },
] as const;
