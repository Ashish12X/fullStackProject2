export default function Wrapper({title,children}) {
  return (
    <div>
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <div className=" p-4 rounded shadow">{children}</div>
    </div>
  )
}
