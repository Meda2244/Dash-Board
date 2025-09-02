import { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from "./components/UserCard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css'; // تم تغيير المسار هنا

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        setUsers(res.data);
      })
      .catch(error => alert(error));
  }, []);

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="main-container">
      <Header />
      <div className="text-center mt-4">
        <h2>User List</h2>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            value={search}
            placeholder="Search by name..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="main">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <UserCard
              key={user.id}
              name={user.name}
              email={user.email}
              avatar={`https://i.pravatar.cc/150?u=${user.id}`}
              id={user.id}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <p>No user with this name</p>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;