import { create } from 'zustand';
import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import type { Category, ServiceItem, GalleryItem, ReviewItem, BookingItem } from '../types';

interface AppState {
  categories: Category[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
  bookings: BookingItem[];
  whatsappNumber: string;
  bankDetails: string;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  fetchAllData: () => Promise<void>;

  // Category CRUD
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (id: string, data: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  // Service CRUD
  addService: (service: Omit<ServiceItem, 'id'>, files?: File[]) => Promise<void>;
  updateService: (id: string, data: Partial<ServiceItem>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;

  // Gallery CRUD
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>, file?: File) => Promise<void>;
  updateGalleryItem: (id: string, data: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;

  // Reviews CRUD
  addReview: (review: Omit<ReviewItem, 'id' | 'createdAt'>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;

  // Bookings CRUD
  addBooking: (booking: Omit<BookingItem, 'id' | 'createdAt'>, receiptFile?: File) => Promise<void>;

  // Settings
  updateWhatsappNumber: (phone: string) => Promise<void>;
  updateBankDetails: (details: string) => Promise<void>;
}

const STORAGE_KEYS = {
  categories: 'tba_categories',
  services: 'tba_services',
  gallery: 'tba_gallery',
};

const cleanDoc = <T extends Record<string, unknown>>(obj: T): Partial<T> =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;

const getDeletedIds = (): Set<string> => {
  try {
    const raw = localStorage.getItem('tba_deleted_ids');
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
};

const markDeletedId = (id: string) => {
  try {
    const setIds = getDeletedIds();
    setIds.add(id);
    localStorage.setItem('tba_deleted_ids', JSON.stringify(Array.from(setIds)));
  } catch {
    // ignore
  }
};

const saveLocal = <T,>(key: string, data: T[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
};

export const useAppStore = create<AppState>((set, get) => ({
  categories: [],
  services: [],
  gallery: [],
  reviews: [],
  bookings: [],
  whatsappNumber: (() => {
    try {
      return localStorage.getItem('tba_whatsapp_number') || '2348000000000';
    } catch {
      return '2348000000000';
    }
  })(),
  bankDetails: (() => {
    try {
      return localStorage.getItem('tba_bank_details') || '';
    } catch {
      return '';
    }
  })(),
  isLoading: false,
  isInitialized: false,
  error: null,

  fetchAllData: async () => {
    set({ isLoading: true, error: null });
    try {
      const [catRes, srvRes, galRes, revRes, bookRes] = await Promise.allSettled([
        getDocs(collection(db, 'tba_categories')),
        getDocs(collection(db, 'tba_services')),
        getDocs(collection(db, 'tba_gallery')),
        getDocs(collection(db, 'tba_reviews')),
        getDocs(collection(db, 'tba_bookings')),
      ]);

      const deletedIds = getDeletedIds();
      const categories = (
        catRes.status === 'fulfilled'
          ? catRes.value.docs.map((d) => ({ id: d.id, ...d.data() } as Category))
          : []
      ).filter((c) => !deletedIds.has(c.id));
      const services = (
        srvRes.status === 'fulfilled'
          ? srvRes.value.docs.map((d) => ({ id: d.id, ...d.data() } as ServiceItem))
          : []
      ).filter((s) => !deletedIds.has(s.id));
      const gallery = (
        galRes.status === 'fulfilled'
          ? galRes.value.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem))
          : []
      ).filter((g) => !deletedIds.has(g.id));
      const localReviews: ReviewItem[] = (() => {
        try {
          const raw = localStorage.getItem('tba_reviews');
          return raw ? (JSON.parse(raw) as ReviewItem[]) : [];
        } catch {
          return [];
        }
      })();
      const remoteReviews =
        revRes.status === 'fulfilled'
          ? revRes.value.docs.map((d) => ({ id: d.id, ...d.data() } as ReviewItem))
          : [];
      const reviews = (remoteReviews.length > 0 ? remoteReviews : localReviews).filter(
        (r) => !deletedIds.has(r.id)
      );
      const localBookings: BookingItem[] = (() => {
        try {
          const raw = localStorage.getItem('tba_bookings');
          return raw ? (JSON.parse(raw) as BookingItem[]) : [];
        } catch {
          return [];
        }
      })();
      const remoteBookings =
        bookRes.status === 'fulfilled'
          ? bookRes.value.docs.map((d) => ({ id: d.id, ...d.data() } as BookingItem))
          : [];
      const bookings = remoteBookings.length > 0 ? remoteBookings : localBookings;

      categories.sort((a, b) => a.order - b.order);
      gallery.sort((a, b) => b.createdAt - a.createdAt);
      reviews.sort((a, b) => b.createdAt - a.createdAt);
      bookings.sort((a, b) => b.createdAt - a.createdAt);

      set({
        categories,
        services,
        gallery,
        reviews,
        bookings,
        isLoading: false,
        isInitialized: true,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to load data from database',
        isLoading: false,
        isInitialized: true,
      });
    }
  },

  addCategory: async (category) => {
    const id = `cat-${Date.now()}`;
    const newCat: Category = { id, ...category };
    const updated = [...get().categories, newCat].sort((a, b) => a.order - b.order);
    set({ categories: updated });
    saveLocal(STORAGE_KEYS.categories, updated);
    try {
      await setDoc(doc(db, 'tba_categories', id), cleanDoc(category));
    } catch {
      // persisted locally
    }
  },

  updateCategory: async (id, data) => {
    const updated = get().categories.map((c) => (c.id === id ? { ...c, ...data } : c));
    set({ categories: updated });
    saveLocal(STORAGE_KEYS.categories, updated);
    try {
      await updateDoc(doc(db, 'tba_categories', id), cleanDoc(data));
    } catch {
      // persisted locally
    }
  },

  deleteCategory: async (id) => {
    markDeletedId(id);
    const updated = get().categories.filter((c) => c.id !== id);
    const updatedServices = get().services.filter((s) => s.categoryId !== id);
    set({ categories: updated, services: updatedServices });
    saveLocal(STORAGE_KEYS.categories, updated);
    saveLocal(STORAGE_KEYS.services, updatedServices);
    try {
      await deleteDoc(doc(db, 'tba_categories', id));
    } catch {
      // persisted locally
    }
  },

  addService: async (service, files) => {
    const id = `srv-${Date.now()}`;
    const uploadedImages: string[] = [...(service.images ?? [])];

    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        try {
          const storageRef = ref(storage, `tba-services/${id}-${i}-${file.name}`);
          await uploadBytes(storageRef, file);
          const url = await getDownloadURL(storageRef);
          uploadedImages.push(url);
        } catch {
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(file);
          });
          uploadedImages.push(dataUrl);
        }
      }
    }

    const payload: Omit<ServiceItem, 'id'> = cleanDoc({
      ...service,
      ...(uploadedImages.length > 0 ? { images: uploadedImages } : {}),
    }) as Omit<ServiceItem, 'id'>;
    const newSrv: ServiceItem = { id, ...payload };
    const updated = [...get().services, newSrv];
    set({ services: updated });
    saveLocal(STORAGE_KEYS.services, updated);
    try {
      await setDoc(doc(db, 'tba_services', id), payload);
    } catch {
      // persisted locally
    }
  },

  updateService: async (id, data) => {
    const updated = get().services.map((s) => (s.id === id ? { ...s, ...data } : s));
    set({ services: updated });
    saveLocal(STORAGE_KEYS.services, updated);
    try {
      await updateDoc(doc(db, 'tba_services', id), cleanDoc(data));
    } catch {
      // persisted locally
    }
  },

  deleteService: async (id) => {
    markDeletedId(id);
    const updated = get().services.filter((s) => s.id !== id);
    set({ services: updated });
    saveLocal(STORAGE_KEYS.services, updated);
    try {
      await deleteDoc(doc(db, 'tba_services', id));
    } catch {
      // persisted locally
    }
  },

  addGalleryItem: async (item, file) => {
    const id = `gal-${Date.now()}`;
    let imageUrl = item.imageUrl;

    if (file) {
      try {
        const storageRef = ref(storage, `tba-gallery/${id}-${file.name}`);
        await uploadBytes(storageRef, file);
        imageUrl = await getDownloadURL(storageRef);
      } catch {
        // Fallback to local data URL if Firebase Storage is not enabled
        imageUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      }
    }

    const newItem: GalleryItem = {
      ...item,
      id,
      imageUrl,
      createdAt: Date.now(),
    };
    const updated = [newItem, ...get().gallery];
    set({ gallery: updated });
    saveLocal(STORAGE_KEYS.gallery, updated);
    try {
      await setDoc(doc(db, 'tba_gallery', id), {
        brandId: newItem.brandId,
        title: newItem.title,
        category: newItem.category || '',
        imageUrl: newItem.imageUrl,
        caption: newItem.caption || '',
        createdAt: newItem.createdAt,
      });
    } catch {
      // persisted locally
    }
  },

  updateGalleryItem: async (id, data) => {
    const updated = get().gallery.map((g) => (g.id === id ? { ...g, ...data } : g));
    set({ gallery: updated });
    saveLocal(STORAGE_KEYS.gallery, updated);
    try {
      await updateDoc(doc(db, 'tba_gallery', id), data);
    } catch {
      // persisted locally
    }
  },

  deleteGalleryItem: async (id) => {
    markDeletedId(id);
    const updated = get().gallery.filter((g) => g.id !== id);
    set({ gallery: updated });
    saveLocal(STORAGE_KEYS.gallery, updated);
    try {
      await deleteDoc(doc(db, 'tba_gallery', id));
    } catch {
      // persisted locally
    }
  },

  addReview: async (review) => {
    const id = `rev-${Date.now()}`;
    const payload = {
      name: review.name,
      rating: review.rating,
      comment: review.comment,
      ...(review.service ? { service: review.service } : {}),
      createdAt: Date.now(),
    };
    const newReview: ReviewItem = { id, ...payload };
    const updatedReviews = [newReview, ...get().reviews];
    set({ reviews: updatedReviews });
    saveLocal('tba_reviews', updatedReviews);
    try {
      await setDoc(doc(db, 'tba_reviews', id), payload);
    } catch {
      // persisted locally
    }
  },

  deleteReview: async (id) => {
    markDeletedId(id);
    const updatedReviews = get().reviews.filter((r) => r.id !== id);
    set({ reviews: updatedReviews });
    saveLocal('tba_reviews', updatedReviews);
    try {
      await deleteDoc(doc(db, 'tba_reviews', id));
    } catch {
      // persisted locally
    }
  },

  addBooking: async (booking, receiptFile) => {
    const id = `book-${Date.now()}`;
    let receiptUrl = booking.receiptUrl;

    if (receiptFile) {
      try {
        const storageRef = ref(storage, `tba-receipts/${id}-${receiptFile.name}`);
        await uploadBytes(storageRef, receiptFile);
        receiptUrl = await getDownloadURL(storageRef);
      } catch {
        receiptUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(receiptFile);
        });
      }
    }

    const payload = {
      brandId: booking.brandId,
      serviceName: booking.serviceName,
      date: booking.date,
      timeSlot: booking.timeSlot,
      clientName: booking.clientName,
      clientPhone: booking.clientPhone,
      ...(booking.notes ? { notes: booking.notes } : {}),
      ...(receiptUrl ? { receiptUrl } : {}),
      createdAt: Date.now(),
    };
    const newBooking: BookingItem = { id, ...payload };
    const updatedBookings = [newBooking, ...get().bookings];
    set({ bookings: updatedBookings });
    saveLocal('tba_bookings', updatedBookings);
    try {
      await setDoc(doc(db, 'tba_bookings', id), payload);
    } catch {
      // persisted locally
    }
  },

  updateWhatsappNumber: async (phone) => {
    const cleaned = phone.replace(/[^\d]/g, '');
    set({ whatsappNumber: cleaned });
    try {
      localStorage.setItem('tba_whatsapp_number', cleaned);
    } catch {
      // ignore
    }
    try {
      await setDoc(doc(db, 'tba_settings', 'config'), { whatsappNumber: cleaned }, { merge: true });
    } catch {
      // persisted locally
    }
  },

  updateBankDetails: async (details) => {
    set({ bankDetails: details });
    try {
      localStorage.setItem('tba_bank_details', details);
    } catch {
      // ignore
    }
    try {
      await setDoc(doc(db, 'tba_settings', 'config'), { bankDetails: details }, { merge: true });
    } catch {
      // ignore
    }
  },
}));

