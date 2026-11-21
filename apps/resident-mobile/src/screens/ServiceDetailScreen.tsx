import React, { useState } from 'react';
import {
  ArrowLeft,
  AlertTriangle,
  Phone,
  Shield,
  HeartPulse,
  Briefcase,
  Trash2,
  Droplets,
  CloudRain,
  Building2,
  Store,
  Users,
  Bot,
  MapPin,
  Send,
  Plus,
  CheckCircle2,
  Upload,
  Calendar,
  Clock,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICE_THEMES } from '@namma-ooru/design-tokens';

export const ServiceDetailScreen: React.FC = () => {
  const {
    activeServiceId,
    setCurrentScreen,
    language,
    t,
    complaints,
    addComplaint,
    activeEmergency,
    triggerEmergency,
    cancelEmergency,
  } = useApp();

  const theme = SERVICE_THEMES[activeServiceId || 'civic'] || SERVICE_THEMES.civic;

  // Local state for interactive modals / forms
  const [holdingSOS, setHoldingSOS] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);

  // Civic Complaint Form Modal
  const [showComplaintModal, setShowComplaintModal] = useState(false);
  const [complaintForm, setComplaintForm] = useState({
    title: '',
    description: '',
    category: 'WASTE',
    area: 'Semmancherry Sector 2, Chennai',
  });
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);

  // AI Assistant Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    {
      sender: 'bot',
      text:
        language === 'ta'
          ? 'வணக்கம்! நான் உங்கள் நம்ம ஊரு 360 AI வழிகாட்டி. அவசர உதவி, கழிவு அகற்றல், குடிநீர் விநியோகம் அல்லது வேலைவாய்ப்பு குறித்து என்னிடம் கேட்கலாம்.'
          : 'Hello! I am your NAMMA OORU 360 AI Guide. How can I help you with community services, flood updates, or local jobs today?',
      time: 'Just now',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // SOS Press & Hold simulation
  const handleSOSMouseDown = () => {
    setHoldingSOS(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 20;
      setHoldProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setHoldingSOS(false);
        setHoldProgress(0);
        triggerEmergency('SOS');
      }
    }, 100);

    const cleanup = () => {
      clearInterval(interval);
      setHoldingSOS(false);
      setHoldProgress(0);
      window.removeEventListener('mouseup', cleanup);
      window.removeEventListener('touchend', cleanup);
    };

    window.addEventListener('mouseup', cleanup);
    window.addEventListener('touchend', cleanup);
  };

  // Submit Complaint
  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintForm.title) return;

    addComplaint({
      title: complaintForm.title,
      description: complaintForm.description,
      category: complaintForm.category as any,
      location: {
        area: complaintForm.area,
        latitude: 12.8715,
        longitude: 80.2218,
      },
      priority: 'HIGH',
    });

    setComplaintSubmitted(true);
    setTimeout(() => {
      setComplaintSubmitted(false);
      setShowComplaintModal(false);
      setComplaintForm({ title: '', description: '', category: 'WASTE', area: 'Semmancherry Sector 2, Chennai' });
    }, 1200);
  };

  // Send AI Chat Message
  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg = { sender: 'user' as const, text, time: 'Just now' };
    setChatMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Call backend or respond locally
    setTimeout(() => {
      let botResponse = '';
      const lower = text.toLowerCase();
      if (lower.includes('waste') || lower.includes('garbage') || lower.includes('குப்பை')) {
        botResponse =
          language === 'ta'
            ? 'செம்மஞ்சேரி பகுதியில் குப்பை சேகரிப்பு வண்டி தினமும் காலை 8:30 மணிக்கு வருகிறது. கூடுதல் கோரிக்கைக்கு "Waste Management" பிரிவைப் பயன்படுத்தவும்.'
            : 'In Semmancherry Ward 197, doorstep waste collection operates daily at 8:30 AM. You can book a special collection request from the Waste tab.';
      } else if (lower.includes('rain') || lower.includes('flood') || lower.includes('மழை') || lower.includes('வெள்ளம்')) {
        botResponse =
          language === 'ta'
            ? 'தற்போது மிதமான மழை எச்சரிக்கை உள்ளது. செம்மஞ்சேரி அரசு மேல்நிலைப் பள்ளி பாதுகாப்பு முகாமிற்கு தயார் நிலையில் உள்ளது.'
            : 'A Moderate Flood Alert is in effect. Designated community shelters: Government Higher Secondary School, Semmancherry.';
      } else if (lower.includes('job') || lower.includes('வேலை')) {
        botResponse =
          language === 'ta'
            ? 'உள்ளூரில் எலக்ட்ரீஷியன் மற்றும் PHC மருத்துவ முகாம் உதவியாளர் வேலைகள் உள்ளன. "Employment Hub" சென்று விண்ணப்பிக்கலாம்.'
            : 'Available openings: Electrician Assistant (₹18,000-22,000/mo) and PHC Care Helper. Check the Employment Hub to apply!';
      } else {
        botResponse =
          language === 'ta'
            ? `உங்கள் கோரிக்கை பதிவு செய்யப்பட்டுள்ளது. செம்மஞ்சேரி வார்டு கட்டுப்பாட்டு அறை உங்களுக்கு உதவ தயாராக உள்ளது.`
            : `I have noted your inquiry regarding "${text}". Our community ward desk and automated dispatch are ready to assist.`;
      }

      setChatMessages((prev) => [...prev, { sender: 'bot', text: botResponse, time: 'Just now' }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 pb-20 select-none">
      {/* SERVICE HEADER (Adopts the service's primary color) */}
      <div
        className="px-5 pt-4 pb-5 text-white transition-colors duration-300 shadow-md relative"
        style={{ backgroundColor: theme.color }}
      >
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setCurrentScreen('services')}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="text-[11px] font-bold uppercase tracking-wider bg-black/20 px-2.5 py-0.5 rounded-full">
            {theme.category}
          </span>
        </div>

        <h1 className="text-xl font-extrabold tracking-tight">
          {language === 'ta' ? theme.tamilName : theme.name}
        </h1>
        <p className="text-xs text-white/90 mt-0.5 font-medium">
          {language === 'ta' ? theme.tamilTagline : theme.tagline}
        </p>
      </div>

      {/* SERVICE SPECIFIC CONTENT BODY */}
      <div className="p-4 space-y-4">
        {/* ================= 1. SOS & EMERGENCY (RED #DC2626) ================= */}
        {theme.id === 'emergency' && (
          <div className="space-y-4">
            {/* Active Emergency Alert Banner if triggered */}
            {activeEmergency && (
              <div className="p-4 rounded-2xl bg-red-600 text-white shadow-lg animate-pulse flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-sm uppercase tracking-wide">
                    {t('emergency.active_alert')}
                  </h4>
                  <p className="text-xs text-red-100 mt-0.5">
                    ID: {activeEmergency.id} • Ward Ambulance Dispatched
                  </p>
                </div>
                <button
                  onClick={cancelEmergency}
                  className="px-3 py-1 bg-white text-red-700 font-bold text-xs rounded-xl hover:bg-red-50"
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Giant Pulsing SOS Button */}
            <div className="py-6 flex flex-col items-center justify-center">
              <div className="relative">
                {/* Hold Progress Circle */}
                {holdingSOS && (
                  <div
                    className="absolute inset-0 rounded-full border-4 border-amber-300 animate-spin"
                    style={{ transform: `scale(${1 + holdProgress / 200})` }}
                  ></div>
                )}
                <button
                  onMouseDown={handleSOSMouseDown}
                  onTouchStart={handleSOSMouseDown}
                  className="w-36 h-36 rounded-full bg-red-600 hover:bg-red-700 active:scale-95 text-white flex flex-col items-center justify-center shadow-2xl shadow-red-600/50 border-4 border-white animate-sos select-none transition-transform"
                >
                  <AlertTriangle size={36} className="mb-1" />
                  <span className="text-xl font-black tracking-widest">SOS</span>
                  <span className="text-[10px] font-semibold text-red-100 uppercase mt-0.5">
                    {holdingSOS ? `${holdProgress}%` : t('emergency.press_hold')}
                  </span>
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-4 text-center max-w-xs">
                Press and hold for 2 seconds to broadcast instant coordinates to Semmancherry emergency ward responders.
              </p>
            </div>

            {/* Quick 108 / 100 Helplines */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:108"
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-red-500 hover:shadow-md transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">108 Ambulance</div>
                  <div className="text-[10px] text-slate-500">Medical 24x7</div>
                </div>
              </a>

              <a
                href="tel:100"
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-red-500 hover:shadow-md transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">100 Police</div>
                  <div className="text-[10px] text-slate-500">Control Room</div>
                </div>
              </a>
            </div>

            {/* Nearby Emergency Facilities */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-500">
                {t('emergency.nearby_hospitals')}
              </h4>
              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                <span className="font-semibold text-slate-800">Gleneagles Global Health City</span>
                <span className="text-red-600 font-bold">2.4 km</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1">
                <span className="font-semibold text-slate-800">Perumbakkam Primary Health Centre</span>
                <span className="text-red-600 font-bold">1.2 km</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= 2. WOMEN & CHILD SAFETY (ORANGE #EA7B24) ================= */}
        {theme.id === 'safety' && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-orange-900 uppercase">
                  {t('safety.safety_sos')}
                </span>
                <Shield size={16} className="text-orange-600" />
              </div>
              <p className="text-xs text-orange-800 leading-relaxed">
                Quiet panic alert triggers discreet live GPS tracking to verified family contacts & women helpline cell.
              </p>
              <button
                onClick={() => triggerEmergency('WOMEN_CHILD')}
                className="w-full mt-3 py-2.5 rounded-xl bg-[#EA7B24] hover:bg-orange-600 active:scale-98 text-white font-bold text-xs shadow-md shadow-orange-500/20"
              >
                Send Silent Alert to Trusted Contacts
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                <MapPin size={20} className="text-orange-600 mb-1" />
                <h4 className="text-xs font-bold text-slate-900">{t('safety.live_location')}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">3 Active Trusted Contacts</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                <PhoneCall size={20} className="text-orange-600 mb-1" />
                <h4 className="text-xs font-bold text-slate-900">1091 Helpline</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Direct Women Cell</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. CIVIC SERVICES (BLUE #2563EB) ================= */}
        {theme.id === 'civic' && (
          <div className="space-y-4">
            {/* Action Button: Report an Issue */}
            <button
              onClick={() => setShowComplaintModal(true)}
              className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              <span>{t('civic.report_btn')}</span>
            </button>

            {/* Categories Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: t('civic.categories.garbage'), icon: <Trash2 size={18} /> },
                { name: t('civic.categories.drainage'), icon: <Droplets size={18} /> },
                { name: t('civic.categories.road'), icon: <Building2 size={18} /> },
                { name: t('civic.categories.streetlight'), icon: <Sparkles size={18} /> },
                { name: t('civic.categories.water_leak'), icon: <Droplets size={18} /> },
                { name: t('civic.categories.others'), icon: <Building2 size={18} /> },
              ].map((cat, i) => (
                <div
                  key={i}
                  onClick={() => setShowComplaintModal(true)}
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all flex flex-col items-center text-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                    {cat.icon}
                  </div>
                  <span className="text-[11px] font-bold text-slate-800">{cat.name}</span>
                </div>
              ))}
            </div>

            {/* Complaints list */}
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Active Ward Complaints ({complaints.length})
              </h4>
              <div className="space-y-2">
                {complaints.map((c) => (
                  <div key={c.id} className="p-3 rounded-2xl bg-white border border-slate-200 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-slate-900">{c.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{c.location.area} • {c.createdAt}</div>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        c.status === 'PENDING'
                          ? 'bg-amber-100 text-amber-800'
                          : c.status === 'IN_PROGRESS'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report Complaint Interactive Modal */}
            {showComplaintModal && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {t('civic.report_btn')}
                    </h3>
                    <button
                      onClick={() => setShowComplaintModal(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  {complaintSubmitted ? (
                    <div className="py-8 flex flex-col items-center justify-center text-emerald-600">
                      <CheckCircle2 size={40} className="mb-2 animate-bounce" />
                      <p className="font-bold text-sm">Complaint Submitted!</p>
                      <p className="text-xs text-slate-500 mt-1">Ward engineer assigned.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleComplaintSubmit} className="space-y-3">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600">Category</label>
                        <select
                          value={complaintForm.category}
                          onChange={(e) => setComplaintForm({ ...complaintForm, category: e.target.value })}
                          className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                        >
                          <option value="WASTE">Garbage Accumulation</option>
                          <option value="DRAINAGE">Drainage Overflow</option>
                          <option value="ROAD">Pothole / Road Damage</option>
                          <option value="STREETLIGHT">Streetlight Failure</option>
                          <option value="WATER_LEAK">Pipeline Leakage</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600">{t('civic.issue_title')}</label>
                        <input
                          type="text"
                          required
                          value={complaintForm.title}
                          onChange={(e) => setComplaintForm({ ...complaintForm, title: e.target.value })}
                          placeholder="e.g. Broken streetlight on 2nd cross"
                          className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600">{t('civic.issue_desc')}</label>
                        <textarea
                          rows={2}
                          value={complaintForm.description}
                          onChange={(e) => setComplaintForm({ ...complaintForm, description: e.target.value })}
                          placeholder="Describe the issue..."
                          className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                        />
                      </div>

                      <div className="p-3 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-50">
                        <Upload size={14} />
                        <span>{t('civic.upload_photo')}</span>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                      >
                        {t('civic.submit')}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= 4. HEALTHCARE CONNECT (TEAL #0D9488) ================= */}
        {theme.id === 'healthcare' && (
          <div className="space-y-3.5">
            {/* Nearest PHC Card */}
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200">
              <span className="text-[10px] font-bold text-teal-800 uppercase tracking-wider">
                {t('healthcare.nearest_centre')}
              </span>
              <h4 className="text-sm font-bold text-teal-950 mt-1">
                {t('healthcare.centre_name')}
              </h4>
              <p className="text-xs text-teal-700 mt-0.5">
                {t('healthcare.centre_distance')}
              </p>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 py-2 rounded-xl bg-[#0D9488] text-white font-bold text-xs shadow-sm">
                  {t('healthcare.book_appointment')}
                </button>
                <button className="px-3 py-2 rounded-xl bg-white border border-teal-300 text-teal-800 font-bold text-xs">
                  Call Centre
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                <Calendar size={18} className="text-teal-600 mb-1" />
                <h5 className="text-xs font-bold text-slate-900">{t('healthcare.medical_camps')}</h5>
                <p className="text-[10px] text-slate-500 mt-0.5">Free Diabetes Camp this Sunday</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                <HeartPulse size={18} className="text-teal-600 mb-1" />
                <h5 className="text-xs font-bold text-slate-900">{t('healthcare.health_tips')}</h5>
                <p className="text-[10px] text-slate-500 mt-0.5">Monsoon water safety tips</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= 5. EMPLOYMENT HUB (PURPLE #7C3AED) ================= */}
        {theme.id === 'employment' && (
          <div className="space-y-3.5">
            <div className="flex bg-purple-50 p-1 rounded-xl border border-purple-200">
              <button className="flex-1 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold text-xs">
                {t('employment.jobs_tab')}
              </button>
              <button className="flex-1 py-1.5 rounded-lg text-purple-800 font-semibold text-xs">
                {t('employment.hire_tab')}
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  title: 'Electrician & Substation Helper',
                  employer: 'Metro Water & Power Ward 197',
                  salary: '₹18,000 - ₹22,000 / month',
                  loc: 'Sholinganallur',
                },
                {
                  title: 'Primary Health Camp Assistant',
                  employer: 'Perumbakkam PHC Trust',
                  salary: '₹15,000 / month',
                  loc: 'Perumbakkam',
                },
                {
                  title: 'Sanitation Route Supervisor',
                  employer: 'Swachh Ward Corporation',
                  salary: '₹16,500 / month + Bonus',
                  loc: 'Semmancherry',
                },
              ].map((job, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{job.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{job.employer} • {job.loc}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      {job.salary}
                    </span>
                  </div>
                  <button className="px-3 py-1.5 rounded-xl bg-[#7C3AED] text-white font-bold text-xs shadow-sm">
                    {t('employment.apply_now')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 6. WASTE MANAGEMENT (GREEN #16A34A) ================= */}
        {theme.id === 'waste' && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-green-50 border border-green-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-green-900">{t('waste.collection_schedule')}</span>
                <Trash2 size={16} className="text-green-600" />
              </div>
              <p className="text-xs text-green-800">
                Door-to-door green vehicle arrives at <strong>8:30 AM tomorrow</strong> in Sector 2.
              </p>
              <button className="w-full mt-3 py-2.5 rounded-xl bg-[#16A34A] text-white font-bold text-xs shadow-md">
                {t('waste.request_pickup')}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200">
              <h5 className="text-xs font-bold text-slate-800 mb-2">{t('waste.segregation_guide')}</h5>
              <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                <div className="p-2 rounded-xl bg-green-100/70 text-green-800 font-bold">
                  Wet Waste<br /><span className="text-[9px] font-normal">Food & Peels</span>
                </div>
                <div className="p-2 rounded-xl bg-blue-100/70 text-blue-800 font-bold">
                  Dry Waste<br /><span className="text-[9px] font-normal">Paper & Plastics</span>
                </div>
                <div className="p-2 rounded-xl bg-red-100/70 text-red-800 font-bold">
                  Sanitary<br /><span className="text-[9px] font-normal">Separate Wrap</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 7. WATER MANAGEMENT (SKY BLUE #0284C7) ================= */}
        {theme.id === 'water' && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-sky-900">{t('water.status')}</span>
                <Droplets size={16} className="text-sky-600" />
              </div>
              <p className="text-xs text-sky-800">{t('water.status_available')}</p>
              <button
                onClick={() => setShowComplaintModal(true)}
                className="w-full mt-3 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold text-xs shadow-md"
              >
                {t('water.report_leakage')}
              </button>
            </div>
          </div>
        )}

        {/* ================= 8. FLOOD MANAGEMENT (AMBER #D97706) ================= */}
        {theme.id === 'flood' && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-900">{t('flood.current_risk')}</span>
                <CloudRain size={16} className="text-amber-600" />
              </div>
              <p className="text-xs text-amber-900 font-semibold">{t('flood.risk_moderate')}</p>
              <p className="text-[10px] text-amber-800 mt-1">
                Monitored by Chennai Disaster Coordination & Semmancherry Ward 197.
              </p>
              <button
                onClick={() => setShowComplaintModal(true)}
                className="w-full mt-3 py-2.5 rounded-xl bg-[#D97706] text-white font-bold text-xs shadow-md"
              >
                {t('flood.report_waterlogging')}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200">
              <h5 className="text-xs font-bold text-slate-800 mb-1">{t('flood.shelter_locations')}</h5>
              <p className="text-xs text-slate-600">Govt Higher Secondary School, Tsunami Nagar (Capacity: 450 beds)</p>
            </div>
          </div>
        )}

        {/* ================= 9. LOCAL BUSINESS HUB (#9333EA) ================= */}
        {theme.id === 'business' && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200">
              <h5 className="text-xs font-bold text-purple-900">Support Neighborhood Shops</h5>
              <p className="text-xs text-purple-700 mt-0.5">Explore 42 registered local groceries, hardware and pharmacies.</p>
            </div>
          </div>
        )}

        {/* ================= 10. COMMUNITY CONNECT (INDIGO #4F46E5) ================= */}
        {theme.id === 'community' && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
              <span className="text-xs font-bold text-indigo-900">{t('community.announcements')}</span>
              <p className="text-xs text-indigo-800 mt-1">
                Ward Grama Sabha consultation meeting scheduled for this Saturday 10:00 AM at Community Hall.
              </p>
            </div>
          </div>
        )}

        {/* ================= 11. AI COMMUNITY ASSISTANT (SLATE #475569) ================= */}
        {theme.id === 'assistant' && (
          <div className="space-y-3 flex flex-col h-[420px]">
            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {[
                t('assistant.prompt_report'),
                t('assistant.prompt_job'),
                t('assistant.prompt_schemes'),
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[10px] font-semibold whitespace-nowrap hover:bg-slate-300"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto space-y-2.5 p-3 rounded-2xl bg-white border border-slate-200">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-slate-100 text-slate-800 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="text-[10px] text-slate-400 italic">AI Guide is typing...</div>
              )}
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t('assistant.input_placeholder')}
                className="flex-1 bg-white border border-slate-200 px-3.5 py-2.5 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500"
              />
              <button
                onClick={() => handleSendMessage()}
                className="p-2.5 rounded-2xl bg-[#475569] text-white hover:bg-slate-800 active:scale-95 transition-all shadow-md"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
