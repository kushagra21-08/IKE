import React, { useState, useMemo, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams, useSearchParams, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

// Screens
import HomeScreen from './screens/HomeScreen';
import InventoryScreen from './screens/InventoryScreen';
import ItemDetailScreen from './screens/ItemDetailScreen';
import IssueItemScreen from './screens/IssueItemScreen';
import FinanceScreen from './screens/FinanceScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import MembersScreen from './screens/MembersScreen';
import RequestsScreen from './screens/RequestsScreen';
import LeadsScreen from './screens/LeadsScreen';
import SettingsScreen from './screens/SettingsScreen';
import LoginScreen from './screens/LoginScreen';
import DocumentsScreen from './screens/DocumentsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import MoreScreen from './screens/MoreScreen';
import OfflineIndicator from './components/OfflineIndicator';

// Modals
import AddItemModal from './components/AddItemModal';
import UpdateItemModal from './components/UpdateItemModal';
import ActivityLogModal from './components/ActivityLogModal';
import AccountBreakdownModal from './components/AccountBreakdownModal';
import AddIncomeModal from './components/AddIncomeModal';

// Mock Data
import { INITIAL_USERS, ALL_ACCESS_USER } from './data/users';
import { INITIAL_KEYS } from './data/keys';
import { INITIAL_INVENTORY, ITEM_STATUS } from './data/inventory';
import { INITIAL_TRANSACTIONS, FINANCIAL_ACCOUNTS } from './data/finance';
import { INITIAL_ACTIVITIES } from './data/activity';
import { INITIAL_REQUESTS, REQUEST_STATUS } from './data/requests';
import { INITIAL_LEADS } from './data/leads';
import { INITIAL_SETTINGS } from './data/settings';
import { INITIAL_DOCUMENTS } from './data/documents';
import { INITIAL_NOTIFICATIONS } from './data/notifications';

import { CheckCircle, FolderClosed } from 'lucide-react';
import CarClubLogo from './components/CarClubLogo';
import { supabase, signOutSupabase, fetchUserProfile, isSupabaseConfigured } from './lib/supabase';

export default function App() {
  // Dark mode state with persistence
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('carclub_dark_mode');
      if (saved !== null) return saved === 'true';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Sync dark class on document element
  
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('carclub_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('carclub_dark_mode', 'false');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Club Settings state conforming to public.settings schema (opening balances)
  const [clubSettings, setClubSettings] = useState<any>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ike_club_settings');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse club settings:', e);
        }
      }
    }
    return INITIAL_SETTINGS;
  });

  // Team Documents repository state
  const [documents, setDocuments] = useState<any[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ike_documents');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse documents:', e);
        }
      }
    }
    return INITIAL_DOCUMENTS;
  });

  // Notifications state (with important flag)
  const [notifications, setNotifications] = useState<any[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ike_notifications');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse notifications:', e);
        }
      }
    }
    return INITIAL_NOTIFICATIONS;
  });

  // Application Data States
  const [users, setUsers] = useState<any[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<any>(ALL_ACCESS_USER);
  const [inventory, setInventory] = useState<any[]>(INITIAL_INVENTORY);
  const [transactions, setTransactions] = useState<any[]>(INITIAL_TRANSACTIONS);
  const [accounts, setAccounts] = useState<any[]>(() => {
    // Initialize account balances from clubSettings opening balances
    return FINANCIAL_ACCOUNTS.map((acc) => {
      if (acc.account === 'bank' || acc.id === 'bank') {
        return { ...acc, balance: clubSettings?.opening_bank ?? acc.balance };
      }
      if (acc.account === 'dean' || acc.id === 'dean') {
        return { ...acc, balance: clubSettings?.opening_dean ?? acc.balance };
      }
      if (acc.account === 'bitsaa' || acc.id === 'bitsaa') {
        return { ...acc, balance: clubSettings?.opening_bitsaa ?? acc.balance };
      }
      return acc;
    });
  });
  const [activities, setActivities] = useState<any[]>(INITIAL_ACTIVITIES);
  const [requests, setRequests] = useState<any[]>(INITIAL_REQUESTS);
  const [leads, setLeads] = useState<any[]>(INITIAL_LEADS);

  // Physical Room Keys Database State (determined dynamically from database)
  const [keys, setKeys] = useState<any[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ike_room_keys');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse keys from localStorage:', e);
        }
      }
    }
    return INITIAL_KEYS;
  });

  // Sync keys to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ike_room_keys', JSON.stringify(keys));
    }
  }, [keys]);

  // React Router Navigation
  const navigate = useNavigate();

  // Selected item state (used by modals like UpdateItemModal)
  const [selectedItem, setSelectedItem] = useState<any>(INITIAL_INVENTORY[1]);

  // Authentication State (Ensures only logged-in users can see internal data)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(isSupabaseConfigured);

  // Helper to map Supabase auth user to public.users schema structure
  const mapSupabaseUser = (sbUser: any) => {
    const meta = sbUser.user_metadata || {};
    const fullName = meta.full_name || meta.name || sbUser.email?.split('@')[0] || 'Google User';
    const initials = fullName
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return {
      id: sbUser.id,
      auth_id: sbUser.id,
      username: sbUser.email?.split('@')[0] || 'google_user',
      name: fullName,
      email: sbUser.email || 'user@inspiredkaters.com',
      subsystem: 'Management & Operations',
      clearance_level: 2,
      initials: initials || 'GU',
      phone: sbUser.phone || '+91 98765 43210',
      role: 'All-Access Lead',
      year: 'Lead Engineer',
      avatarBg: 'bg-blue-600',
      status: 'Active',
      itemsHoldingCount: 0,
      joinedDate: 'Oct 2026',
    };
  };

  // Supabase Google Auth session & RLS profile listener
  useEffect(() => {
    if (!supabase) {
      setIsAuthChecking(false);
      return;
    }

    // Check active session on load
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const dbProfile = await fetchUserProfile(session.user.id);
        const u = dbProfile
          ? { ...mapSupabaseUser(session.user), ...dbProfile }
          : mapSupabaseUser(session.user);
        setCurrentUser(u);
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
      setIsAuthChecking(false);
    }).catch((err) => {
      console.warn('Session check error:', err);
      setIsAuthChecking(false);
    });

    // Listen for auth state changes (e.g. after Google OAuth redirect)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const dbProfile = await fetchUserProfile(session.user.id);
        const u = dbProfile
          ? { ...mapSupabaseUser(session.user), ...dbProfile }
          : mapSupabaseUser(session.user);
        setCurrentUser(u);
        setIsLoggedIn(true);
        showToast(`Signed in with Google as ${u.name}`);
      } else if (event === 'SIGNED_OUT') {
        setIsLoggedIn(false);
        setCurrentUser(null);
      }
      setIsAuthChecking(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user || ALL_ACCESS_USER);
    setIsLoggedIn(true);
    showToast(`Signed in to Inspired Katers Electric`);
  };

  const handleLogout = async () => {
    await signOutSupabase();
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate('/', { replace: true });
    showToast('Signed out.');
  };

  // Settings update handler (Opening bank account balances)
  const handleUpdateSettings = (newSettings: any) => {
    setClubSettings(newSettings);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ike_club_settings', JSON.stringify(newSettings));
    }
    // Synchronize account opening balances
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.account === 'bank' || acc.id === 'bank') {
          return { ...acc, balance: Number(newSettings.opening_bank) || 0 };
        }
        if (acc.account === 'dean' || acc.id === 'dean') {
          return { ...acc, balance: Number(newSettings.opening_dean) || 0 };
        }
        if (acc.account === 'bitsaa' || acc.id === 'bitsaa') {
          return { ...acc, balance: Number(newSettings.opening_bitsaa) || 0 };
        }
        return acc;
      })
    );
  };

  // Notification Handlers
  const handleToggleImportant = (notifId: string) => {
    setNotifications((prev) => {
      const updated = prev.map((n) =>
        n.id === notifId ? { ...n, isImportant: !n.isImportant } : n
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_notifications', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleToggleRead = (notifId: string) => {
    setNotifications((prev) => {
      const updated = prev.map((n) =>
        n.id === notifId ? { ...n, read: !n.read } : n
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_notifications', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, read: true }));
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_notifications', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleDeleteNotification = (notifId: string) => {
    setNotifications((prev) => {
      const updated = prev.filter((n) => n.id !== notifId);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_notifications', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleAddNotification = (newNotif: any) => {
    setNotifications((prev) => {
      const updated = [newNotif, ...prev];
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_notifications', JSON.stringify(updated));
      }
      return updated;
    });
  };

  // Document Handlers
  const handleAddDocument = (newDoc: any) => {
    setDocuments((prev) => {
      const updated = [newDoc, ...prev];
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_documents', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments((prev) => {
      const updated = prev.filter((d) => d.id !== docId);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ike_documents', JSON.stringify(updated));
      }
      return updated;
    });
  };

  // Modals
  const [isAddItemOpen, setIsAddItemOpen] = useState<boolean>(false);
  const [isUpdateItemOpen, setIsUpdateItemOpen] = useState<boolean>(false);
  const [isActivityLogOpen, setIsActivityLogOpen] = useState<boolean>(false);
  const [isAccountBreakdownOpen, setIsAccountBreakdownOpen] = useState<boolean>(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState<boolean>(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Club Balance computation
  const clubBalance = useMemo(() => {
    return accounts.reduce((acc, curr) => acc + curr.balance, 0);
  }, [accounts]);

  // Inventory Stats
  const stats = useMemo(() => {
    const totalItems = inventory.reduce((acc, curr) => acc + (curr.quantity || 1), 0);
    const availableItems = inventory.reduce((acc, curr) => acc + (curr.availableQuantity || 0), 0);
    const issuedItems = inventory.reduce((acc, curr) => acc + (curr.issuedQuantity || 0), 0);
    const maintenanceItems = inventory.filter((i) => i.status === ITEM_STATUS.MAINTENANCE).length;

    return {
      totalItems,
      availableItems,
      issuedItems,
      maintenanceItems,
      issuedToMembersCount: 18,
    };
  }, [inventory]);

  const pendingRequestsCount = useMemo(() => {
    return requests.filter((r) => r.status === REQUEST_STATUS.PENDING).length;
  }, [requests]);

  const unreadNotificationsCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  // Router navigation helper for HomeScreen quick links
  const handleHomeNavigate = (dest: string, params?: any) => {
    if (dest === 'inventory') {
      if (params?.filter) {
        navigate(`/inventory?category=${encodeURIComponent(params.filter)}`);
      } else if (params?.filterStatus) {
        navigate(`/inventory?status=${encodeURIComponent(params.filterStatus)}`);
      } else {
        navigate('/inventory');
      }
    } else if (dest === 'requests') {
      navigate('/requests');
    } else if (dest === 'leads') {
      navigate('/leads');
    } else if (dest === 'documents') {
      navigate('/documents');
    } else if (dest === 'notifications') {
      navigate('/notifications');
    } else if (dest === 'settings') {
      navigate('/settings');
    } else if (dest === 'finance') {
      navigate('/finance');
    } else if (dest === 'members') {
      navigate('/members');
    }
  };

  const handleBackNav = (fallback = '/') => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallback, { replace: true });
    }
  };

  const handleSubmitIssue = ({ itemId, userId, quantity, returnDate, notes }: { itemId: string; userId: string; quantity: number; returnDate: string; notes: string }) => {
    const targetItem = inventory.find((i) => i.id === itemId);
    const targetUser = users.find((u) => u.id === userId);
    if (!targetItem || !targetUser) return;

    const newAvail = Math.max(0, targetItem.availableQuantity - quantity);
    const newIssued = targetItem.issuedQuantity + quantity;
    const newStatus = newAvail === 0 ? ITEM_STATUS.ISSUED : ITEM_STATUS.AVAILABLE;

    const historyRecord = {
      id: `h-${Date.now()}`,
      type: 'issued',
      member: targetUser.name,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      quantity,
      notes: notes || `Issued until ${returnDate}`,
    };

    setInventory((prev) =>
      prev.map((i) =>
        i.id === itemId
          ? {
              ...i,
              availableQuantity: newAvail,
              issuedQuantity: newIssued,
              status: newStatus,
              history: [historyRecord, ...(i.history || [])],
            }
          : i
      )
    );

    // Update member held count
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, itemsHoldingCount: u.itemsHoldingCount + 1 } : u))
    );

    // Add activity log
    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${targetItem.name} issued`,
      target: `to ${targetUser.name}`,
      user: currentUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'inventory',
      type: 'issue',
      icon: 'issue',
    };
    setActivities((prev) => [newActivity, ...prev]);

    // Update selected item in view
    setSelectedItem((prev: any) => ({
      ...prev,
      availableQuantity: newAvail,
      issuedQuantity: newIssued,
      status: newStatus,
      history: [historyRecord, ...(prev?.history || [])],
    }));

    showToast(`Issued ${quantity}x ${targetItem.name} to ${targetUser.name}!`);
    navigate(`/inventory/${itemId}`, { replace: true });
  };

  const handleQuickReturn = (item: any) => {
    if (item.issuedQuantity <= 0) return;

    const newAvail = item.availableQuantity + 1;
    const newIssued = Math.max(0, item.issuedQuantity - 1);
    const newStatus = ITEM_STATUS.AVAILABLE;

    const historyRecord = {
      id: `h-${Date.now()}`,
      type: 'returned',
      member: currentUser.name,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      quantity: 1,
      notes: 'Returned to Tool Room',
    };

    setInventory((prev) =>
      prev.map((i) =>
        i.id === item.id
          ? {
              ...i,
              availableQuantity: newAvail,
              issuedQuantity: newIssued,
              status: newStatus,
              history: [historyRecord, ...(i.history || [])],
            }
          : i
      )
    );

    // Add activity log
    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${item.name} returned`,
      target: `by ${currentUser.name}`,
      user: currentUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'inventory',
      type: 'return',
      icon: 'issue',
    };
    setActivities((prev) => [newActivity, ...prev]);

    if (selectedItem?.id === item.id) {
      setSelectedItem((prev: any) => ({
        ...prev,
        availableQuantity: newAvail,
        issuedQuantity: newIssued,
        status: newStatus,
        history: [historyRecord, ...(prev?.history || [])],
      }));
    }

    showToast(`${item.name} checked back into inventory!`);
  };

  const handleAddItem = (newItem: any) => {
    const itemWithId = {
      ...newItem,
      id: `item-${Date.now()}`,
      imageType: 'socket_set',
      history: [],
    };
    setInventory((prev) => [itemWithId, ...prev]);

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${newItem.name} added`,
      target: `by ${currentUser.name} (${newItem.department || 'Workshop'})`,
      user: currentUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'inventory',
      type: 'add',
      icon: 'wrench',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`${newItem.name} added to ${newItem.department || 'Club'} inventory.`);
  };

  const handleUpdateItem = (updated: any) => {
    setInventory((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    if (selectedItem?.id === updated.id) {
      setSelectedItem(updated);
    }
    showToast(`Updated specs for ${updated.name}.`);
  };

  const handleDeleteItem = (itemId: string) => {
    setInventory((prev) => prev.filter((i) => i.id !== itemId));
    setIsUpdateItemOpen(false);
    navigate('/inventory', { replace: true });
    showToast('Item deleted from inventory.');
  };

  const handleAddExpense = ({ title, amount, category, date, paymentMethod, notes }: { title: string; amount: number; category: string; date: string; paymentMethod: string; notes: string }) => {
    const newTxn = {
      id: `txn-${Date.now()}`,
      title,
      type: 'expense',
      amount,
      category,
      date,
      time: 'Just now',
      paymentMethod,
      account: 'acc-bank',
      recordedBy: currentUser.name,
      notes,
      iconType: 'wrench',
    };

    setTransactions((prev) => [newTxn, ...prev]);

    // Deduct from primary bank account
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === 'bank' || acc.id === 'acc-bank' ? { ...acc, balance: Math.max(0, acc.balance - amount) } : acc))
    );

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `Expense recorded: ₹${amount.toLocaleString('en-IN')}`,
      target: title,
      user: currentUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'finance',
      type: 'expense',
      icon: 'receipt',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`Expense of ₹${amount.toLocaleString('en-IN')} recorded!`);
    navigate('/finance', { replace: true });
  };

  const handleAddIncome = ({ title, amount, category, date, paymentMethod, notes }: { title: string; amount: number; category: string; date: string; paymentMethod: string; notes: string }) => {
    const newTxn = {
      id: `txn-${Date.now()}`,
      title,
      type: 'income',
      amount,
      category,
      date,
      time: 'Just now',
      paymentMethod,
      account: 'acc-bank',
      recordedBy: currentUser.name,
      notes,
      iconType: 'sponsor',
    };

    setTransactions((prev) => [newTxn, ...prev]);

    setAccounts((prev) =>
      prev.map((acc) => (acc.id === 'bank' || acc.id === 'acc-bank' ? { ...acc, balance: acc.balance + amount } : acc))
    );

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `Income recorded: +₹${amount.toLocaleString('en-IN')}`,
      target: title,
      user: currentUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'finance',
      type: 'income',
      icon: 'sponsor',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`Deposit of ₹${amount.toLocaleString('en-IN')} added!`);
  };

  const handleApproveRequest = (reqId: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === reqId
          ? {
              ...r,
              status: REQUEST_STATUS.APPROVED,
              approvedBy: currentUser.name,
              approvalDate: 'Today',
            }
          : r
      )
    );
    showToast('Request approved successfully!');
  };

  const handleRejectRequest = (reqId: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === reqId
          ? {
              ...r,
              status: REQUEST_STATUS.REJECTED,
              rejectedBy: currentUser.name,
            }
          : r
      )
    );
    showToast('Request marked as rejected.');
  };

  const handleCreateRequest = (newReq: any) => {
    const rWithId = {
      ...newReq,
      id: `req-${Date.now()}`,
      status: REQUEST_STATUS.PENDING,
      date: 'Today',
    };
    setRequests((prev) => [rWithId, ...prev]);
    showToast('Request submitted for finance review!');
  };

  const handleUpdateLeadStage = (leadId: string, newStage: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, stage: newStage, lastContact: 'Today' } : l))
    );
    showToast(`Sponsor updated to "${newStage}" stage.`);
  };

  const handleCreateLead = (newLead: any) => {
    const lWithId = {
      ...newLead,
      id: `lead-${Date.now()}`,
    };
    setLeads((prev) => [lWithId, ...prev]);
    showToast(`Lead for ${newLead.company} added to pipeline.`);
  };

  // Claim Physical Room Key (conforming to public.key_holder & public.key_history)
  const handleClaimKey = (keyId: any, note: string) => {
    const key = keys.find((k) => k.id === keyId || String(k.id) === String(keyId));
    if (!key) return;

    const nowIso = new Date().toISOString();
    const keyCode = key.code || `KEY-0${key.id}`;

    setKeys((prev) =>
      prev.map((k) =>
        k.id === keyId || String(k.id) === String(keyId)
          ? {
              ...k,
              held_by: currentUser?.id,
              heldBy: currentUser?.name || 'All-Access Admin',
              heldByUserId: currentUser?.id || '00000000-0000-4000-8000-000000000001',
              updated_at: nowIso,
              status: 'held',
            }
          : k
      )
    );

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${keyCode} claimed`,
      target: `Key checked out by ${currentUser?.name || 'All-Access Admin'}`,
      user: currentUser?.name || 'All-Access Admin',
      time: 'Just now',
      date: 'Today',
      category: 'keys',
      type: 'key',
      icon: 'key',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`Claimed ${keyCode}`);
  };

  // Transfer Physical Room Key (conforming to public.key_holder & public.key_history)
  const handleTransferKey = (keyId: any, toUserId: string, toUserName: string, note: string) => {
    const key = keys.find((k) => k.id === keyId || String(k.id) === String(keyId));
    if (!key) return;

    const nowIso = new Date().toISOString();
    const keyCode = key.code || `KEY-0${key.id}`;
    const targetUser = users.find((u) => u.id === toUserId) || { name: toUserName, id: toUserId };

    setKeys((prev) =>
      prev.map((k) =>
        k.id === keyId || String(k.id) === String(keyId)
          ? {
              ...k,
              held_by: targetUser.id,
              heldBy: targetUser.name,
              heldByUserId: targetUser.id,
              updated_at: nowIso,
              status: 'held',
            }
          : k
      )
    );

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${keyCode} transferred to ${targetUser.name}`,
      target: `Key transferred to ${targetUser.name}`,
      user: targetUser.name,
      time: 'Just now',
      date: 'Today',
      category: 'keys',
      type: 'key',
      icon: 'key',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`Transferred ${keyCode} to ${targetUser.name}`);
  };

  // Return Physical Room Key (conforming to public.key_holder & public.key_history)
  const handleReturnKey = (keyId: any) => {
    const key = keys.find((k) => k.id === keyId || String(k.id) === String(keyId));
    if (!key) return;

    const nowIso = new Date().toISOString();
    const keyCode = key.code || `KEY-0${key.id}`;

    setKeys((prev) =>
      prev.map((k) =>
        k.id === keyId || String(k.id) === String(keyId)
          ? {
              ...k,
              held_by: null,
              heldBy: null,
              heldByUserId: null,
              updated_at: nowIso,
              status: 'available',
            }
          : k
      )
    );

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${keyCode} returned`,
      target: `Returned by ${currentUser?.name || 'All-Access Admin'}`,
      user: currentUser?.name || 'All-Access Admin',
      time: 'Just now',
      date: 'Today',
      category: 'keys',
      type: 'key',
      icon: 'key',
    };
    setActivities((prev) => [newActivity, ...prev]);

    showToast(`${keyCode} returned to rack!`);
  };

  const handleResetData = () => {
    setInventory(INITIAL_INVENTORY);
    setTransactions(INITIAL_TRANSACTIONS);
    setAccounts(FINANCIAL_ACCOUNTS);
    setActivities(INITIAL_ACTIVITIES);
    setRequests(INITIAL_REQUESTS);
    setLeads(INITIAL_LEADS);
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setKeys(INITIAL_KEYS);
    setDocuments(INITIAL_DOCUMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setClubSettings(INITIAL_SETTINGS);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ike_room_keys');
      localStorage.removeItem('ike_documents');
      localStorage.removeItem('ike_notifications');
      localStorage.removeItem('ike_club_settings');
    }
    showToast('All app data has been reset to defaults.');
  };

  // Security Gate: Ensure credentials are fully verified before displaying internal data
  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 dark:bg-[#0f141c] text-slate-900 dark:text-white p-4">
        <CarClubLogo className="h-16 mb-4 animate-pulse" showText={false} />
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-xs font-semibold text-slate-500 dark:text-[#8E9DAE]">
          Verifying member credentials...
        </p>
      </div>
    );
  }

  // Security Gate: Unauthenticated users are strictly barred from viewing club records
  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen min-h-[100dvh] bg-slate-100 dark:bg-[#0f141c] text-slate-900 dark:text-slate-100 flex flex-col md:flex-row antialiased font-sans transition-colors duration-150">
      {/* Laptop & Desktop Sidebar (hidden on mobile, visible on md/lg/xl) */}
      <div className="hidden md:flex">
        <Sidebar
          pendingRequestsCount={pendingRequestsCount}
          unreadNotificationsCount={unreadNotificationsCount}
          currentUser={currentUser}
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onOpenAddItem={() => setIsAddItemOpen(true)}
          onOpenAddExpense={() => navigate('/finance/add-expense')}
          onNavigateSubScreen={(sub: string) => {
            if (sub === 'activity') {
              setIsActivityLogOpen(true);
            } else {
              navigate(`/${sub}`);
            }
          }}
          onNavigateTab={(tab: string) => {
            if (tab === 'home') navigate('/');
            else navigate(`/${tab}`);
          }}
        />
      </div>

      {/* Main Web App Viewport Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen min-h-[100dvh] relative overflow-hidden bg-white dark:bg-[#111519] transition-colors">
        {/* Dynamic Screen View with React Router */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <Routes>
            <Route
              path="/"
              element={
                <HomeScreen
                  currentUser={currentUser}
                  keys={keys}
                  users={users}
                  onClaimKey={handleClaimKey}
                  onTransferKey={handleTransferKey}
                  onReturnKey={handleReturnKey}
                  showToast={showToast}
                  activities={activities}
                  clubBalance={clubBalance}
                  accounts={accounts as any}
                  notifications={notifications}
                  unreadNotificationsCount={unreadNotificationsCount}
                  onOpenNotifications={() => navigate('/notifications')}
                  onOpenSettings={() => navigate('/settings')}
                  onToggleImportant={handleToggleImportant}
                  onToggleRead={handleToggleRead}
                  onNavigate={handleHomeNavigate}
                  onOpenActivityLog={() => setIsActivityLogOpen(true)}
                  onOpenAccountBreakdown={() => setIsAccountBreakdownOpen(true)}
                />
              }
            />
            <Route
              path="/inventory"
              element={
                <InventoryRouteWrapper
                  inventory={inventory}
                  onOpenAddItem={() => setIsAddItemOpen(true)}
                  onQuickReturn={handleQuickReturn}
                />
              }
            />
            <Route
              path="/inventory/:id"
              element={
                <ItemDetailRouteWrapper
                  inventory={inventory}
                  onQuickReturn={handleQuickReturn}
                  onOpenUpdateModal={(it: any) => {
                    setSelectedItem(it);
                    setIsUpdateItemOpen(true);
                  }}
                />
              }
            />
            <Route
              path="/inventory/:id/issue"
              element={
                <IssueItemRouteWrapper
                  inventory={inventory}
                  users={users}
                  onSubmitIssue={handleSubmitIssue}
                />
              }
            />
            <Route
              path="/members"
              element={
                <MembersScreen
                  users={users}
                  inventory={inventory}
                  currentUser={currentUser}
                  onOpenEditMember={(u: any) => {
                    showToast(`Viewing ${u.name}'s profile`);
                  }}
                  onReturnMemberItem={handleQuickReturn}
                />
              }
            />
            <Route
              path="/finance"
              element={
                <FinanceScreen
                  clubBalance={clubBalance}
                  accounts={accounts}
                  transactions={transactions}
                  onOpenAddExpense={() => navigate('/finance/add-expense')}
                  onOpenAddIncome={() => setIsAddIncomeOpen(true)}
                  onOpenAccountBreakdown={() => setIsAccountBreakdownOpen(true)}
                  onOpenTransactionsList={() => setIsActivityLogOpen(true)}
                />
              }
            />
            <Route
              path="/finance/add-expense"
              element={
                <AddExpenseScreen
                  onBack={() => handleBackNav('/finance')}
                  onSubmitExpense={handleAddExpense}
                />
              }
            />
            <Route
              path="/more"
              element={
                <MoreScreen
                  currentUser={currentUser}
                  onNavigateSubScreen={(sub: string) => {
                    if (sub === 'activity') {
                      setIsActivityLogOpen(true);
                    } else if (sub === 'accounts') {
                      setIsAccountBreakdownOpen(true);
                    } else {
                      navigate(`/${sub}`);
                    }
                  }}
                  pendingRequestsCount={pendingRequestsCount}
                  unreadNotificationsCount={unreadNotificationsCount}
                  isDarkMode={isDarkMode}
                  onToggleDarkMode={toggleDarkMode}
                  onLogout={handleLogout}
                  onResetData={handleResetData}
                  showToast={showToast}
                />
              }
            />
            <Route
              path="/documents"
              element={
                <DocumentsScreen
                  documents={documents}
                  onAddDocument={handleAddDocument}
                  onDeleteDocument={handleDeleteDocument}
                  currentUser={currentUser}
                  showToast={showToast}
                />
              }
            />
            <Route
              path="/requests"
              element={
                <RequestsScreen
                  requests={requests}
                  currentUser={currentUser}
                  onBack={() => handleBackNav('/')}
                  onApproveRequest={handleApproveRequest}
                  onRejectRequest={handleRejectRequest}
                  onCreateRequest={handleCreateRequest}
                />
              }
            />
            <Route
              path="/leads"
              element={
                <LeadsScreen
                  leads={leads}
                  currentUser={currentUser}
                  onBack={() => handleBackNav('/')}
                  onUpdateLeadStage={handleUpdateLeadStage}
                  onCreateLead={handleCreateLead}
                />
              }
            />
            <Route
              path="/notifications"
              element={
                <NotificationsScreen
                  notifications={notifications}
                  onToggleImportant={handleToggleImportant}
                  onToggleRead={handleToggleRead}
                  onMarkAllRead={handleMarkAllRead}
                  onDeleteNotification={handleDeleteNotification}
                  onAddNotification={handleAddNotification}
                  showToast={showToast}
                  currentUser={currentUser}
                />
              }
            />
            <Route
              path="/settings"
              element={
                <SettingsScreen
                  isDarkMode={isDarkMode}
                  onToggleDarkMode={toggleDarkMode}
                  currentUser={currentUser}
                  onLogout={handleLogout}
                  onBack={() => handleBackNav('/more')}
                  settings={clubSettings}
                  onUpdateSettings={handleUpdateSettings}
                  showToast={showToast}
                />
              }
            />
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Mobile Edge-to-Edge Bottom Navigation (hidden on desktop md:) */}
        <BottomNav />

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed top-16 sm:top-20 right-4 sm:right-8 bg-slate-900 dark:bg-[#181E24] text-white px-4 py-3 rounded-2xl shadow-xl z-50 flex items-center gap-3 text-xs sm:text-sm animate-in fade-in slide-in-from-top-3 max-w-sm border border-slate-800 dark:border-[#222A33]">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
            <span className="font-semibold">{toastMessage}</span>
          </div>
        )}

        {/* Global PWA Offline Connectivity Indicator */}
        <OfflineIndicator />
      </div>

      {/* Modals & Dialogs */}
      <AddItemModal
        isOpen={isAddItemOpen}
        onClose={() => setIsAddItemOpen(false)}
        onAddItem={handleAddItem}
      />

      <UpdateItemModal
        isOpen={isUpdateItemOpen}
        item={selectedItem}
        onClose={() => setIsUpdateItemOpen(false)}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
      />

      <ActivityLogModal
        isOpen={isActivityLogOpen}
        onClose={() => setIsActivityLogOpen(false)}
        activities={activities}
      />

      <AccountBreakdownModal
        isOpen={isAccountBreakdownOpen}
        onClose={() => setIsAccountBreakdownOpen(false)}
        accounts={accounts}
        totalBalance={clubBalance}
      />

      <AddIncomeModal
        isOpen={isAddIncomeOpen}
        onClose={() => setIsAddIncomeOpen(false)}
        onAddIncome={handleAddIncome}
      />
    </div>
  );
}

