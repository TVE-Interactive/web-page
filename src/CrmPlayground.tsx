import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageSquare, 
  HardDrive, 
  TrendingUp, 
  Plus, 
  Search, 
  Send, 
  UploadCloud, 
  Trash2, 
  ArrowLeft, 
  Activity,
  Terminal,
  FileText,
  Building,
  Database,
  CloudLightning,
  Home,
  Menu,
  X
} from 'lucide-react';

interface CrmPlaygroundProps {
  onBack: () => void;
}

interface PropertyListing {
  id: string;
  address: string;
  price: number;
  status: 'For Sale' | 'Under Contract' | 'Sold';
  beds: number;
  baths: number;
  imageUrl: string;
  type: string;
}

interface BuyerLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  budget: number;
  targetProperty: string;
  status: 'New Lead' | 'Viewing Scheduled' | 'Offer Submitted' | 'Closed';
}

interface MailMsg {
  id: string;
  sender: string;
  email: string;
  subject: string;
  time: string;
  replies: { author: 'client' | 'user'; text: string; time: string }[];
  read: boolean;
}

interface VaultFile {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  bucketPath: string;
}

const defaultProperties: PropertyListing[] = [
  {
    id: 'prop-1',
    address: '742 Mercer St, SoHo',
    price: 2450000,
    status: 'For Sale',
    beds: 3,
    baths: 2.5,
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=400',
    type: 'Penthouse Loft'
  },
  {
    id: 'prop-2',
    address: '188 Pinecrest Rd, Beverly Hills',
    price: 4800000,
    status: 'Under Contract',
    beds: 5,
    baths: 6.0,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400',
    type: 'Luxury Villa'
  },
  {
    id: 'prop-3',
    address: '88 Ocean Dr, Miami Beach',
    price: 3200000,
    status: 'Sold',
    beds: 4,
    baths: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=400',
    type: 'Beach Condominium'
  }
];

const defaultLeads: BuyerLead[] = [
  { id: 'lead-1', name: 'Sarah Jenkins', phone: '(212) 555-0198', email: 'sarah@vertex.io', budget: 2500000, targetProperty: '742 Mercer St, SoHo', status: 'Viewing Scheduled' },
  { id: 'lead-2', name: 'David Miller', phone: '(310) 555-8812', email: 'd.miller@apex.com', budget: 5000000, targetProperty: '188 Pinecrest Rd, Beverly Hills', status: 'Offer Submitted' },
  { id: 'lead-3', name: 'Elena Rostova', phone: '(305) 555-2415', email: 'elena@miragesoft.ru', budget: 3500000, targetProperty: '88 Ocean Dr, Miami Beach', status: 'Closed' }
];

const defaultMail: MailMsg[] = [
  {
    id: 'msg-1',
    sender: 'Sarah Jenkins',
    email: 'sarah@vertex.io',
    subject: 'Request for walkthrough of 742 Mercer St Loft',
    time: '12m ago',
    read: false,
    replies: [
      { author: 'client', text: 'Hi Agent Tony, we saw the SoHo penthouse listing. We are ready with bank pre-approvals. Can we schedule an in-person walkthrough this Thursday afternoon?', time: '12m ago' }
    ]
  },
  {
    id: 'msg-2',
    sender: 'David Miller',
    email: 'd.miller@apex.com',
    subject: 'Contingency inquiry on Beverly Hills Villa',
    time: '3h ago',
    read: true,
    replies: [
      { author: 'client', text: 'Hi, does the seller of 188 Pinecrest accept financing contingency plans? Our team wants to place an offer today.', time: '3h ago' }
    ]
  }
];

const defaultFiles: VaultFile[] = [
  { id: 'f-1', name: 'Mercer_Loft_Floorplans.pdf', size: '3.1 MB', uploadedAt: 'Yesterday', bucketPath: 'haven-realty.appspot.com/assets/floorplans/Mercer_Loft_Floorplans.pdf' },
  { id: 'f-2', name: 'Pinecrest_Lease_Agreement.pdf', size: '1.8 MB', uploadedAt: 'July 9, 2026', bucketPath: 'haven-realty.appspot.com/contracts/Pinecrest_Lease_Agreement.pdf' }
];

