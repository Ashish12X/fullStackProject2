export default function UserCard({data}) {
  return (
    <div className="py-5 text-2xl bg-white my-2 rounded">
        <h3>Name: {data.name}</h3>
        <h4>Role: {data.role}</h4>
        <h4>Country: {data.country}</h4>
    </div>
  )
}
