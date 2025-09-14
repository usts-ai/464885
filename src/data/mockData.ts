export interface QRCode {
  id: string;
  name: string;
  type: string;
  createdAt: string;
  scans: number;
  status: 'active' | 'inactive';
  url: string;
}

export interface ChartData {
  name: string;
  scans: number;
}

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  lastActive: string;
}

export const qrCodes: QRCode[] = [
  {
    id: '1',
    name: 'Menu Principal',
    type: 'Restaurant',
    createdAt: '2023-10-15',
    scans: 845,
    status: 'active',
    url: 'https://qr.exemple.com/menu-principal'
  },
  {
    id: '2',
    name: 'Offre Spéciale',
    type: 'Promotion',
    createdAt: '2023-11-20',
    scans: 623,
    status: 'active',
    url: 'https://qr.exemple.com/offre-speciale'
  },
  {
    id: '3',
    name: 'Carte des Desserts',
    type: 'Restaurant',
    createdAt: '2023-12-05',
    scans: 412,
    status: 'active',
    url: 'https://qr.exemple.com/carte-desserts'
  },
  {
    id: '4',
    name: 'Horaires de Livraison',
    type: 'Information',
    createdAt: '2024-01-10',
    scans: 318,
    status: 'active',
    url: 'https://qr.exemple.com/horaires-livraison'
  },
  {
    id: '5',
    name: 'Menu Brunch',
    type: 'Restaurant',
    createdAt: '2024-02-18',
    scans: 276,
    status: 'inactive',
    url: 'https://qr.exemple.com/menu-brunch'
  }
];

export const weeklyScans: ChartData[] = [
  { name: 'Lun', scans: 120 },
  { name: 'Mar', scans: 145 },
  { name: 'Mer', scans: 132 },
  { name: 'Jeu', scans: 165 },
  { name: 'Ven', scans: 210 },
  { name: 'Sam', scans: 245 },
  { name: 'Dim', scans: 190 }
];

export const monthlyScans: ChartData[] = [
  { name: 'Jan', scans: 1200 },
  { name: 'Fév', scans: 1450 },
  { name: 'Mar', scans: 1320 },
  { name: 'Avr', scans: 1650 },
  { name: 'Mai', scans: 2100 },
  { name: 'Juin', scans: 2450 },
  { name: 'Juil', scans: 2200 },
  { name: 'Août', scans: 2350 },
  { name: 'Sep', scans: 2580 }
];

export const users: User[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    role: 'Administrateur',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=100&q=80',
    lastActive: 'En ligne'
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    role: 'Gestionnaire',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&w=100&q=80',
    lastActive: 'Il y a 5 min'
  },
  {
    id: '3',
    name: 'Emma Petit',
    role: 'Éditeur',
    avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=100&q=80',
    lastActive: 'Il y a 20 min'
  },
  {
    id: '4',
    name: 'Lucas Bernard',
    role: 'Éditeur',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&w=100&q=80',
    lastActive: 'Il y a 1 heure'
  }
];

export const statistics = [
  { title: 'QR Codes Actifs', value: '24', change: '+12%', trend: 'up' },
  { title: 'Scans Aujourd\'hui', value: '1,284', change: '+8%', trend: 'up' },
  { title: 'Taux de Conversion', value: '42%', change: '-3%', trend: 'down' },
  { title: 'Nouveaux Utilisateurs', value: '156', change: '+24%', trend: 'up' }
];

export const notifications = [
  { id: '1', message: 'Nouveau pic de scans détecté pour "Menu Principal"', time: 'Il y a 10 minutes', read: false },
  { id: '2', message: 'Thomas a ajouté 3 nouveaux QR codes', time: 'Il y a 45 minutes', read: false },
  { id: '3', message: 'Mise à jour du contenu pour "Carte des Desserts"', time: 'Il y a 2 heures', read: true },
  { id: '4', message: 'Rapport hebdomadaire disponible', time: 'Il y a 1 jour', read: true }
];
