export type UserRole = 'ADMIN' | 'MANAGER' | 'REP';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  territoryId?: string;
}

export interface Drug {
  id: string;
  name: string;
  mrp: number;
  ptr: number;
  pts: number;
  retailerMargin: number;
  distributorMargin: number;
  category: string;
  createdAt: string;
}

export interface CompetitorDrug {
  id: string;
  drugId: string;
  name: string;
  mrp: number;
  ptr: number;
  pts: number;
  retailerMargin: number;
  distributorMargin: number;
  manufacturer: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  location: string;
  potentialScore: number; // 1-100
  prescribedBrands: string[];
  visitFrequency: 'WEEKLY' | 'BI-WEEKLY' | 'MONTHLY';
  lastVisitDate?: string;
}

export interface Territory {
  id: string;
  city: string;
  zone: string;
  doctorCount: number;
  salesVolume: number;
  marketCapture: number; // percentage
  performance: 'STRONG' | 'OPPORTUNITY' | 'WEAK';
}

export interface Distributor {
  id: string;
  name: string;
  stockLevel: number;
  shortageItems: string[];
  pendingOrders: number;
  supplyGaps: string[];
}

export interface Alert {
  id: string;
  type: 'PRICE' | 'TERRITORY' | 'PRESCRIPTION' | 'STOCK';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface Recommendation {
  id: string;
  type: 'PRICE' | 'VISIT' | 'EXPANSION' | 'THREAT' | 'SAMPLE';
  message: string;
  actionable: boolean;
  timestamp: string;
}

export interface VisitReport {
  id: string;
  repId: string;
  doctorId: string;
  date: string;
  samplesDistributed: { drugId: string; quantity: number }[];
  ordersCollected: { drugId: string; quantity: number }[];
  observations: string;
  location?: { lat: number; lng: number };
}
