export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  image: string;
  gender: string;
  phone: string;
  birthDate: string;
  role: string;
  company?: {
    name: string;
    department: string;
    title: string;
  };
  address?: {
    address: string;
    city: string;
    state: string;
  };
}

export interface AuthUser {
  id: number | string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

import { Session } from 'next-auth';

export interface CustomSession extends Omit<Session, 'user'> {
  accessToken?: string;
  user?: AuthUser;
}


export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  sku: string;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}
