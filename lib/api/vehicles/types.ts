/**
 * DTOs for /vehicles (adjust to match your backend contract).
 */
export type VehicleListItemDto = {
  id: string;
  name: string;
  pricePerDay: string;
  /** Relative to `NEXT_PUBLIC_IMAGE_URL` or an absolute URL */
  imageUrl: string;
  category: string;
};

export type VehicleDetailDto = VehicleListItemDto & {
  mileage: string;
  transmission: string;
  seats: string;
  fuel: string;
};

export type ListVehiclesQuery = {
  page?: number;
  pageSize?: number;
  category?: string;
};
