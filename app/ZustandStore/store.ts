import { create } from "zustand";
import { Drinking, EducationLevel, ExerciseLevel, Gender, LookingFor, Religion, Smoking, StarSign } from "@prisma/client";
// app/ZustandStore/uiStore.ts
type UIState = {
  isProfileModalOpen: boolean;
  openProfileModal: () => void;
  closeProfileModal: () => void;
};
type UserState = {
  selectedUser: any | null
  setSelectedUser: (user: any | null) => void
}
type UserIndex = {
  userIndex: number | null
  setUserIndex: (user: any | null) => void
}

export const useUserIndexStore = create<UserIndex>((set) => ({
  userIndex: 0,
  setUserIndex: (user) => set({ userIndex: user +1 }),
}))

export const useUserStore = create<UserState>((set) => ({
  selectedUser: null,
  setSelectedUser: (user) => set({ selectedUser: user }),
}))

export const useUIStore = create<UIState>((set) => ({
  isProfileModalOpen: false,
  openProfileModal: () => set({ isProfileModalOpen: true }),
  closeProfileModal: () => set({ isProfileModalOpen: false }),
}));

interface OnboardingState {

  // current step
  step: number;
  nextStep: () => void;
  prevStep: () => void;

  // Basic Profile Data
  basic: {
    gender: Gender | null;
    age: number;
    location: string;
    hometown: string;
    educationLevel: EducationLevel | null;
    work:string;
  };
  setBasic: (data: Partial<OnboardingState["basic"]>) => void;


  // About You
  about: {
    height: number | null;
    exercise: ExerciseLevel | null;
    drinking: Drinking | null;
    smoking: Smoking | null;
    lookingFor: LookingFor | null;
    religion: Religion | null;
    starSign: StarSign | null;
    languages: string[];
  };
  setAbout: (data: Partial<OnboardingState["about"]>) => void;


  // Profile Content
  profile: {
    bio: string;
    photos: string[];        // uploaded URLs
    interests: string[];
    qualities: string[];
    prompts: {
      question: string;
      answer: string;
    }[];
  };
  setProfile: (data: Partial<OnboardingState["profile"]>) => void;


  // Final Submit
  reset: () => void;
}

interface Photo {
  url?: string;
  preview?: string;
  order?: number;
}

interface PhotoState {
  photos: Photo[];
  setPhotos: (photos: Photo[]) => void;
  addPreviewPhoto: (preview: string) => void;
  updatePhotoUrl: (preview: string, url: string) => void;
}

export const usePhotoStore = create<PhotoState>((set) => ({
  photos: [],

  setPhotos: (photos) => set({ photos }),

  addPreviewPhoto: (preview) =>
    set((state) => ({
      photos: [...state.photos, { preview }],
    })),

  updatePhotoUrl: (preview, url) =>
  set((state) => ({
    photos: state.photos.map((p) =>
      p.preview === preview ? { ...p, url } : p
    ),
  })),

}));

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  nextStep: () => set((s) => ({ step: s.step + 1 })),
  prevStep: () => set((s) => ({ step: s.step - 1 })),
  
  basic: {
    name: "",
    gender: null,
    age: 21,
    location: "",
    hometown: "",
    educationLevel:  null,
    work:""
  },
  setBasic: (data) =>
    set((s) => ({ basic: { ...s.basic, ...data } })),

  about: {
    height: null,
    exercise: null,
    educationLevel: null,
    languages:[],
    drinking: null,
    smoking: null,
    lookingFor: null,
    religion: null,
    starSign: null,
  },
  setAbout: (data) =>
    set((s) => ({ about: { ...s.about, ...data } })),

  profile: {
    bio: "",
    photos: [],
    interests: [],
    qualities: [],
    prompts: [],
    languages: [],
  },
  setProfile: (data) =>
    set((s) => ({ profile: { ...s.profile, ...data } })),

  reset: () =>
    set({
      step: 1,
      basic: {
        gender: null,
        age: 21,
        location: "",
        hometown: "",
        educationLevel:null,
        work:""
      },
      about: {
        height: null,
        exercise: null,
        drinking: null,
        smoking: null,
        lookingFor: null,
        religion: null,
        starSign: null,
        languages:[]
      },
      profile: {
        bio: "",
        photos: [],
        interests: [],
        qualities: [],
        prompts: [],
      },
    }),
}));
