/** Raw shapes returned by GET /frontend/pickup-service */

export type PickupServiceSlideDto = {
  id: string;
  date: string;
  title: string;
  description: string;
  image: {
    url: string | null;
    alt: string;
  };
};

export type PickupServiceFeatureDto = {
  id: string;
  title: string;
  description: string;
};

export type PickupServiceApiResponse = {
  success: boolean;
  message?: string;
  data: {
    section: {
      headingId: string;
      srOnlyTitle: string;
    };
    slides: PickupServiceSlideDto[];
    features: PickupServiceFeatureDto[];
  };
};

/** Clean shapes consumed by components */
export type PickupServiceSlideData = {
  id: string;
  date: string;
  title: string;
  description: string;
  image: {
    url: string;
    alt: string;
  };
};

export type PickupServiceFeatureData = {
  id: string;
  title: string;
  description: string;
};

export type PickupServiceData = {
  slides: PickupServiceSlideData[];
  features: PickupServiceFeatureData[];
};
