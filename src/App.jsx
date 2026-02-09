import Wrapper from "./Wrapper";
import UserCard from './UserCard';
function App() {
  const users = [
    { name: "virat kholi", age: 30, role: "cricketer", country: "india" },
    { name: "rohit", age: 25, role: "batsman", country: "india" },
    { name: "bumrah", age: 35, role: "bowler", country: "india" },
  ];
  return( <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
    <h1 className="text-4xl py-4">User Dashboard</h1>
    <Wrapper title="User List">
      {
        users.map((data,idx)=>
           (<UserCard key={idx} data={data}/>)
        )
      }
    </Wrapper>
  </div>
  );
}

export default App;
