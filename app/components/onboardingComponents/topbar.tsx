import HelpIcon from "@/app/icons/help";
import SettingIcon from "@/app/icons/settings";

export default function Topbar({pageName}:{pageName:string}){

    return(
        <div className="flex justify-between items-center p-4 ">
            <div>
                <span className="font-bold text-2xl text-black">{pageName.charAt(0).toUpperCase()+ pageName.slice(1).toLowerCase()}</span>
            </div>
            <div className="flex gap-4">
                <HelpIcon/>
                <SettingIcon/>
            </div>
        </div>
    )
}