import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/project";

const ProjectTable = () => {
  const [projects, setProjects] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [form, setForm] = useState({
    contractor_name: "",
    contractor_number: "",
    contractor_email: "",
    contractor_image: "",
    building_image: "",
    spent_amount: "",
    location: "",
  });

  // Fetch all projects
  const fetchProjects = () => {
    axios.get(API).then((res) => setProjects(res.data));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create / Update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      axios
        .put(`${API}/${currentId}`, form)
        .then(() => {
          fetchProjects();
          setModalOpen(false);
        })
        .catch((err) => console.log(err));
    } else {
      axios
        .post(API, form)
        .then(() => {
          fetchProjects();
          setModalOpen(false);
        })
        .catch((err) => console.log(err));
    }
  };

  // Delete item
  const deleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      axios.delete(`${API}/${id}`).then(() => fetchProjects());
    }
  };

  // Open edit modal
  const openEdit = (project) => {
    setIsEditing(true);
    setCurrentId(project.id);
    setForm(project);
    setModalOpen(true);
  };

  // Open create modal
  const openCreate = () => {
    setIsEditing(false);
    setForm({
      contractor_name: "",
      contractor_number: "",
      contractor_email: "",
      contractor_image: "",
      building_image: "",
      spent_amount: "",
      location: "",
    });
    setModalOpen(true);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Projects CRUD Table</h1>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
        onClick={openCreate}
      >
        + Add Project
      </button>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Contractor</th>
              <th className="border p-2">Number</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Contractor Image</th>
              <th className="border p-2">Building Image</th>
              <th className="border p-2">Amount Spent</th>
              <th className="border p-2">Location</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.id}</td>
                <td className="border p-2">{p.contractor_name}</td>
                <td className="border p-2">{p.contractor_number}</td>
                <td className="border p-2">{p.contractor_email}</td>
                <td className="border p-2">
                  <img
                    src={p.contractor_image}
                    className="w-20 h-20 object-cover rounded"
                    alt=""
                  />
                </td>
                <td className="border p-2">
                  <img
                    src={p.building_image}
                    className="w-20 h-20 object-cover rounded"
                    alt=""
                  />
                </td>
                <td className="border p-2">{p.spent_amount}</td>
                <td className="border p-2">{p.location}</td>
                <td className="border p-2">
                  <button
                    className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                    onClick={() => openEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded"
                    onClick={() => deleteProject(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <form className="bg-white p-6 rounded w-96" onSubmit={handleSubmit}>
            <h2 className="text-xl mb-4">
              {isEditing ? "Edit Project" : "Add Project"}
            </h2>

            {Object.keys(form).map((key) => (
              <input
                key={key}
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={key.replace("_", " ").toUpperCase()}
                className="border w-full p-2 rounded mb-3"
                required
              />
            ))}

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-3 py-1 rounded bg-gray-400"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-3 py-1 rounded bg-blue-600 text-white"
              >
                {isEditing ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProjectTable;
