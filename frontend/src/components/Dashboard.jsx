import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

const Dashboard = () => {
    const [customers, setCustomers] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '' });
    const { token, logout } = useContext(AuthContext);

    // Fetch Customers (Read)
    const fetchCustomers = async () => {
        const res = await axios.get('http://localhost:6363/api/customers', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setCustomers(res.data);
    };

    useEffect(() => { fetchCustomers(); }, []);

    // Create Customer
    const handleAdd = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:6363/api/customers', formData, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setFormData({ name: '', email: '', phone: '', company: '' });
        fetchCustomers();
    };

    // Delete Customer
    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:6363/api/customers/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchCustomers();
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-extrabold text-gray-800">CRM Dashboard</h1>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
            </div>

            {/* Add Customer Form */}
            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10 bg-blue-50 p-6 rounded-lg">
                <input type="text" placeholder="Name" className="p-2 border rounded" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <input type="email" placeholder="Email" className="p-2 border rounded" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <input type="text" placeholder="Phone" className="p-2 border rounded" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                <input type="text" placeholder="Company" className="p-2 border rounded" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
                <button className="bg-green-600 text-white rounded font-bold hover:bg-green-700">Add Customer</button>
            </form>

            {/* Customer Table */}
            <div className="overflow-x-auto shadow-md rounded-lg">
                <table className="w-full text-left bg-white">
                    <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Company</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(customer => (
                            <tr key={customer._id} className="border-b hover:bg-gray-50 transition">
                                <td className="p-4">{customer.name}</td>
                                <td className="p-4">{customer.email}</td>
                                <td className="p-4">{customer.company}</td>
                                <td className="p-4">
                                    <button onClick={() => handleDelete(customer._id)} className="text-red-600 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;