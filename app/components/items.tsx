import {
  PlaneIcon,
  MusicIcon,
  CameraIcon,
  DumbbellIcon,
  BookIcon,
  CoffeeIcon,
  FilmIcon,
  GamepadIcon,
  UtensilsIcon,
  MountainIcon,
  HeartIcon,
  CircleDot,
} from "lucide-react";
import PlusIcon from "../icons/plus";
import { ChatItem, DiscoverItem, LogoutItem, MatchItem, People, ProfileItem, SettingItem } from "./itemsComp";
import {
  Smile,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
  Zap,
  Target,
  Brain,
  Palette,
  Sun,
  Eye,
  Compass,
  Users,
  Handshake,
  Sparkles,
  Clock,
  Ear,
} from "lucide-react";

export const Items = [
  { component: <ProfileItem/>, hideOnMobile: false ,href: "/profile"},
  { component: <DiscoverItem/>, hideOnMobile: false ,href: "/discover"},
  {component: <People/>,hidenOnMobile: false, href: "/people" },
  { component: <ChatItem/>, hideOnMobile: false ,href: "/chat"},
  { component: <MatchItem/>, hideOnMobile: false,href: "/match" },
  { component: <SettingItem/>, hideOnMobile: true ,href: "/setting"},
  { component: <LogoutItem/>, hideOnMobile: true ,href: "/logout"},
]
export const Interests = [
  { name: "Cricket", icon: <GamepadIcon />, plus: <PlusIcon /> },
  { name: "Travel", icon: <PlaneIcon />, plus: <PlusIcon /> },
  { name: "Music", icon: <MusicIcon />, plus: <PlusIcon /> },
  { name: "Photography", icon: <CameraIcon />, plus: <PlusIcon /> },
  { name: "Gym & Fitness", icon: <DumbbellIcon />, plus: <PlusIcon /> },
  { name: "Reading", icon: <BookIcon />, plus: <PlusIcon /> },
  { name: "Coffee Lover", icon: <CoffeeIcon />, plus: <PlusIcon /> },
  { name: "Movies", icon: <FilmIcon />, plus: <PlusIcon /> },
  { name: "Gaming", icon: <GamepadIcon />, plus: <PlusIcon /> },
  { name: "Foodie", icon: <UtensilsIcon />, plus: <PlusIcon /> },
  { name: "Hiking", icon: <MountainIcon />, plus: <PlusIcon /> },
  { name: "Dating & Romance", icon: <HeartIcon />, plus: <PlusIcon /> },
];
export const Qualities = [
  { name: "Humor", icon: <Smile />, plus: <PlusIcon /> },
  { name: "Kindness", icon: <HeartHandshake />, plus: <PlusIcon /> },
  { name: "Honesty", icon: <ShieldCheck />, plus: <PlusIcon /> },
  { name: "Loyalty", icon: <UserCheck />, plus: <PlusIcon /> },
  { name: "Confidence", icon: <Zap />, plus: <PlusIcon /> },
  { name: "Ambition", icon: <Target />, plus: <PlusIcon /> },
  { name: "Empathy", icon: <Brain />, plus: <PlusIcon /> },
  { name: "Creativity", icon: <Palette />, plus: <PlusIcon /> },
  { name: "Optimism", icon: <Sun />, plus: <PlusIcon /> },
  { name: "Emotional Intelligence", icon: <Eye />, plus: <PlusIcon /> },
  { name: "Respectful", icon: <Handshake />, plus: <PlusIcon /> },
  { name: "Adventurous", icon: <Compass />, plus: <PlusIcon /> },
  { name: "Supportive", icon: <Users />, plus: <PlusIcon /> },
  { name: "Open-Minded", icon: <Sparkles />, plus: <PlusIcon /> },
  { name: "Reliable", icon: <Clock />, plus: <PlusIcon /> },
  { name: "Good Listener", icon: <Ear />, plus: <PlusIcon /> },

  // fallback icons
  { name: "Positive Energy", icon: <CircleDot />, plus: <PlusIcon /> },
];
