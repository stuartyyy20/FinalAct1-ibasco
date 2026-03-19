import { useState, useEffect } from 'react';
import axios from 'axios';

const HTTPMethodsDemo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '' });

  // GET - Fetch all users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    setLoading(true);
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // DELETE - Remove user
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => {
          // Remove from local state
          setUsers(users.filter(user => user.id !== id));
          console.log('Delete successful:', res.status); // 200 OK
        })
        .catch((err) => {
          console.error('Delete failed:', err.message);
          alert('Failed to delete user: ' + err.message);
        });
    }
  };

  // Start editing
  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({ name: user.name, email: user.email });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingUser(null);
    setEditForm({ name: '', email: '' });
  };

  // PUT - Update user
  const handleUpdate = (id) => {
    axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
      id: id,
      name: editForm.name,
      email: editForm.email,
    })
      .then((res) => {
        // Update local state
        setUsers(users.map(user => 
          user.id === id ? { ...user, name: editForm.name, email: editForm.email } : user
        ));
        setEditingUser(null);
        console.log('Update successful:', res.status); // 200 OK
      })
      .catch((err) => {
        console.error('Update failed:', err.message);
        alert('Failed to update user: ' + err.message);
      });
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">User Management</h1>
      
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 text-left font-semibold text-gray-700">ID</th>
              <th className="p-4 text-left font-semibold text-gray-700">Name</th>
              <th className="p-4 text-left font-semibold text-gray-700">Email</th>
              <th className="p-4 text-left font-semibold text-gray-700">City</th>
              <th className="p-4 text-center font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4">{user.id}</td>
                
                {editingUser === user.id ? (
                  <>
                    <td className="p-4">
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="p-4">
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="p-4">{user.address?.city || 'N/A'}</td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => handleUpdate(user.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-4">{user.name}</td>
                    <td className="p-4">{user.email}</td>
                    <td className="p-4">{user.address?.city || 'N/A'}</td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => startEdit(user)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-center text-gray-600">
        Total Users: {users.length}
      </div>
    </div>
  );
};

export default HTTPMethodsDemo;