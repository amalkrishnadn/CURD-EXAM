import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { addUsers, deleteUser, getUsers, updateUser } from "./allApi";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editData, setEditData] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [addData, setAddData] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const addUser = async () => {
    try {
      const result = await addUsers(addData);

      setUsers([...users, { ...result.data, id: result.data.id }]);

      setAddData({
        first_name: "",
        last_name: "",
        email: "",
      });

      setShowAddForm(false);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchData = async () => {
    try {
      const result = await getUsers();
      setUsers(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleEdit = (user) => {
    setSelectedUser(user.id);

    setEditData({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    });
  };
  const handleUpdate = async () => {
    try {
      await updateUser(selectedUser, editData);

      const updatedUsers = users.map((user) =>
        user.id === selectedUser ? { ...user, ...editData } : user,
      );

      setUsers(updatedUsers);
      setSelectedUser(null);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      const updatedUsers = users.filter((user) => user.id !== id);
      setUsers(updatedUsers);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold">User Management</h1>

      <button
        onClick={() => setShowAddForm(!showAddForm)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add User
      </button>
      {showAddForm && (
        <div className="p-4 border rounded mb-5">
          <h2 className="text-xl font-bold mb-3">Add User</h2>

          <input
            type="text"
            value={addData.first_name}
            onChange={(e) =>
              setAddData({ ...addData, first_name: e.target.value })
            }
            className="border p-2 rounded mr-2"
            placeholder="First Name"
          />

          <input
            type="text"
            value={addData.last_name}
            onChange={(e) =>
              setAddData({ ...addData, last_name: e.target.value })
            }
            className="border p-2 rounded mr-2"
            placeholder="Last Name"
          />

          <input
            type="email"
            value={addData.email}
            onChange={(e) => setAddData({ ...addData, email: e.target.value })}
            className="border p-2 rounded mr-2"
            placeholder="Email"
          />

          <button
            onClick={addUser}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      )}
      <input
        type="text"
        placeholder="Search users..."
        className="border border-gray-300 rounded px-3 py-2 mb-5 w-full outline-none"
      />
      <div>
        {selectedUser && (
          <div className="p-4 border rounded mb-5">
            <h2 className="text-xl font-bold mb-3">Edit User</h2>

            <input
              type="text"
              value={editData.first_name}
              onChange={(e) =>
                setEditData({ ...editData, first_name: e.target.value })
              }
              className="border p-2 rounded mr-2"
              placeholder="First Name"
            />

            <input
              type="text"
              value={editData.last_name}
              onChange={(e) =>
                setEditData({ ...editData, last_name: e.target.value })
              }
              className="border p-2 rounded mr-2"
              placeholder="Last Name"
            />

            <input
              type="email"
              value={editData.email}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
              className="border p-2 rounded mr-2"
              placeholder="Email"
            />

            <button
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          </div>
        )}

        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>ID</TableHeadCell>
              <TableHeadCell>Avatar</TableHeadCell>
              <TableHeadCell>First Name</TableHeadCell>
              <TableHeadCell>Last Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Edit</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>
                  <img src={user.avatar} alt="User Avatar" />
                </TableCell>

                <TableCell>{user.first_name}</TableCell>

                <TableCell>{user.last_name}</TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>
                  <button
                    onClick={() => handleEdit(user)}
                    className="font-medium text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                </TableCell>

                <TableCell>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="font-medium text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Home;
