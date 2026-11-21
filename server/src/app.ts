import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Seeded Database for Real-Time Community Interactivity
interface DbState {
  complaints: any[];
  emergencyReports: any[];
  jobs: any[];
  users: any[];
}

const db: DbState = {
  users: [
    {
      id: 'USR-101',
      name: 'Kavin J',
      phone: '+91 98765 43210',
      role: 'resident',
      language: 'en',
      area: 'Semmancherry, Chennai',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    },
    {
      id: 'WRK-202',
      name: 'Arun M',
      phone: '+91 98450 12345',
      role: 'worker',
      language: 'ta',
      area: 'Perumbakkam / Sholinganallur',
      avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
      skills: ['Electrical Wiring', 'Sanitary Plumbing', 'Appliance Repair'],
      experienceYears: 6,
      isVerified: true,
      isOnline: true,
      rating: 4.9,
      completedJobsCount: 48,
    },
  ],
  complaints: [
    {
      id: 'CMP-10001',
      category: 'WASTE',
      title: 'Garbage accumulation near Perumbakkam main road',
      description: 'Solid waste uncollected for 3 days near bus shelter.',
      location: {
        area: 'Perumbakkam Main Rd',
        latitude: 12.8988,
        longitude: 80.2014,
      },
      status: 'PENDING',
      priority: 'HIGH',
      mediaUrls: ['https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500'],
      reportedBy: 'Kavin J',
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    },
    {
      id: 'CMP-10002',
      category: 'DRAINAGE',
      title: 'Monsoon waterlogging & overflow',
      description: 'Stormwater drain blocked by construction debris.',
      location: {
        area: 'Semmancherry Tsunami Nagar',
        latitude: 12.8711,
        longitude: 80.2223,
      },
      status: 'IN_PROGRESS',
      priority: 'URGENT',
      mediaUrls: [],
      reportedBy: 'Devi S',
      assignedWorkerId: 'WRK-202',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'CMP-10003',
      category: 'STREETLIGHT',
      title: 'Non-functional street light on 4th cross street',
      description: 'Safety risk for pedestrians and night shift workers.',
      location: {
        area: 'Sholinganallur Junction',
        latitude: 12.9010,
        longitude: 80.2279,
      },
      status: 'RESOLVED',
      priority: 'MEDIUM',
      mediaUrls: [],
      reportedBy: 'Ramesh K',
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    },
  ],
  emergencyReports: [
    {
      id: 'EMG-9001',
      userId: 'USR-101',
      type: 'SOS',
      location: {
        area: 'Semmancherry Sector 2',
        latitude: 12.8725,
        longitude: 80.2215,
      },
      status: 'DISPATCHED',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      details: 'Panic SOS pressed. Nearest Ward Ambulance dispatched.',
    },
  ],
  jobs: [
    {
      id: 'JOB-301',
      title: 'Electrician & Substation Assistant',
      employer: 'Metro Water & Electricity Ward 197',
      category: 'Technical',
      location: 'Sholinganallur / OMR',
      salary: '₹18,000 - ₹22,000 / month',
      skillsRequired: ['Wiring', 'Meter Testing'],
      postedAt: '1 day ago',
    },
    {
      id: 'JOB-302',
      title: 'Emergency Medical Camp Helper',
      employer: 'Perumbakkam PHC Care Trust',
      category: 'Healthcare',
      location: 'Perumbakkam PHC',
      salary: '₹15,000 / month',
      skillsRequired: ['First Aid', 'Tamil Fluency'],
      postedAt: '2 days ago',
    },
    {
      id: 'JOB-303',
      title: 'Green Ward Waste Supervisor',
      employer: 'Chennai Swachh Corporation',
      category: 'Sanitation',
      location: 'Semmancherry Ward',
      salary: '₹16,500 / month + Incentives',
      skillsRequired: ['Team Leadership', 'Route Planning'],
      postedAt: 'Just now',
    },
  ],
};

// --- ROUTES ---

// Health check
app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    product: 'NAMMA OORU 360 API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Authentication Simulation
app.post('/api/v1/auth/login', (req: Request, res: Response) => {
  const { phone, role = 'resident' } = req.body;
  const user = db.users.find((u) => u.role === role) || db.users[0];
  res.json({
    success: true,
    token: `jwt_token_${user.id}_${Date.now()}`,
    user,
    message: 'Authenticated successfully',
  });
});

app.get('/api/v1/auth/me', (_req: Request, res: Response) => {
  res.json({
    success: true,
    user: db.users[0],
  });
});

// Civic Complaints
app.get('/api/v1/complaints', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: db.complaints,
    total: db.complaints.length,
  });
});

