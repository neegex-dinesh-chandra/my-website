import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if(!session){
    return <div>Access Denied. Please login.</div>
  }

  return (
    <div className="container mt-5">
      <h2>Welcome, {session.user.name}</h2>
      <p>Email: {session.user.email}</p>
    </div>
  )
}