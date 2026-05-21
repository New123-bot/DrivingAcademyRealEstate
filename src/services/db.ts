import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  updateProfile,
  updateEmail,
  updatePassword,
  User 
} from 'firebase/auth';
import { isFirebaseSupported, db, auth } from '../firebase/config';
import { 
  propertiesData, 
  drivingPackagesData, 
  testimonialsData, 
  galleryData,
  Property,
  DrivingPackage,
  Testimonial,
  GalleryItem
} from '../data/dummyData';

// Mandatory Firestore Error Diagnostics defined in the skill
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
    },
    operationType,
    path
  };
  console.error('Firestore Insufficient Permissions or Operation Error Layout: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Ensure local storage is seeded with initial static assets if they dont already exist
function initLocalStorage() {
  if (!localStorage.getItem('apex_properties')) {
    localStorage.setItem('apex_properties', JSON.stringify(propertiesData));
  }
  if (!localStorage.getItem('apex_packages')) {
    localStorage.setItem('apex_packages', JSON.stringify(drivingPackagesData));
  }
  if (!localStorage.getItem('apex_testimonials')) {
    localStorage.setItem('apex_testimonials', JSON.stringify(testimonialsData));
  }
  if (!localStorage.getItem('apex_gallery')) {
    localStorage.setItem('apex_gallery', JSON.stringify(galleryData));
  }
  
  if (!localStorage.getItem('apex_config_hero')) {
    localStorage.setItem('apex_config_hero', JSON.stringify({
      drivingTitle: 'Apex Motor Driving Academy',
      drivingSubtitle: 'Learn high-precision defense guidelines, highway phobia overrides, and state skills under licensed instruction.',
      drivingBtnText: 'Reserve Slot lessons',
      drivingImage: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
      realtyTitle: 'Apex luxury Realty Estate',
      realtySubtitle: 'Pre-vetted premium penthouses, off-market CA residential listings, and flawless escrow compliance support.',
      realtyBtnText: 'Browse MLS Listings',
      realtyImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    }));
  }

  if (!localStorage.getItem('apex_config_contact')) {
    localStorage.setItem('apex_config_contact', JSON.stringify({
      phone: '+1 (555) 000-0000',
      whatsapp: '+15550000000',
      email: 'direct@apexrealty.example.com',
      address: 'Suite 500, Prestige Blvd, Los Angeles, CA',
      hoursWeekdays: '8:00 AM – 7:00 PM',
      hoursSaturdays: '9:00 AM – 5:00 PM',
      hoursSundays: 'Closed for Track Maintenance',
      gmapsEmbedUrl: 'https://maps.google.com',
      facebookUrl: 'https://facebook.com',
      instagramUrl: 'https://instagram.com',
      linkedinUrl: 'https://linkedin.com'
    }));
  }

  if (!localStorage.getItem('apex_auth_admin')) {
    localStorage.setItem('apex_auth_admin', JSON.stringify({
      uid: 'admin-123',
      name: 'Rajiv Chandra',
      email: 'admin@apex.com',
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }));
  }
  
  // Also track log status in local storage for fallbacks
  if (!localStorage.getItem('apex_auth_session')) {
    localStorage.setItem('apex_auth_session', 'false');
  }
}

initLocalStorage();

// LOCAL STORAGE SIMULATION DRIVER IMPLEMENTATION
const LocalDB = {
  getProperties: (): Property[] => JSON.parse(localStorage.getItem('apex_properties') || '[]'),
  saveProperties: (data: Property[]) => localStorage.setItem('apex_properties', JSON.stringify(data)),
  
  getPackages: (): DrivingPackage[] => JSON.parse(localStorage.getItem('apex_packages') || '[]'),
  savePackages: (data: DrivingPackage[]) => localStorage.setItem('apex_packages', JSON.stringify(data)),
  
  getTestimonials: (): Testimonial[] => JSON.parse(localStorage.getItem('apex_testimonials') || '[]'),
  saveTestimonials: (data: Testimonial[]) => localStorage.setItem('apex_testimonials', JSON.stringify(data)),
  
  getGallery: (): GalleryItem[] => JSON.parse(localStorage.getItem('apex_gallery') || '[]'),
  saveGallery: (data: GalleryItem[]) => localStorage.setItem('apex_gallery', JSON.stringify(data)),

  getHero: () => JSON.parse(localStorage.getItem('apex_config_hero') || '{}'),
  saveHero: (data: any) => localStorage.setItem('apex_config_hero', JSON.stringify(data)),

  getContact: () => JSON.parse(localStorage.getItem('apex_config_contact') || '{}'),
  saveContact: (data: any) => localStorage.setItem('apex_config_contact', JSON.stringify(data)),
  
  getAdmin: () => JSON.parse(localStorage.getItem('apex_auth_admin') || '{}'),
  saveAdmin: (data: any) => localStorage.setItem('apex_auth_admin', JSON.stringify(data))
};

// EXPORTED INTEGRATORS DIRECTING DYNAMIC ACTIONS (FIREBASE DRIVER OR LOCAL STORAGE FAILSAFE)
export const DBService = {
  // --- PROPERTIES CRUD ---
  async getProperties(): Promise<Property[]> {
    if (isFirebaseSupported && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'properties'));
        const list: Property[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ ...doc.data() as Property, id: doc.id });
        });
        return list;
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'properties');
      }
    }
    return LocalDB.getProperties();
  },

  async addProperty(prop: Omit<Property, 'id'>): Promise<string> {
    const newId = 'prop-' + Date.now();
    const finalProp = { ...prop, id: newId };
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'properties', newId), finalProp);
        return newId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `properties/${newId}`);
      }
    }
    const currentList = LocalDB.getProperties();
    currentList.unshift(finalProp);
    LocalDB.saveProperties(currentList);
    return newId;
  },

  async updateProperty(id: string, prop: Partial<Property>): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await updateDoc(doc(db, 'properties', id), prop);
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `properties/${id}`);
      }
    }
    const currentList = LocalDB.getProperties();
    const updated = currentList.map(item => item.id === id ? { ...item, ...prop } : item);
    LocalDB.saveProperties(updated);
  },

  async deleteProperty(id: string): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'properties', id));
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `properties/${id}`);
      }
    }
    const currentList = LocalDB.getProperties();
    const deleted = currentList.filter(item => item.id !== id);
    LocalDB.saveProperties(deleted);
  },

  // --- DRIVING ACADEMY PACKAGES CRUD ---
  async getDrivingPackages(): Promise<DrivingPackage[]> {
    if (isFirebaseSupported && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'drivingPackages'));
        const list: DrivingPackage[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ ...doc.data() as DrivingPackage, id: doc.id });
        });
        return list;
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'drivingPackages');
      }
    }
    return LocalDB.getPackages();
  },

  async addDrivingPackage(pkg: Omit<DrivingPackage, 'id'>): Promise<string> {
    const newId = 'pkg-' + Date.now();
    const finalPkg = { ...pkg, id: newId };
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'drivingPackages', newId), finalPkg);
        return newId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `drivingPackages/${newId}`);
      }
    }
    const currentList = LocalDB.getPackages();
    currentList.push(finalPkg);
    LocalDB.savePackages(currentList);
    return newId;
  },

  async updateDrivingPackage(id: string, pkg: Partial<DrivingPackage>): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await updateDoc(doc(db, 'drivingPackages', id), pkg);
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `drivingPackages/${id}`);
      }
    }
    const currentList = LocalDB.getPackages();
    const updated = currentList.map(item => item.id === id ? { ...item, ...pkg } : item);
    LocalDB.savePackages(updated);
  },

  async deleteDrivingPackage(id: string): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'drivingPackages', id));
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `drivingPackages/${id}`);
      }
    }
    const currentList = LocalDB.getPackages();
    const deleted = currentList.filter(item => item.id !== id);
    LocalDB.savePackages(deleted);
  },

  // --- GALLERY IMAGES CRUD ---
  async getGalleryItems(): Promise<GalleryItem[]> {
    if (isFirebaseSupported && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'gallery'));
        const list: GalleryItem[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ ...doc.data() as GalleryItem, id: doc.id });
        });
        return list;
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'gallery');
      }
    }
    return LocalDB.getGallery();
  },

  async addGalleryItem(item: Omit<GalleryItem, 'id'>): Promise<string> {
    const newId = 'gal-' + Date.now();
    const finalItem = { ...item, id: newId };
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'gallery', newId), finalItem);
        return newId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `gallery/${newId}`);
      }
    }
    const currentList = LocalDB.getGallery();
    currentList.unshift(finalItem);
    LocalDB.saveGallery(currentList);
    return newId;
  },

  async deleteGalleryItem(id: string): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'gallery', id));
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
      }
    }
    const currentList = LocalDB.getGallery();
    const deleted = currentList.filter(item => item.id !== id);
    LocalDB.saveGallery(deleted);
  },

  // --- TESTIMONIALS CRUD ---
  async getTestimonials(): Promise<Testimonial[]> {
    if (isFirebaseSupported && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'testimonials'));
        const list: Testimonial[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ ...doc.data() as Testimonial, id: doc.id });
        });
        return list;
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'testimonials');
      }
    }
    return LocalDB.getTestimonials();
  },

  async addTestimonial(test: Omit<Testimonial, 'id'>): Promise<string> {
    const newId = 'test-' + Date.now();
    const finalTest = { ...test, id: newId };
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'testimonials', newId), finalTest);
        return newId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `testimonials/${newId}`);
      }
    }
    const currentList = LocalDB.getTestimonials();
    currentList.unshift(finalTest);
    LocalDB.saveTestimonials(currentList);
    return newId;
  },

  async updateTestimonial(id: string, test: Partial<Testimonial>): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await updateDoc(doc(db, 'testimonials', id), test);
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `testimonials/${id}`);
      }
    }
    const currentList = LocalDB.getTestimonials();
    const updated = currentList.map(item => item.id === id ? { ...item, ...test } : item);
    LocalDB.saveTestimonials(updated);
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'testimonials', id));
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
      }
    }
    const currentList = LocalDB.getTestimonials();
    const deleted = currentList.filter(item => item.id !== id);
    LocalDB.saveTestimonials(deleted);
  },

  // --- CONFIG DETAILS (HERO TIMELINE & CONTACT) ---
  async getHeroSettings(): Promise<any> {
    if (isFirebaseSupported && db) {
      try {
        const docRef = doc(db, 'configs', 'hero');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data();
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'configs/hero');
      }
    }
    return LocalDB.getHero();
  },

  async updateHeroSettings(data: any): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'configs', 'hero'), data, { merge: true });
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'configs/hero');
      }
    }
    const current = LocalDB.getHero();
    LocalDB.saveHero({ ...current, ...data });
  },

  async getContactSettings(): Promise<any> {
    if (isFirebaseSupported && db) {
      try {
        const docRef = doc(db, 'configs', 'contact');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data();
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'configs/contact');
      }
    }
    return LocalDB.getContact();
  },

  async updateContactSettings(data: any): Promise<void> {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'configs', 'contact'), data, { merge: true });
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'configs/contact');
      }
    }
    const current = LocalDB.getContact();
    LocalDB.saveContact({ ...current, ...data });
  },

  // --- AUTH SERVICES ---
  async login(email: string, password: string): Promise<any> {
    if (isFirebaseSupported && auth) {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    }
    
    // Failsafe Simulation credentials check
    const admin = LocalDB.getAdmin();
    if (email === admin.email && password === 'admin123') {
      localStorage.setItem('apex_auth_session', 'true');
      return admin;
    }
    throw new Error('Invalid email or password. Use email "admin@apex.com" and password "admin123" for demo authentication access.');
  },

  async register(email: string, password: string): Promise<any> {
    if (isFirebaseSupported && auth && db) {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      try {
        await setDoc(doc(db, 'admins', userCredential.user.uid), {
          email: email,
          name: 'Rajiv Chandra',
          createdAt: new Date().toISOString()
        });
      } catch (e) {
        console.warn('Admin doc creation skipped or not allowed: ', e);
      }
      return userCredential.user;
    }
    const newAdmin = {
      uid: 'admin-' + Date.now(),
      name: 'Rajiv Chandra',
      email: email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    };
    LocalDB.saveAdmin(newAdmin);
    localStorage.setItem('apex_auth_session', 'true');
    return newAdmin;
  },

  async logout(): Promise<void> {
    if (isFirebaseSupported && auth) {
      await signOut(auth);
      return;
    }
    localStorage.setItem('apex_auth_session', 'false');
  },

  getAdminProfile(): any {
    return LocalDB.getAdmin();
  },

  async updateAdminProfile(name: string, email: string, imageURL?: string): Promise<void> {
    const admin = LocalDB.getAdmin();
    const updated = { ...admin, name, email, photoURL: imageURL || admin.photoURL };
    
    if (isFirebaseSupported && auth?.currentUser) {
      const user = auth.currentUser;
      await updateProfile(user, { displayName: name, photoURL: imageURL });
      if (email !== user.email) {
        await updateEmail(user, email);
      }
    }
    
    LocalDB.saveAdmin(updated);
  },

  async updateAdminPassword(password: string): Promise<void> {
    if (isFirebaseSupported && auth?.currentUser) {
      await updatePassword(auth.currentUser, password);
    }
    console.log('Password updated successfully.');
  },

  subscribeAuthChanges(callback: (user: any | null) => void): () => void {
    if (isFirebaseSupported && auth) {
      return onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          callback({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'Rajiv Chandra',
            photoURL: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
          });
        } else {
          callback(null);
        }
      });
    }

    // LocalStorage simulation subscription
    const checkState = () => {
      const active = localStorage.getItem('apex_auth_session') === 'true';
      if (active) {
        callback(LocalDB.getAdmin());
      } else {
        callback(null);
      }
    };

    // Run callback instantly, then simulate listener via intervals
    checkState();
    const timerId = setInterval(checkState, 1500);
    return () => clearInterval(timerId);
  }
};
