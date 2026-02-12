import { Users } from "lucide-react"
import ChatIcon from "../icons/chat"
import DiscoverIcon from "../icons/discover"
import HeartIcon from "../icons/heart"
import LogoutIcon from "../icons/logout"
import ProfileIcon from "../icons/profile"
import SettingIcon from "../icons/settings"
const SameForAll = "flex items-center gap-3 w-full ";
const hiddenClass="hidden sm:inline-block"
export function ProfileItem() {
    return (
        <div className={SameForAll}>
            <ProfileIcon />
            <span className={hiddenClass}>Profile</span>
        </div>
    );
}

export function SettingItem() {
    return (
        <div className="items-center gap-3 w-full hidden sm:flex ">
            <SettingIcon />
            <span className={hiddenClass}>Settings</span>
        </div>
    );
}

export function ChatItem() {
    return (
        <div className={SameForAll}>
            <ChatIcon />
            <span className={hiddenClass}>Chat</span>
        </div>
    );
}

export function MatchItem() {
    return (
        <div className={SameForAll}>
            <HeartIcon />
            <span className={hiddenClass}>Match</span>
        </div>
    );
}

export function DiscoverItem() {
    return (
        <div className={SameForAll}>
            <DiscoverIcon />
            <span className={hiddenClass}>Discover</span>
        </div>
    );
}
export function People(){
    return (
        <div className={SameForAll}>
            <Users/>
            <span className={hiddenClass}>People</span>
        </div>
    )
}
export function LogoutItem() {
    return (
        <div className="items-center gap-3 w-full hidden sm:flex ">
            <LogoutIcon />
            <span className={hiddenClass}>Logout</span>
        </div>
    );
}
//intrests Components
