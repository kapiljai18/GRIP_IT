import React from 'react';

const Users = ({ usersDatabase, setUsersDatabase, user }) => {
  // Security Check
  if (user?.role !== 'admin') {
    return <h2 style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>Access Denied!</h2>;
  }

  const deleteUser = (username) => {
    if (username === user.username) {
      alert("You cannot delete your own admin account!");
      return;
    }
    const confirmDelete = window.confirm(`Are you sure you want to delete ${username}?`);
    if (confirmDelete) {
      setUsersDatabase(usersDatabase.filter(u => u.username !== username));
      alert('User deleted successfully.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#ff6b00', borderBottom: '2px solid #ff6b00', paddingBottom: '10px' }}>
        Registered Users ({usersDatabase.length})
      </h2>

      <div style={{ marginTop: '30px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#222', borderRadius: '8px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #333', textAlign: 'left' }}>
              <th style={tableHeader}>Username</th>
              <th style={tableHeader}>Role</th>
              <th style={tableHeader}>Action</th>
            </tr>
          </thead>
          <tbody>
            {usersDatabase.map((u, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #333' }}>
                <td style={tableCell}>{u.username}</td>
                <td style={tableCell}>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '4px', 
                    backgroundColor: u.role === 'admin' ? '#ff6b00' : '#444',
                    fontSize: '0.8rem'
                  }}>
                    {u.role}
                  </span>
                </td>
                <td style={tableCell}>
                  <button 
                    onClick={() => deleteUser(u.username)} 
                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const tableHeader = { padding: '15px', color: '#ff6b00' };
const tableCell = { padding: '15px', color: '#eee' };

export default Users;