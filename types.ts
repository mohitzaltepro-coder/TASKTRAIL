export enum Section {
  Social = 'SOCIAL',
  Store = 'STORE',
  Services = 'SERVICES',
  Chat = 'CHAT',
  Profile = 'PROFILE',
  VideoCall = 'VIDEO_CALL',
}

export enum SocialPage {
  Feed = 'FEED',
  Profile = 'PROFILE',
  ChatList = 'CHAT_LIST',
  Chat = 'CHAT',
}

export enum UserRole {
  Customer = 'CUSTOMER',
  Worker = 'WORKER'
}

export interface BaseUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  // Social attributes
  username: string;
  profilePictureUrl: string;
  bio: string;
  followers: number;
  following: number;
  posts: Post[];
}

export interface Worker extends BaseUser {
  role: UserRole.Worker;
  skills: string[];
  hourlyRate: number;
  location: string;
  availability: string[];
  rating: number;
}

export interface Customer extends BaseUser {
  role: UserRole.Customer;
  savedAddresses: string[];
  bookingHistory: Booking[];
}

export type User = Worker | Customer;

export interface Booking {
  id: string;
  workerId: string;
  workerName: string;
  service: string;
  date: string;
  status: 'Completed' | 'Upcoming' | 'Cancelled';
}

export interface ServiceCategory {
  name: string;
  icon: React.ReactNode;
}

export enum EquipmentCategory {
  Wires = 'Wires & Cables',
  Switches = 'Switches & Outlets',
  Tools = 'Tools & Testers',
  Lighting = 'Lighting & Fixtures',
}

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  image: string;
  description: string;
  price: number;
  supplier: {
    name: string;
    contact: string;
  };
  rating: number;
  reviewCount: number;
}

// Social Feature Types
export interface Story {
  id: string;
  userId: string;
  username: string;
  userProfilePicture: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userProfilePicture: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}