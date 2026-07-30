import { useEffect, useState } from "react";
import API from "../services/api";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
  });

  const fetchClients = async () => {
    try {
      const res = await API.get("/clients");
      setClients(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/clients", form);

      alert("Client Added Successfully");

      setForm({
        fullName: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        address: "",
      });

      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Clients
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-8"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
          />

          <input
            className="border p-2 rounded"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            className="border p-2 rounded"
            placeholder="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            className="border p-2 rounded"
            placeholder="Age"
            name="age"
            value={form.age}
            onChange={handleChange}
          />

          <input
            className="border p-2 rounded"
            placeholder="Gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
          />

          <input
            className="border p-2 rounded"
            placeholder="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <button
          className="bg-blue-600 text-white px-6 py-2 rounded mt-5"
        >
          Add Client
        </button>
      </form>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Gender</th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
            <tr
              key={client._id}
              className="text-center border-b"
            >
              <td className="p-3">{client.fullName}</td>
              <td>{client.email}</td>
              <td>{client.phone}</td>
              <td>{client.age}</td>
              <td>{client.gender}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}