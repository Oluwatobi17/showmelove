import { FaRegCircleUser } from "react-icons/fa6";

export async function UserNav({params}:{
    params: Promise<{username: string}>;
}){
    function toTitleCase(str:string) {
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    const username = (await params).username;
    const link = "/"+username;

    return <nav className="sticky top-0 shadow z-10 bg-[#fef4f8] px-7 max-md:px-5 py-2 flex justify-between items-center">
        <a href={link} className="flex items-center hover:opacity-100">
            <FaRegCircleUser className="text-4xl max-md:text-2xl mr-2" />

            <div>
                <h5 className="font-semibold text-lg max-md:text-sm">{toTitleCase(username)}</h5>    
                <p className="text-gray-500 text-sm mt-0">7,832 supporters</p>
            </div>    
        </a>

        <div className="flex items-center cursor-pointer">
            <a href="/login" className="text-semibold text-sm">Login</a>
        </div>
    </nav>
}