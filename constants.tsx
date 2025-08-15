import React from 'react';
import { ServiceCategory, Equipment, EquipmentCategory, Worker, User, UserRole, Story, Post } from './types';

// Icons
const ElectricianIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);
const PlumberIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 0a5 5 0 10-7.07 7.07l-1.414-1.414m8.484-5.656l1.414 1.414m-8.484 5.656l-1.414 1.414m0-8.484l-3.536-3.536m12.02 12.02l3.536 3.536" />
    </svg>
);
const CarpenterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
);
const TechnicianIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

// Service Data
export const SERVICE_CATEGORIES: ServiceCategory[] = [
    { name: 'Electricians', icon: <ElectricianIcon /> },
    { name: 'Plumbers', icon: <PlumberIcon /> },
    { name: 'Carpenters', icon: <CarpenterIcon /> },
    { name: 'Technicians', icon: <TechnicianIcon /> },
];

// Store Data
export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
    EquipmentCategory.Wires, EquipmentCategory.Switches, EquipmentCategory.Tools, EquipmentCategory.Lighting
];
export const MOCK_EQUIPMENT: Equipment[] = [
    { id: 'eq1', name: '14/2 Romex SIMpull Electrical Wire', category: EquipmentCategory.Wires, image: 'https://picsum.photos/seed/wire1/400', description: '250 ft. 14/2 Solid Romex SIMpull NMD90 Cable.', price: 149.99, supplier: { name: 'WireCo', contact: 'sales@wireco.com' }, rating: 4.8, reviewCount: 1250 },
    { id: 'eq2', name: 'Leviton Decora Smart Switch', category: EquipmentCategory.Switches, image: 'https://picsum.photos/seed/switch2/400', description: 'Wi-Fi enabled smart switch, works with Alexa and Google Assistant.', price: 44.97, supplier: { name: 'Home Automation Inc.', contact: 'support@hai.com' }, rating: 4.6, reviewCount: 3421 },
    { id: 'eq3', name: 'Klein Tools Digital Multimeter', category: EquipmentCategory.Tools, image: 'https://picsum.photos/seed/tool3/400', description: 'Auto-ranging multimeter for measuring AC/DC voltage, resistance, and continuity.', price: 59.50, supplier: { name: 'ProTools Supply', contact: 'orders@protoolssupply.com' }, rating: 4.9, reviewCount: 980 },
    { id: 'eq4', name: 'Commercial Electric LED Ceiling Light', category: EquipmentCategory.Lighting, image: 'https://picsum.photos/seed/light4/400', description: '11 in. Dimmable Integrated LED Flush Mount Ceiling Light.', price: 29.97, supplier: { name: 'LightWorks', contact: 'info@light.works' }, rating: 4.5, reviewCount: 567 },
];

// User & Worker Data
const MOCK_POSTS_USER_1: Post[] = [
    { id: 'p1', userId: 'user-1', username: 'maria_g', userProfilePicture: `https://picsum.photos/seed/user-1/100`, imageUrl: 'https://picsum.photos/seed/post1/600', caption: 'Just finished a complete panel upgrade for a happy client! ✨ #electrician #work', likes: 124, comments: [], timestamp: '2h ago' },
    { id: 'p2', userId: 'user-1', username: 'maria_g', userProfilePicture: `https://picsum.photos/seed/user-1/100`, imageUrl: 'https://picsum.photos/seed/post2/600', caption: 'My trusty tool belt.', likes: 88, comments: [], timestamp: '1d ago' },
];
const MOCK_POSTS_USER_2: Post[] = [
    { id: 'p3', userId: 'user-2', username: 'dsmith_plumbs', userProfilePicture: `https://picsum.photos/seed/user-2/100`, imageUrl: 'https://picsum.photos/seed/post3/600', caption: 'Another leaky faucet fixed. Call me for any plumbing needs!', likes: 45, comments: [], timestamp: '5h ago' },
];

export const MOCK_USERS: User[] = [
    {
        id: 'user-1', name: 'Maria Garcia', email: 'maria@example.com', phone: '111-222-3333',
        role: UserRole.Worker, skills: ['Master Electrician', 'Panel Upgrades'], hourlyRate: 75,
        location: 'Miami, FL', availability: ['Weekdays'], rating: 4.9,
        username: 'maria_g', profilePictureUrl: `https://picsum.photos/seed/user-1/100`,
        bio: 'Master Electrician with 15 years of experience.💡', followers: 1258, following: 342, posts: MOCK_POSTS_USER_1,
    },
    {
        id: 'user-2', name: 'David Smith', email: 'david@example.com', phone: '222-333-4444',
        role: UserRole.Worker, skills: ['Residential Plumbing', 'Drain Cleaning'], hourlyRate: 60,
        location: 'Los Angeles, CA', availability: ['Weekends'], rating: 4.8,
        username: 'dsmith_plumbs', profilePictureUrl: `https://picsum.photos/seed/user-2/100`,
        bio: 'Your friendly neighborhood plumber. 🔧', followers: 892, following: 150, posts: MOCK_POSTS_USER_2,
    },
    {
        id: 'user-3', name: 'Chen Wei', email: 'chen@example.com', phone: '333-444-5555',
        role: UserRole.Worker, skills: ['Custom Cabinetry', 'Finish Carpentry'], hourlyRate: 80,
        location: 'Seattle, WA', availability: ['Mon-Fri'], rating: 5.0,
        username: 'chen_builds', profilePictureUrl: `https://picsum.photos/seed/user-3/100`,
        bio: 'Creating beautiful things with wood. 🌲', followers: 2300, following: 50, posts: [],
    },
    {
        id: 'user-4', name: 'Fatima Al-Sayed', email: 'fatima@example.com', phone: '444-555-6666',
        role: UserRole.Worker, skills: ['HVAC Systems', 'Industrial Maintenance'], hourlyRate: 95,
        location: 'Houston, TX', availability: ['24/7 Emergency'], rating: 4.9,
        username: 'fatima_hvac', profilePictureUrl: `https://picsum.photos/seed/user-4/100`,
        bio: 'Keeping Texas cool. ❄️ Industrial & Residential HVAC.', followers: 1800, following: 210, posts: [],
    },
];

export const MOCK_WORKERS: Worker[] = MOCK_USERS.filter(u => u.role === UserRole.Worker) as Worker[];


// Social Data
export const MOCK_STORIES: Story[] = MOCK_USERS.slice(0, 8).map(user => ({
    id: `story-${user.id}`,
    userId: user.id,
    username: user.username,
    userProfilePicture: user.profilePictureUrl,
}));

export const MOCK_POSTS: Post[] = [
    ...MOCK_POSTS_USER_1,
    ...MOCK_POSTS_USER_2,
    { id: 'p4', userId: 'user-3', username: 'chen_builds', userProfilePicture: `https://picsum.photos/seed/user-3/100`, imageUrl: 'https://picsum.photos/seed/post4/600', caption: 'A custom bookshelf I just completed. What do you think?', likes: 340, comments: [], timestamp: '8h ago' },
    { id: 'p5', userId: 'user-4', username: 'fatima_hvac', userProfilePicture: `https://picsum.photos/seed/user-4/100`, imageUrl: 'https://picsum.photos/seed/post5/600', caption: 'Cleaned and serviced this massive industrial AC unit today.', likes: 215, comments: [], timestamp: '12h ago' },
];