export default function CrmPlayground({ onBack }: CrmPlaygroundProps) {
  // Onboarding / Account setup states
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [workspace, setWorkspace] = useState({ agentName: '', office: 'SoHo NYC Branch', licenseId: 'RE-99214', syncFrequency: 'Real-Time stream' });

  // Boot Terminal Simulation States
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [activeLogIndex, setActiveLogIndex] = useState(0);

  // Main UI States
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'leads' | 'inbox' | 'vault'>('overview');
  const [properties, setProperties] = useState<PropertyListing[]>(defaultProperties);
  const [leads, setLeads] = useState<BuyerLead[]>(defaultLeads);
  const [inbox, setInbox] = useState<MailMsg[]>(defaultMail);
  const [selectedMailId, setSelectedMailId] = useState<string>('msg-1');
  const [files, setFiles] = useState<VaultFile[]>(defaultFiles);

  // Database JSON Sync flash trigger
  const [isDbFlashing, setIsDbFlashing] = useState(false);

  // Chart Hover Node State
  const [hoveredChartNode, setHoveredChartNode] = useState<{ month: string; value: number } | null>(null);

  // Mobile menu visibility toggle state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Filters & Dialog Modals
  const [propertySearch, setPropertySearch] = useState('');
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [newProperty, setNewProperty] = useState({ address: '', price: 0, beds: 2, baths: 2, type: 'Penthouse Loft', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=400' });

  // Reply Simulator States
  const [replyText, setReplyText] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);

  // File Upload Simulator States
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadStage, setUploadStage] = useState('');
  const [simulatedFileName, setSimulatedFileName] = useState('');

  // Firebase simulated logs
  const firebaseLogs = [
    'CONNECTING TO HAVEN-REALTY-PROD... SUCCESS',
    'INIT FIREBASE FIRESTORE LISTENERS...',
    'db.ref("/properties") ... SUBSCRIPTION ACTIVE',
    'db.ref("/leads") ... SUBSCRIPTION ACTIVE',
    'db.ref("/communications") ... SUBSCRIPTION ACTIVE',
    'firebase.storage().ref() ... BUCKET LOCKED AND READY',
    '-------------------------------------------------------',
    'FIREBASE SECURITY RULES: ALLOW READ, WRITE IF AUTHORIZED.',
    'PROMPT: ENTER REGISTERED LICENSE ID TO INITIALIZE COMMAND PORTAL.'
  ];

  // Simulating terminal log loading during onboarding
  useEffect(() => {
    if (isOnboarded) return;
    if (activeLogIndex < firebaseLogs.length) {
      const timer = setTimeout(() => {
        setBootLogs(prev => [...prev, firebaseLogs[activeLogIndex]]);
        setActiveLogIndex(prev => prev + 1);
      }, 300 + Math.random() * 300);
      return () => clearTimeout(timer);
    }
  }, [activeLogIndex, isOnboarded]);

  // Flash DB view when state changes
  const triggerDbFlash = () => {
    setIsDbFlashing(true);
    setTimeout(() => setIsDbFlashing(false), 600);
  };

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (workspace.agentName.trim() && workspace.licenseId.trim()) {
      setIsOnboarded(true);
    }
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProperty.address.trim() && newProperty.price > 0) {
      const added: PropertyListing = {
        id: 'prop-' + Math.random().toString(36).substr(2, 9),
        address: newProperty.address,
        price: Number(newProperty.price),
        status: 'For Sale',
        beds: Number(newProperty.beds),
        baths: Number(newProperty.baths),
        type: newProperty.type,
        imageUrl: newProperty.imageUrl
      };
      setProperties(prev => [added, ...prev]);
      setShowAddPropertyModal(false);
      setNewProperty({ address: '', price: 0, beds: 2, baths: 2, type: 'Penthouse Loft', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=400' });
      triggerDbFlash();
    }
  };

  const handlePropertyStatusChange = (propertyId: string, nextStatus: 'For Sale' | 'Under Contract' | 'Sold') => {
    setProperties(prev => prev.map(p => p.id === propertyId ? { ...p, status: nextStatus } : p));
    triggerDbFlash();
  };

  const handleLeadStatusChange = (leadId: string, nextStatus: any) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: nextStatus } : l));
    triggerDbFlash();
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isSendingReply) return;

    setIsSendingReply(true);
    const sentText = replyText;
    setReplyText('');
    triggerDbFlash();

    // Add user's reply
    setInbox(prev => prev.map(m => {
      if (m.id === selectedMailId) {
        return {
          ...m,
          replies: [...m.replies, { author: 'user', text: sentText, time: 'Just now' }]
        };
      }
      return m;
    }));

    // Trigger simulated client response after 2 seconds
    setTimeout(() => {
      setIsSendingReply(false);
      triggerDbFlash();
      setInbox(prev => prev.map(m => {
        if (m.id === selectedMailId) {
          return {
            ...m,
            replies: [
              ...m.replies,
              { 
                author: 'client', 
                text: `Sounds perfect. Send over the final lease PDF or contract floorplans in the File Vault. Syncing confirmed via Firestore.`, 
                time: 'Just now' 
              }
            ]
          };
        }
        return m;
      }));
    }, 2000);
  };

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSimulatedFileName(file.name);
    setUploadProgress(0);
    setUploadStage('Initiating connection to bucket haven-realty.appspot.com...');

    let progressVal = 0;
    const interval = setInterval(() => {
      progressVal += 10;
      setUploadProgress(progressVal);

      if (progressVal === 30) {
        setUploadStage('Uploading binary streams...');
      } else if (progressVal === 60) {
        setUploadStage('Verifying MD5 checksum tokens...');
      } else if (progressVal === 80) {
        setUploadStage('Writing metadata headers...');
      } else if (progressVal >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const addedFile: VaultFile = {
            id: 'f-' + Math.random().toString(36).substr(2, 9),
            name: file.name,
            size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            uploadedAt: 'Just now',
            bucketPath: `haven-realty.appspot.com/contracts/${file.name}`
          };
          setFiles(prev => [addedFile, ...prev]);
          setUploadProgress(null);
          setUploadStage('');
          setSimulatedFileName('');
          triggerDbFlash();
        }, 400);
      }
    }, 200);
  };

  const handleDeleteFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    triggerDbFlash();
  };

  // SVG Chart: Closed transaction sales volume in Millions USD
  const salesVolumeChart = [
    { month: 'Jan', value: 1.2 },
    { month: 'Feb', value: 2.8 },
    { month: 'Mar', value: 2.4 },
    { month: 'Apr', value: 4.8 },
    { month: 'May', value: 5.6 },
    { month: 'Jun', value: 8.4 },
    { month: 'Jul', value: 10.2 }
  ];

  // Helper to compile state into clean formatted JSON for the live feed display
  const compileLiveDbJson = () => {
    return JSON.stringify({
      firebase_configuration: {
        databaseURL: "https://haven-realty-prod.firebaseio.com",
        storageBucket: "haven-realty.appspot.com",
        connectionState: "CONNECTED",
        agentInfo: {
          name: workspace.agentName,
          branch: workspace.office,
          license: workspace.licenseId
        }
      },
      collections: {
        properties: properties.map(p => ({
          address: p.address,
          price: p.price,
          status: p.status,
          type: p.type
        })),
        leads: leads.map(l => ({
          name: l.name,
          budget: l.budget,
          target: l.targetProperty,
          status: l.status
        })),
        communications: inbox.map(i => ({
          client: i.sender,
          subject: i.subject,
          replyCount: i.replies.length
        })),
        storage: files.map(f => ({
          filename: f.name,
          bucketRef: f.bucketPath
        }))
      }
    }, null, 2);
  };

  const getActiveMail = () => {
    return inbox.find(m => m.id === selectedMailId) || inbox[0];
  };

  const activeMail = getActiveMail();

  return (
    <div style={{
      backgroundColor: '#07090b',
      color: '#cdd3da',
      fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
      minHeight: '100vh',
      position: 'relative',
      boxSizing: 'border-box'
    }}>
      {/* PREVIEW CONTROL TOP BAR */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '40px',
        backgroundColor: '#0d131a',
        color: '#6e7a8a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 1002,
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '2px',
        borderBottom: '1px solid #161e27',
        boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Mobile Burger Toggle (only shows on screens <= 768px when onboarded) */}
          {isOnboarded && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="crm-mobile-burger-btn"
              style={{
                background: 'none',
                border: 'none',
                color: '#cdd3da',
                cursor: 'pointer',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px'
              }}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
          <span className="hide-on-mobile-labels">DESIGN PREVIEW • HAVEN REAL ESTATE PORTAL (FIREBASE SIMULATION)</span>
          <span className="show-on-mobile-labels-inline" style={{ display: 'none' }}>HAVEN REAL ESTATE PORTAL</span>
        </div>
        <button
          onClick={onBack}
          style={{
            background: '#2563eb',
            color: '#FFFFFF',
            border: 'none',
            padding: '4px 14px',
            cursor: 'pointer',
            fontSize: '10px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            letterSpacing: '1px',
            borderRadius: '4px',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
        >
          <ArrowLeft size={10} />
          <span className="hide-on-mobile-labels">PORTFOLIO HOME</span>
        </button>
      </div>

      {/* MOBILE DRAWER NAVIGATION MENU */}
      {isOnboarded && isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '40px',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: '#0c1014',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '30px 24px',
          boxSizing: 'border-box',
          animation: 'slideDown 0.2s ease-out'
        }} className="crm-mobile-drawer">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '700', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Home size={16} style={{ color: '#2563eb' }} />
                <span>HAVEN PORTAL</span>
              </div>
              <div style={{ fontSize: '10px', color: '#06b6d4', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {workspace.office}
              </div>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { id: 'overview', label: 'Console Overview', icon: Activity },
                { id: 'properties', label: 'Properties Catalog', icon: Building },
                { id: 'leads', label: 'Buyer Leads', icon: Users },
                { id: 'inbox', label: 'Client Messages', icon: MessageSquare },
                { id: 'vault', label: 'Vault (Floorplans)', icon: HardDrive }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      width: '100%',
                      background: activeTab === item.id ? 'rgba(37, 99, 235, 0.1)' : 'none',
                      color: activeTab === item.id ? '#3b82f6' : '#94a3b8',
                      border: 'none',
                      padding: '14px 18px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: activeTab === item.id ? '600' : '500',
                      textAlign: 'left',
                      borderLeft: activeTab === item.id ? '4px solid #3b82f6' : '4px solid transparent'
                    }}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid #1a222d', paddingTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              <span style={{ fontWeight: '700', color: '#ffffff' }}>FIREBASE: CONNECTED</span>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                backgroundColor: '#2563eb',
                color: '#FFFFFF',
                borderRadius: '4px',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '12px'
              }}>
                {workspace.agentName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#FFFFFF' }}>{workspace.agentName}</div>
                <div style={{ fontSize: '10px', color: '#64748b' }}>License: {workspace.licenseId}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1. ONBOARDING SIGNUP VIEW (Split Boot Terminal Visual) */}
      {!isOnboarded ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          minHeight: '100vh',
          paddingTop: '40px',
          boxSizing: 'border-box'
        }} className="crm-onboarding-split">
          
          {/* Left Side: Simulated Firebase Dev Console */}
          <div style={{
            backgroundColor: '#030507',
            padding: '60px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontFamily: 'monospace',
            color: '#06b6d4',
            borderRight: '1px solid #161e27',
            boxSizing: 'border-box'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px' }}>
                <Terminal size={20} style={{ color: '#06b6d4' }} />
                <span style={{ fontWeight: '700', fontSize: '13px', letterSpacing: '1px', color: '#f8fafc' }}>FIREBASE_LISTENERS_LOG</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', lineHeight: '1.6' }}>
                {bootLogs.map((log, idx) => (
                  <div key={idx} style={{ color: log.includes('WARNING') ? '#e11d48' : log.includes('SUCCESS') || log.includes('ACTIVE') ? '#10b981' : '#06b6d4' }}>
                    {log}
                  </div>
                ))}
                {activeLogIndex < firebaseLogs.length && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                    <span>&gt; Connecting socket node stream</span>
                    <span className="terminal-cursor" />
                  </div>
                )}
              </div>
            </div>

            <div style={{ fontSize: '10px', color: '#475569', borderTop: '1px solid #161e27', paddingTop: '20px' }}>
              FIREBASE COMMAND TERMINAL INSTRUCTOR GRAPHIC
            </div>
          </div>

          {/* Right Side: Account Setup Card */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            boxSizing: 'border-box',
            backgroundColor: '#07090b'
          }}>
            <div style={{
              width: '100%',
              maxWidth: '400px',
              backgroundColor: '#0c1014',
              border: '1px solid #1a222d',
              borderRadius: '12px',
              padding: '36px',
              boxSizing: 'border-box',
              boxShadow: '0 20px 45px rgba(0,0,0,0.5)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  color: '#3b82f6',
                  borderRadius: '12px',
                  width: '48px',
                  height: '48px',
                  marginBottom: '16px',
                  boxShadow: '0 0 15px rgba(59, 130, 246, 0.15)'
                }}>
                  <Home size={24} />
                </div>
                <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 8px 0', letterSpacing: '1px', color: '#ffffff' }}>Haven Agency</h2>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Create simulated real estate profile</p>
              </div>

              <form onSubmit={handleOnboardSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '1px', marginBottom: '6px' }}>Agent Full Name</label>
                  <input required type="text" placeholder="e.g. Tony V. Evans" value={workspace.agentName} onChange={(e) => setWorkspace({ ...workspace, agentName: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '12px', borderRadius: '6px', outline: 'none', fontSize: '13px' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '1px', marginBottom: '6px' }}>License Identifier</label>
                  <input required type="text" placeholder="e.g. RE-99214" value={workspace.licenseId} onChange={(e) => setWorkspace({ ...workspace, licenseId: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '12px', borderRadius: '6px', outline: 'none', fontSize: '13px' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '1px', marginBottom: '6px' }}>Office Branch</label>
                  <select value={workspace.office} onChange={(e) => setWorkspace({ ...workspace, office: e.target.value })} style={{ width: '100%', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '12px', borderRadius: '6px', outline: 'none', fontSize: '13px', cursor: 'pointer' }}>
                    <option>SoHo NYC Branch</option>
                    <option>Beverly Hills Branch</option>
                    <option>Miami Beach Branch</option>
                    <option>Chicago Loop Branch</option>
                  </select>
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#2563eb',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '14px 0',
                    fontWeight: '600',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    borderRadius: '6px',
                    marginTop: '10px',
                    transition: 'background-color 0.2s',
                    boxShadow: '0 4px 15px rgba(37, 99, 235, 0.2)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
                >
                  Boot command center
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        /* 2. MAIN DASHBOARD WORKSPACE LAYOUT (Side-by-side with Live JSON Database Stream) */
        <div style={{
          display: 'flex',
          minHeight: '100vh',
          paddingTop: '40px',
          boxSizing: 'border-box'
        }}>
          {/* SIDEBAR NAVIGATION */}
          <aside style={{
            width: '240px',
            backgroundColor: '#0c1014',
            borderRight: '1px solid #1a222d',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box'
          }} className="crm-sidebar">
            <div>
              {/* Workspace Header Info */}
              <div style={{ padding: '24px 20px', borderBottom: '1px solid #1a222d' }}>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                  <Home size={16} style={{ color: '#2563eb' }} />
                  <span>HAVEN PORTAL</span>
                </div>
                <div style={{ fontSize: '10px', color: '#06b6d4', marginTop: '6px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>
                  {workspace.office}
                </div>
              </div>

              {/* Navigation Menu */}
              <nav style={{ padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {[
                  { id: 'overview', label: 'Console Overview', icon: Activity },
                  { id: 'properties', label: 'Properties Catalog', icon: Building },
                  { id: 'leads', label: 'Buyer Leads', icon: Users },
                  { id: 'inbox', label: 'Client Messages', icon: MessageSquare },
                  { id: 'vault', label: 'Vault (Floorplans)', icon: HardDrive }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id as any)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        width: '100%',
                        background: activeTab === item.id ? 'rgba(37, 99, 235, 0.1)' : 'none',
                        color: activeTab === item.id ? '#3b82f6' : '#94a3b8',
                        border: 'none',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: activeTab === item.id ? '600' : '500',
                        textAlign: 'left',
                        transition: 'all 0.2s ease',
                        borderLeft: activeTab === item.id ? '3px solid #3b82f6' : '3px solid transparent'
                      }}
                    >
                      <Icon size={15} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Simulated Live Firebase Connection Hub Indicator */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid #1a222d', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                <span className="live-status-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }} />
                <span style={{ fontWeight: '700', color: '#ffffff', letterSpacing: '0.5px' }}>FIREBASE: CONNECTED</span>
              </div>
              <div style={{ fontSize: '9px', color: '#64748b', fontFamily: 'monospace' }}>
                latency: 14ms <br />
                project: haven-realty-prod
              </div>
            </div>

            {/* Sidebar footer user signature */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid #1a222d', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{
                backgroundColor: '#2563eb',
                color: '#FFFFFF',
                borderRadius: '4px',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '11px'
              }}>
                {workspace.agentName.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#FFFFFF', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{workspace.agentName}</div>
                <div style={{ fontSize: '9px', color: '#64748b' }}>License: {workspace.licenseId}</div>
              </div>
            </div>
          </aside>

          {/* MAIN PAGE DIAGNOSTICS & ACTIVE TAB SPLIT CANVAS */}
          <div style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 340px', // Right column has the live JSON feed
            boxSizing: 'border-box'
          }} className="crm-double-panel-grid">
            
            {/* Left Column: Tab Views */}
            <main style={{
              padding: '30px',
              boxSizing: 'border-box',
              overflowY: 'auto',
              height: 'calc(100vh - 40px)',
              borderRight: '1px solid #1a222d'
            }}>
              {/* Educational Header Badge explaining Firebase usage */}
              <div style={{
                backgroundColor: 'rgba(37, 99, 235, 0.08)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                borderRadius: '6px',
                padding: '12px 18px',
                marginBottom: '24px',
                fontSize: '12px',
                lineHeight: '1.5',
                color: '#93c5fd',
                display: 'flex',
                gap: '10px',
                alignItems: 'start'
              }}>
                <Database size={16} style={{ color: '#60a5fa', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Firebase Database Simulator:</strong> This dashboard mimics a live <strong>Cloud Firestore</strong> and <strong>Firebase Storage</strong> setup. Creating properties, editing budget statuses, or uploading files triggers mutations in the database, syncing the state instantly in the live JSON feed on the right.
                </div>
              </div>

              {/* VIEW A: CONSOLE OVERVIEW */}
              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 4px 0' }}>Haven Command Console</h2>
                    <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>db.ref("/analytics")</span>
                  </div>

                  {/* Diagnostic Cards */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    {[
                      { label: 'Active Properties', value: properties.length, sub: 'For Sale: ' + properties.filter(p => p.status === 'For Sale').length, icon: Building, color: '#3B82F6' },
                      { label: 'Closed Sales Volume', value: '$' + (salesVolumeChart[salesVolumeChart.length - 1].value * 1000000).toLocaleString(), sub: 'Target: $12M closed volume', icon: TrendingUp, color: '#10B981' },
                      { label: 'Pipeline Contacts', value: leads.length, sub: 'Hot leads: ' + leads.filter(l => l.status === 'Viewing Scheduled' || l.status === 'Offer Submitted').length, icon: Users, color: '#8B5CF6' },
                      { label: 'Storage Allocated', value: files.length + ' documents', sub: 'Floorplans & Leases PDF', icon: HardDrive, color: '#F59E0B' }
                    ].map((metric, idx) => {
                      const Icon = metric.icon;
                      return (
                        <div key={idx} style={{ backgroundColor: '#0c1014', border: '1px solid #1a222d', borderRadius: '8px', padding: '20px', boxSizing: 'border-box' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{metric.label}</span>
                            <Icon size={14} style={{ color: metric.color }} />
                          </div>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>{metric.value}</div>
                          <div style={{ fontSize: '10px', color: '#64748b' }}>{metric.sub}</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* SVG Chart: Closed transaction sales volume in Millions USD */}
                  <div style={{
                    backgroundColor: '#0c1014',
                    border: '1px solid #1a222d',
                    borderRadius: '8px',
                    padding: '24px',
                    boxSizing: 'border-box'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#FFFFFF', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={14} style={{ color: '#10b981' }} />
                        <span>Closed Transaction Sales Volume (Millions USD)</span>
                      </h3>
                    </div>

                    <div style={{ position: 'relative' }}>
                      <svg viewBox="0 0 700 160" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
                        <defs>
                          <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>

                        {/* Grid lines */}
                        <line x1="0" y1="20" x2="700" y2="20" stroke="#161f2b" strokeDasharray="3 3" />
                        <line x1="0" y1="70" x2="700" y2="70" stroke="#161f2b" strokeDasharray="3 3" />
                        <line x1="0" y1="120" x2="700" y2="120" stroke="#161f2b" strokeDasharray="3 3" />

                        {/* Area Fill */}
                        <path
                          d="M0 140 L100 120 L200 125 L300 90 L400 80 L500 45 L600 20 L700 20 L700 140 Z"
                          fill="url(#sales-fill)"
                        />

                        {/* Stroke Line */}
                        <path
                          d="M0 140 L100 120 L200 125 L300 90 L400 80 L500 45 L600 20 L700 20"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Dots */}
                        {salesVolumeChart.map((node, idx) => {
                          const x = idx * 116;
                          // Map values from 1.2M to 10.2M to ranges 140-20
                          const y = 140 - ((node.value - 1.2) / 9) * 120;
                          const isHovered = hoveredChartNode?.month === node.month;

                          return (
                            <g key={idx} cursor="pointer"
                               onMouseEnter={() => setHoveredChartNode(node)}
                               onMouseLeave={() => setHoveredChartNode(null)}>
                              <circle
                                cx={x}
                                cy={y}
                                r={isHovered ? 8 : 4.5}
                                fill={isHovered ? '#06b6d4' : '#10b981'}
                                stroke="#ffffff"
                                strokeWidth={isHovered ? 2 : 1}
                                style={{ transition: 'all 0.15s ease' }}
                              />
                            </g>
                          );
                        })}
                      </svg>

                      {/* Info tooltip */}
                      {hoveredChartNode && (
                        <div style={{
                          position: 'absolute',
                          top: '10px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          backgroundColor: '#161e27',
                          border: '1px solid #10b981',
                          padding: '6px 14px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          display: 'flex',
                          gap: '12px',
                          boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
                          animation: 'fadeIn 0.2s ease'
                        }}>
                          <span>Month: <strong>{hoveredChartNode.month}</strong></span>
                          <span style={{ color: '#10b981' }}>Sales Volume: <strong>${hoveredChartNode.value}M</strong></span>
                        </div>
                      )}
                    </div>

                    {/* X Axis Labels */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '10px', color: '#64748b', padding: '0 4px', fontWeight: '600' }}>
                      {salesVolumeChart.map((d) => <span key={d.month}>{d.month}</span>)}
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW B: PROPERTIES CATALOG */}
              {activeTab === 'properties' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 4px 0' }}>Properties Catalog</h2>
                      <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>db.ref("/properties")</span>
                    </div>
                    <button
                      onClick={() => setShowAddPropertyModal(true)}
                      style={{
                        backgroundColor: '#2563eb',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: '600',
                        letterSpacing: '1px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Plus size={14} />
                      <span>NEW LISTING</span>
                    </button>
                  </div>

                  {/* Property Search input */}
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    backgroundColor: '#0c1014',
                    border: '1px solid #1a222d',
                    borderRadius: '6px',
                    padding: '10px 16px',
                    boxSizing: 'border-box'
                  }}>
                    <Search size={14} style={{ color: '#94a3b8', alignSelf: 'center' }} />
                    <input
                      type="text"
                      placeholder="Search property index by address or type..."
                      value={propertySearch}
                      onChange={(e) => setPropertySearch(e.target.value)}
                      style={{
                        flex: 1,
                        backgroundColor: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: '#f8fafc',
                        fontSize: '13px'
                      }}
                    />
                  </div>

                  {/* Listings Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
                    {properties
                      .filter(p => 
                        p.address.toLowerCase().includes(propertySearch.toLowerCase()) ||
                        p.type.toLowerCase().includes(propertySearch.toLowerCase())
                      )
                      .map((p) => (
                        <div key={p.id} style={{
                          backgroundColor: '#0c1014',
                          border: '1px solid #1a222d',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column'
                        }}>
                          {/* Image */}
                          <div style={{ height: '140px', position: 'relative', overflow: 'hidden' }}>
                            <img src={p.imageUrl} alt={p.address} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <span style={{
                              position: 'absolute',
                              top: '12px',
                              right: '12px',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '9px',
                              fontWeight: '700',
                              textTransform: 'uppercase',
                              backgroundColor: p.status === 'For Sale' ? '#2563eb' : p.status === 'Under Contract' ? '#F59E0B' : '#10B981',
                              color: '#ffffff'
                            }}>{p.status}</span>
                          </div>

                          {/* Data info */}
                          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, justifyContent: 'space-between' }}>
                            <div>
                              <div style={{ fontSize: '11px', color: '#06b6d4', fontWeight: '600', textTransform: 'uppercase' }}>{p.type}</div>
                              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#ffffff', margin: '4px 0 6px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.address}</h4>
                              <div style={{ fontSize: '12px', color: '#94a3b8' }}>{p.beds} Beds • {p.baths} Baths</div>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #161e27', paddingTop: '10px', marginTop: '6px' }}>
                              <span style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff' }}>${p.price.toLocaleString()}</span>
                              
                              <select
                                value={p.status}
                                onChange={(e) => handlePropertyStatusChange(p.id, e.target.value as any)}
                                style={{
                                  backgroundColor: '#050709',
                                  color: '#e2e8f0',
                                  border: '1px solid #1a222d',
                                  borderRadius: '4px',
                                  padding: '4px 8px',
                                  fontSize: '11px',
                                  outline: 'none',
                                  cursor: 'pointer'
                                }}
                              >
                                <option>For Sale</option>
                                <option>Under Contract</option>
                                <option>Sold</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>

                  {/* Add Property Modal */}
                  {showAddPropertyModal && (
                    <div style={{
                      position: 'fixed',
                      inset: 0,
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      backdropFilter: 'blur(5px)',
                      zIndex: 2000,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '24px'
                    }}>
                      <div style={{
                        backgroundColor: '#0c1014',
                        border: '1px solid #1a222d',
                        borderRadius: '10px',
                        padding: '28px',
                        width: '100%',
                        maxWidth: '420px',
                        boxSizing: 'border-box'
                      }}>
                        <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginBottom: '20px' }}>Add Property Listing</h3>
                        <form onSubmit={handleAddProperty} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px' }}>Property Address</label>
                            <input required type="text" placeholder="e.g. 55 Mercer St, Apt 4B" value={newProperty.address} onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '10px', borderRadius: '4px', outline: 'none' }} />
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div>
                              <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px' }}>List Price ($)</label>
                              <input required type="number" placeholder="e.g. 1200000" value={newProperty.price || ''} onChange={(e) => setNewProperty({ ...newProperty, price: Number(e.target.value) })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '10px', borderRadius: '4px', outline: 'none' }} />
                            </div>
                            <div>
                              <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px' }}>Property Type</label>
                              <select value={newProperty.type} onChange={(e) => setNewProperty({ ...newProperty, type: e.target.value })} style={{ width: '100%', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '10px', borderRadius: '4px', outline: 'none', cursor: 'pointer' }}>
                                <option>Penthouse Loft</option>
                                <option>Luxury Villa</option>
                                <option>Beach Condominium</option>
                                <option>Suburban House</option>
                              </select>
                            </div>
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div>
                              <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px' }}>Beds</label>
                              <input type="number" value={newProperty.beds} onChange={(e) => setNewProperty({ ...newProperty, beds: Number(e.target.value) })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '10px', borderRadius: '4px', outline: 'none' }} />
                            </div>
                            <div>
                              <label style={{ display: 'block', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px' }}>Baths</label>
                              <input type="number" step="0.5" value={newProperty.baths} onChange={(e) => setNewProperty({ ...newProperty, baths: Number(e.target.value) })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #1a222d', backgroundColor: '#050709', color: '#f8fafc', padding: '10px', borderRadius: '4px', outline: 'none' }} />
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                            <button type="submit" style={{ flex: 1, backgroundColor: '#2563eb', color: '#FFFFFF', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>SAVE</button>
                            <button type="button" onClick={() => setShowAddPropertyModal(false)} style={{ flex: 1, backgroundColor: 'transparent', border: '1px solid #1a222d', color: '#cdd3da', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>CANCEL</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW C: BUYER LEADS */}
              {activeTab === 'leads' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 4px 0' }}>Buyer Leads Pipeline</h2>
                    <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>db.ref("/leads")</span>
                  </div>

                  <div style={{
                    backgroundColor: '#0c1014',
                    border: '1px solid #1a222d',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                  }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid #1a222d', color: '#94a3b8', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px' }}>
                          <th style={{ padding: '16px 20px' }}>Buyer</th>
                          <th style={{ padding: '16px 20px' }}>Target Property</th>
                          <th style={{ padding: '16px 20px' }}>Budget</th>
                          <th style={{ padding: '16px 20px' }}>Pipeline Status</th>
                          <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((l) => (
                          <tr key={l.id} style={{ borderBottom: '1px solid #1a222d' }}>
                            <td style={{ padding: '16px 20px' }}>
                              <div style={{ fontWeight: '600', color: '#FFFFFF' }}>{l.name}</div>
                              <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>{l.phone}</div>
                            </td>
                            <td style={{ padding: '16px 20px', fontWeight: '500' }}>{l.targetProperty}</td>
                            <td style={{ padding: '16px 20px', color: '#10B981', fontWeight: '700' }}>${l.budget.toLocaleString()}</td>
                            <td style={{ padding: '16px 20px' }}>
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '4px 10px',
                                borderRadius: '4px',
                                fontSize: '10px',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                backgroundColor: l.status === 'Closed' ? 'rgba(16, 185, 129, 0.1)' : l.status === 'Offer Submitted' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                color: l.status === 'Closed' ? '#10B981' : l.status === 'Offer Submitted' ? '#a855f7' : '#3B82F6'
                              }}>
                                <span style={{
                                  width: '5px',
                                  height: '5px',
                                  borderRadius: '50%',
                                  backgroundColor: l.status === 'Closed' ? '#10B981' : l.status === 'Offer Submitted' ? '#a855f7' : '#3B82F6'
                                }} />
                                <span>{l.status}</span>
                              </span>
                            </td>
                            <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                              <select
                                value={l.status}
                                onChange={(e) => handleLeadStatusChange(l.id, e.target.value as any)}
                                style={{
                                  backgroundColor: '#050709',
                                  color: '#e2e8f0',
                                  border: '1px solid #1a222d',
                                  borderRadius: '4px',
                                  padding: '4px 8px',
                                  fontSize: '11px',
                                  outline: 'none',
                                  cursor: 'pointer'
                                }}
                              >
                                <option>New Lead</option>
                                <option>Viewing Scheduled</option>
                                <option>Offer Submitted</option>
                                <option>Closed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* VIEW D: CLIENT MESSAGES */}
              {activeTab === 'inbox' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 4px 0' }}>Client Communications</h2>
                    <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>db.ref("/communications")</span>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '280px 1fr',
                    backgroundColor: '#0c1014',
                    border: '1px solid #1a222d',
                    borderRadius: '8px',
                    height: '500px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                  }} className="crm-mail-grid">
                    {/* Left List */}
                    <div style={{ borderRight: '1px solid #1a222d', overflowY: 'auto' }}>
                      {inbox.map((msg) => (
                        <div
                          key={msg.id}
                          onClick={() => {
                            setSelectedMailId(msg.id);
                            setInbox(prev => prev.map(m => m.id === msg.id ? { ...m, read: true } : m));
                          }}
                          style={{
                            padding: '16px 20px',
                            borderBottom: '1px solid #1a222d',
                            cursor: 'pointer',
                            backgroundColor: selectedMailId === msg.id ? 'rgba(37,99,235,0.06)' : 'transparent',
                            borderLeft: selectedMailId === msg.id ? '3px solid #3b82f6' : '3px solid transparent',
                            transition: 'background-color 0.2s'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                            <span style={{ fontWeight: msg.read ? '600' : '700', color: msg.read ? '#cdd3da' : '#ffffff', fontSize: '12px' }}>{msg.sender}</span>
                            <span style={{ fontSize: '9px', color: '#64748b' }}>{msg.time}</span>
                          </div>
                          <div style={{ fontSize: '11px', color: msg.read ? '#64748b' : '#cdd3da', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{msg.subject}</div>
                        </div>
                      ))}
                    </div>

                    {/* Right Message Thread */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#050709', height: '100%' }}>
                      <div style={{ padding: '16px 24px', borderBottom: '1px solid #1a222d', backgroundColor: '#0c1014' }}>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#ffffff' }}>{activeMail.subject}</h4>
                        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                          Sender Buyer: <strong style={{ color: '#ffffff' }}>{activeMail.sender}</strong> ({activeMail.email})
                        </div>
                      </div>

                      {/* Log feed thread */}
                      <div id="mail-thread-container" style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {activeMail.replies.map((reply, idx) => (
                          <div key={idx} style={{ maxWidth: '75%', alignSelf: reply.author === 'client' ? 'flex-start' : 'flex-end', display: 'flex', flexDirection: 'column' }}>
                            <div style={{
                              backgroundColor: reply.author === 'client' ? '#0c1014' : '#2563eb',
                              color: '#FFFFFF',
                              padding: '10px 14px',
                              borderRadius: reply.author === 'client' ? '8px 8px 8px 2px' : '8px 8px 2px 8px',
                              fontSize: '12px',
                              lineHeight: '1.5',
                              border: reply.author === 'client' ? '1px solid #1a222d' : 'none'
                            }}>{reply.text}</div>
                            <span style={{ fontSize: '9px', color: '#64748b', marginTop: '4px', alignSelf: reply.author === 'client' ? 'flex-start' : 'flex-end' }}>{reply.time}</span>
                          </div>
                        ))}

                        {isSendingReply && (
                          <div style={{ alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}>
                            <div className="crm-reply-spinner" style={{ width: '10px', height: '10px', border: '2px solid #06b6d4', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                            <span>SYNCING TO FIRESTORE CHATS...</span>
                          </div>
                        )}
                      </div>

                      {/* Input */}
                      <form onSubmit={handleSendReply} style={{ padding: '16px 24px', borderTop: '1px solid #1a222d', backgroundColor: '#0c1014', display: 'flex', gap: '12px' }}>
                        <input
                          required
                          type="text"
                          placeholder="Type reply email..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          disabled={isSendingReply}
                          style={{
                            flex: 1,
                            backgroundColor: '#050709',
                            border: '1px solid #1a222d',
                            color: '#f8fafc',
                            padding: '10px 14px',
                            borderRadius: '6px',
                            outline: 'none',
                            fontSize: '12px'
                          }}
                        />
                        <button type="submit" disabled={isSendingReply} style={{ backgroundColor: '#2563eb', color: '#FFFFFF', border: 'none', padding: '0 16px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Send size={14} />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW E: VAULT STORAGE */}
              {activeTab === 'vault' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 4px 0' }}>Firebase Vault Bucket</h2>
                    <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>Storage bucket path: haven-realty-prod.appspot.com</span>
                  </div>

                  {/* Upload drag block */}
                  <div style={{
                    border: '2px dashed #1a222d',
                    borderRadius: '8px',
                    backgroundColor: '#0c1014',
                    padding: '30px 20px',
                    textAlign: 'center'
                  }}>
                    {uploadProgress !== null ? (
                      <div style={{ maxWidth: '300px', margin: '0 auto' }}>
                        <UploadCloud size={28} style={{ color: '#06b6d4', marginBottom: '12px', animation: 'pulse 1.5s infinite' }} />
                        <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', color: '#ffffff' }}>Uploading "{simulatedFileName}"</h4>
                        <p style={{ fontSize: '10px', color: '#06b6d4', margin: '0 0 12px 0', fontFamily: 'monospace' }}>{uploadStage}</p>
                        <div style={{ width: '100%', height: '4px', backgroundColor: '#050709', borderRadius: '2px', overflow: 'hidden', marginBottom: '6px' }}>
                          <div style={{ height: '100%', width: `${uploadProgress}%`, backgroundColor: '#06b6d4', transition: 'width 0.2s ease' }} />
                        </div>
                        <span style={{ fontSize: '10px', color: '#64748b', fontFamily: 'monospace' }}>{uploadProgress}%</span>
                      </div>
                    ) : (
                      <div>
                        <UploadCloud size={30} style={{ color: '#475569', marginBottom: '12px' }} />
                        <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', color: '#ffffff' }}>Upload Floorplans / Leases</h4>
                        <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 16px 0' }}>File syncs into simulated Firebase Storage directories</p>
                        <label style={{
                          display: 'inline-block',
                          backgroundColor: '#2563eb',
                          color: '#FFFFFF',
                          padding: '8px 20px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: '600',
                          letterSpacing: '1px',
                          cursor: 'pointer',
                          textTransform: 'uppercase'
                        }}>
                          Browse
                          <input type="file" onChange={handleSimulateUpload} style={{ display: 'none' }} />
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Listings Registry */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {files.map((file) => (
                      <div key={file.id} style={{
                        backgroundColor: '#0c1014',
                        border: '1px solid #1a222d',
                        borderRadius: '6px',
                        padding: '12px 18px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
                          <FileText size={16} style={{ color: '#06b6d4', flexShrink: 0 }} />
                          <div style={{ overflow: 'hidden' }}>
                            <h4 style={{ margin: '0 0 2px 0', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', color: '#ffffff' }}>{file.name}</h4>
                            <div style={{ fontSize: '10px', color: '#64748b', fontFamily: 'monospace' }}>
                              <span>{file.size}</span>
                              <span style={{ margin: '0 4px' }}>•</span>
                              <span style={{ color: '#06b6d4' }}>{file.bucketPath}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button onClick={() => handleDeleteFile(file.id)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', padding: '4px' }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>

            {/* Right Column: Interactive Real-Time Firebase JSON Database Stream */}
            <aside style={{
              backgroundColor: '#030507',
              height: 'calc(100vh - 40px)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box'
            }} className="crm-json-sidebar">
              {/* Header bar of JSON Panel */}
              <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid #161e27',
                backgroundColor: '#0a0f14',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CloudLightning size={14} style={{ color: '#f59e0b' }} />
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#f8fafc', letterSpacing: '1px', textTransform: 'uppercase' }}>Firebase Live JSON Feed</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isDbFlashing ? '#10b981' : '#64748b',
                    boxShadow: isDbFlashing ? '0 0 10px #10b981' : 'none',
                    transition: 'all 0.15s ease'
                  }} />
                  <span style={{ fontSize: '9px', color: '#64748b', fontWeight: '600', fontFamily: 'monospace' }}>
                    {isDbFlashing ? 'SYNCING...' : 'LIVE_FEED'}
                  </span>
                </div>
              </div>

              {/* Live JSON content window */}
              <div style={{
                flex: 1,
                padding: '20px',
                overflowY: 'auto',
                fontFamily: 'monospace',
                fontSize: '11px',
                lineHeight: '1.5',
                color: '#10b981', // green terminal code look
                boxSizing: 'border-box',
                border: isDbFlashing ? '1px solid #10b981' : '1px solid transparent',
                backgroundColor: isDbFlashing ? 'rgba(16, 185, 129, 0.02)' : 'transparent',
                transition: 'all 0.3s ease'
              }}>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                  {compileLiveDbJson()}
                </pre>
              </div>
            </aside>

          </div>
        </div>
      )}

      {/* GLOBAL STYLES FOR ONBOARDING TERMINAL CURSOR */}
      <style>{`
        .terminal-cursor {
          width: 8px;
          height: 14px;
          background-color: #06b6d4;
          display: inline-block;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .crm-mobile-burger-btn {
          display: none;
        }
        @keyframes slideDown {
          from { transform: translateY(-30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @media (max-width: 1024px) {
          .crm-double-panel-grid { grid-template-columns: 1fr !important; }
          .crm-json-sidebar { display: none !important; }
        }
        @media (max-width: 768px) {
          .crm-onboarding-split { grid-template-columns: 1fr !important; }
          .crm-sidebar { display: none !important; }
          .crm-mobile-burger-btn { display: flex !important; }
          .hide-on-mobile-labels { display: none !important; }
          .show-on-mobile-labels-inline { display: inline !important; }
        }
      `}</style>
    </div>
  );
}