app.post('/api/v1/complaints', (req: Request, res: Response) => {
  const { category, title, description, location, priority = 'HIGH' } = req.body;
  const newComplaint = {
    id: `CMP-${Math.floor(10000 + Math.random() * 90000)}`,
    category: category || 'CIVIC',
    title: title || 'Reported Issue',
    description: description || '',
    location: location || { area: 'Semmancherry, Chennai', latitude: 12.8711, longitude: 80.2223 },
    status: 'PENDING',
    priority,
    mediaUrls: [],
    reportedBy: 'Kavin J',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.complaints.unshift(newComplaint);
  res.status(201).json({
    success: true,
    message: 'Complaint submitted successfully',
    data: newComplaint,
  });
});

// Emergency SOS
app.post('/api/v1/emergency/activate', (req: Request, res: Response) => {
  const { type = 'SOS', location, details } = req.body;
  const alert = {
    id: `EMG-${Math.floor(1000 + Math.random() * 9000)}`,
    userId: 'USR-101',
    type,
    location: location || { area: 'Semmancherry Sector 2', latitude: 12.8725, longitude: 80.2215 },
    status: 'ACTIVE',
    timestamp: new Date().toISOString(),
    details: details || 'Immediate help requested by resident.',
  };

  db.emergencyReports.unshift(alert);
  res.status(201).json({
    success: true,
    message: 'Emergency SOS broadcast initiated!',
    data: alert,
  });
});

app.get('/api/v1/emergency/active', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: db.emergencyReports.filter((e) => e.status === 'ACTIVE' || e.status === 'DISPATCHED'),
  });
});

// Employment / Jobs
app.get('/api/v1/jobs', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: db.jobs,
  });
});

// Community / Admin Stats
app.get('/api/v1/stats', (_req: Request, res: Response) => {
  res.json({
    success: true,
    stats: {
      residentsCount: 12846,
      workersCount: 2314,
      complaintsCount: db.complaints.length + 1425,
      emergenciesCount: 37,
      resolvedComplaintsCount: 1190,
      activeFloodRisk: 'Moderate',
      nextWaterSupply: '6:00 PM',
    },
  });
});

// AI Assistant Chat Helper
app.post('/api/v1/assistant/chat', (req: Request, res: Response) => {
  const { message, lang = 'en' } = req.body;
  const isTamil = lang === 'ta';

  let reply = '';
  const lower = (message || '').toLowerCase();

  if (lower.includes('waste') || lower.includes('garbage') || lower.includes('குப்பை')) {
    reply = isTamil
      ? 'செம்மஞ்சேரி பகுதியில் குப்பை சேகரிப்பு வண்டி காலை 8:30 மணிக்கு வரும். கூடுதல் கழிவு அகற்றலுக்கு "Waste Management" பிரிவில் கோரிக்கை விடுக்கலாம்.'
      : 'In Semmancherry, waste collection operates daily at 8:30 AM. You can request a special pickup from the Waste Management section.';
  } else if (lower.includes('flood') || lower.includes('rain') || lower.includes('மழை') || lower.includes('வெள்ளம்')) {
    reply = isTamil
      ? 'தற்போது மிதமான மழை எச்சரிக்கை விடுக்கப்பட்டுள்ளது. செம்மஞ்சேரி பள்ளிக்கூடம் அருகே நிவாரண முகாம் அமைக்கப்பட்டுள்ளது.'
      : 'A moderate rainfall alert is active for Semmancherry & Perumbakkam. The nearest shelter is designated at the Government High School.';
  } else if (lower.includes('water') || lower.includes('நீர்') || lower.includes('குடிநீர்')) {
    reply = isTamil
      ? 'அடுத்த குடிநீர் விநியோகம் இன்று மாலை 6:00 மணிக்கு தொடங்கும். கசிவு புகார்களுக்கு "Water Management" பயன்படுத்தவும்.'
      : 'The next piped water supply will commence at 6:00 PM today. To report pipeline leaks, please use the Water Management module.';
  } else {
    reply = isTamil
      ? `வணக்கம்! "நம்ம ஊரு 360" வழிகாட்டி தயாராக உள்ளது. அவசர உதவி, வேலைவாய்ப்பு, மருத்துவ முகாம்கள் அல்லது நகராட்சி புகார்கள் குறித்து என்னிடம் கேட்கலாம்.`
      : `Hello! I am your NAMMA OORU 360 AI Guide. I can assist you with civic issue reporting, SOS emergency alerts, job listings, or healthcare PHC bookings.`;
  }

  res.json({
    success: true,
    reply,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`[NAMMA OORU 360 API] Server running on http://localhost:${PORT}`);
});
