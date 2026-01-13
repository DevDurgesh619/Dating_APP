import Main from "../components/main";
import Membership from "../components/membership";
import Sidebar from "../components/sidebar";

export default function Dashboard(){

    return (
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-1 sm:justify-items-normal overflow-hidden">
            <Sidebar/>
            <Main/>
            <Membership/>
        </div>
    )
}