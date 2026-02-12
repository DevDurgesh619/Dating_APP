"use client"
import Link from "next/link";
import { Items } from "./items";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Sidebar(){
    const pathname = usePathname();
    const router = useRouter();

    // Prefetch important pages once when sidebar mounts
    useEffect(() => {
        Items.forEach(item => {
            router.prefetch(item.href);
        });
    }, [router]);

    return(
        <div className="border rounded-2xl bg-gray-300 sm:static sm:w-52 sm:h-screen fixed bottom-0 left-0 w-full ">
            <div className="m-2 sm:gap-5 sm:mt-5 flex flex-row sm:flex-col sm:justify-start sm:items-center justify-around items-center gap-2 ">
                <div className="hidden sm:block">Logo</div>

                {Items.map((item,index) => {
                    const active = pathname.startsWith(item.href)

                    return(
                        <div
                            className={`sm:w-full justify-start ${item.hideOnMobile ? "hidden sm:flex" : "flex"}`}
                            key={index}
                        >
                            <Link
                                href={item.href}
                                onMouseEnter={() => router.prefetch(item.href)}   // hover prefetch
                            >
                                <div className={`p-2 sm:w-36 inline-flex rounded-xl my-2 cursor-pointer
                                    ${active ? "bg-blue-500 text-white" : "hover:bg-gray-200"}
                                `}>
                                    {item.component}
                                </div>
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}
