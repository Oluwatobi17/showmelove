import Image from "next/image"
import Spinner from "../../public/spinner-icon-0.gif";

export default function Loading(){
    return <center>
        <Image alt="Loading..." src={Spinner} width={80} height={80} className="mt-10"/>
    </center>
}