import { useSelector } from "react-redux"

export default function UserName() {
  const username = useSelector(state => state.user.username)

  if(!username) return null;

  return (
    <p className="font-semibold text-base text-slate-900 hidden md:block">
      {username}
    </p>
  )
}
