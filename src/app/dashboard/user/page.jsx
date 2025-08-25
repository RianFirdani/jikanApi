import { getUserSession } from "@/libs/auth-libs"

const Page = async ()=>{
    const user = await getUserSession()
    return(
        <div>
            <h3>{user.name}</h3>
        </div>
    )
}

export default Page