// Route Wrapper for Inventory List with deep-link filter sync
function InventoryRouteWrapper({
  inventory,
  onOpenAddItem,
  onQuickReturn,
}: {
  inventory: any[];
  onOpenAddItem: () => void;
  onQuickReturn: (item: any) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedCategory = searchParams.get('category') || null;
  const statusFilter = searchParams.get('status') || null;

  const handleSelectCategory = (cat: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (cat && cat !== 'All') {
      next.set('category', cat);
    } else {
      next.delete('category');
    }
    setSearchParams(next, { replace: true });
  };

  const handleSelectStatusFilter = (status: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (status && status !== 'All') {
      next.set('status', status);
    } else {
      next.delete('status');
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <InventoryScreen
      inventory={inventory}
      selectedCategory={selectedCategory}
      onSelectCategory={handleSelectCategory}
      statusFilter={statusFilter}
      onSelectStatusFilter={handleSelectStatusFilter}
      onSelectItem={(item: any) => navigate(`/inventory/${item.id}`)}
      onOpenAddItem={onOpenAddItem}
      onQuickIssue={(item: any) => navigate(`/inventory/${item.id}/issue`)}
      onQuickReturn={onQuickReturn}
    />
  );
}

// Route Wrapper for Item Detail (Supports /inventory/:id and direct deep link)
function ItemDetailRouteWrapper({
  inventory,
  onQuickReturn,
  onOpenUpdateModal,
}: {
  inventory: any[];
  onQuickReturn: (item: any) => void;
  onOpenUpdateModal: (item: any) => void;
}) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const item = useMemo(() => {
    return inventory.find(
      (i) => String(i.id) === String(id) || String(i.serialNumber) === String(id)
    );
  }, [inventory, id]);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/inventory', { replace: true });
    }
  };

  if (!item) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-[#1E252D] flex items-center justify-center mb-4 text-slate-400">
          <FolderClosed className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Part Not Found</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mb-4">
          The requested item "${id}" could not be found in the workshop inventory.
        </p>
        <button
          onClick={() => navigate('/inventory', { replace: true })}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Return to Inventory
        </button>
      </div>
    );
  }

  return (
    <ItemDetailScreen
      item={item}
      onBack={handleBack}
      onIssue={(it: any) => navigate(`/inventory/${it.id}/issue`)}
      onUpdate={onOpenUpdateModal}
      onQuickReturn={onQuickReturn}
    />
  );
}

// Route Wrapper for Issue Part (Supports /inventory/:id/issue)
function IssueItemRouteWrapper({
  inventory,
  users,
  onSubmitIssue,
}: {
  inventory: any[];
  users: any[];
  onSubmitIssue: (args: any) => void;
}) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const item = useMemo(() => {
    return inventory.find(
      (i) => String(i.id) === String(id) || String(i.serialNumber) === String(id)
    );
  }, [inventory, id]);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(item ? `/inventory/${item.id}` : '/inventory', { replace: true });
    }
  };

  if (!item) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Item Not Found</h2>
        <button
          onClick={() => navigate('/inventory', { replace: true })}
          className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Return to Inventory
        </button>
      </div>
    );
  }

  return (
    <IssueItemScreen
      item={item}
      users={users}
      onBack={handleBack}
      onSubmitIssue={(args: any) => {
        onSubmitIssue(args);
        navigate(`/inventory/${item.id}`, { replace: true });
      }}
    />
  );
}
