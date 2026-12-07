import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Sprout,
  Store,
  Truck,
} from "lucide-react";

import Swal from "sweetalert2";
import "./About.css";

const ABOUT_API = "http://localhost:5000/gateway/menu/About";
const ABOUT_FEATURE_API =
  "http://localhost:5000/gateway/menu/AboutFeature";

const defaultForm = {
  imagePath: "",
  title: "",
  description: "",
};

const defaultFeatureForm = {
  aboutId: 0,
  imagePath: "",
  title: "",
  description: "",
};

async function readResponse(response) {
  const text = await response.text();

  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function getArray(data) {
  if (Array.isArray(data)) return data;

  if (data && typeof data === "object") {
    if (Array.isArray(data.data)) return data.data;
    if (Array.isArray(data.items)) return data.items;
    if (Array.isArray(data.result)) return data.result;
  }

  return [];
}

const About = ({ isLoggedIn = false }) => {
  const [about, setAbout] = useState(null);
  const [features, setFeatures] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formType, setFormType] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({ ...defaultForm });
  const [featureForm, setFeatureForm] = useState({
    ...defaultFeatureForm,
  });

  const [error, setError] = useState("");

  const getHeaders = () => {
    const token = localStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  // Fetch About
  const fetchAbout = async () => {
    const response = await fetch(ABOUT_API, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      const result = await readResponse(response);
      throw new Error(
        typeof result === "string"
          ? result
          : result?.message || "Unable to load About information."
      );
    }

    const data = await readResponse(response);
    const list = getArray(data);
    const currentAbout = list.length ? list[0] : null;

    setAbout(currentAbout);
    return currentAbout;
  };

  // Fetch About Features
  const fetchFeatures = async (aboutId) => {
    if (!aboutId) {
      setFeatures([]);
      return;
    }

    const response = await fetch(ABOUT_FEATURE_API, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      const result = await readResponse(response);
      throw new Error(
        typeof result === "string"
          ? result
          : result?.message || "Unable to load About features."
      );
    }

    const data = await readResponse(response);
    const list = getArray(data);

    const filtered = list.filter(
      (item) => Number(item.aboutId) === Number(aboutId)
    );

    setFeatures(filtered);
  };

  // Load all data
  const loadData = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError("");

    try {
      const currentAbout = await fetchAbout();

      if (currentAbout?.id) {
        await fetchFeatures(currentAbout.id);
      } else {
        setFeatures([]);
      }
    } catch (err) {
      console.error("Load About Error:", err);
      setError(err.message || "Unable to load information.");
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleAuthChanged = () => {
      if (!isLoggedIn) {
        setFormType(null);
        setEditingId(null);
      }

      loadData();
    };

    window.addEventListener("authChanged", handleAuthChanged);

    return () => {
      window.removeEventListener("authChanged", handleAuthChanged);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  // Feature icon
  const getFeatureIcon = (title = "") => {
    const value = title.toLowerCase();

    if (
      value.includes("branch") ||
      value.includes("store") ||
      value.includes("location")
    ) {
      return <Store size={38} strokeWidth={1.5} />;
    }

    if (value.includes("deliver") || value.includes("truck")) {
      return <Truck size={38} strokeWidth={1.5} />;
    }

    return <Sprout size={38} strokeWidth={1.5} />;
  };

  // Open About form
  const openAboutForm = (item = null) => {
    if (!isLoggedIn) return;

    setError("");
    setEditingId(item?.id ?? null);
    setFormType("about");

    setForm(
      item
        ? {
            imagePath: item.imagePath ?? "",
            title: item.title ?? "",
            description: item.description ?? "",
          }
        : { ...defaultForm }
    );
  };

  // Open Feature form
  const openFeatureForm = (item = null) => {
    if (!isLoggedIn) return;

    if (!about?.id) {
      Swal.fire({
        icon: "warning",
        title: "About Information Required",
        text: "Please add About information first.",
      });
      return;
    }

    setError("");
    setEditingId(item?.id ?? null);
    setFormType("feature");

    setFeatureForm(
      item
        ? {
            aboutId: about.id,
            imagePath: item.imagePath ?? "",
            title: item.title ?? "",
            description: item.description ?? "",
          }
        : {
            ...defaultFeatureForm,
            aboutId: about.id,
          }
    );
  };

  // Close form
  const closeForm = () => {
    setFormType(null);
    setEditingId(null);
    setForm({ ...defaultForm });
    setFeatureForm({ ...defaultFeatureForm });
  };

  // Handle input changes
  const handleFeatureChange = (e) => {
    const { name, value } = e.target;

    setFeatureForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAboutChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save About / Feature
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn || !formType || saving) return;

    if (formType === "feature" && !about?.id) {
      Swal.fire({
        icon: "warning",
        title: "Warning",
        text: "Please add About information first.",
      });
      return;
    }

    setSaving(true);
    setError("");

    const savedType = formType;
    const currentEditingId = editingId;
    const isAbout = savedType === "about";

    try {
      const apiUrl = isAbout ? ABOUT_API : ABOUT_FEATURE_API;

      const body = isAbout
        ? form
        : {
            aboutId: about.id,
            imagePath: featureForm.imagePath,
            title: featureForm.title,
            description: featureForm.description,
          };

      const url = currentEditingId
        ? `${apiUrl}/${currentEditingId}`
        : apiUrl;

      const response = await fetch(url, {
        method: currentEditingId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(body),
      });

      const result = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof result === "string"
            ? result
            : result?.message || "Unable to save information."
        );
      }

      closeForm();
      await loadData(false);

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: isAbout
          ? currentEditingId
            ? "About updated successfully!"
            : "About added successfully!"
          : currentEditingId
          ? "Feature updated successfully!"
          : "Feature added successfully!",
        confirmButtonColor: "#3085d6",
      });
    } catch (err) {
      console.error("Save Error:", err);

      Swal.fire({
        icon: "error",
        title: "Error!",
        text: err.message || "Unable to save information.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Delete About
  const deleteAbout = async () => {
    if (!about?.id || !isLoggedIn) return;

    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete About information?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete!",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      const response = await fetch(`${ABOUT_API}/${about.id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const result = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof result === "string"
            ? result
            : result?.message || "Unable to delete About information."
        );
      }

      await loadData(false);

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "About information deleted successfully.",
      });
    } catch (err) {
      console.error("Delete About Error:", err);

      Swal.fire({
        icon: "error",
        title: "Error!",
        text: err.message || "Unable to delete About.",
      });
    }
  };

  // Delete Feature
  const deleteFeature = async (id) => {
    if (!isLoggedIn || !about?.id || deletingId !== null) return;

    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this feature?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete!",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    setDeletingId(id);

    try {
      const response = await fetch(`${ABOUT_FEATURE_API}/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const result = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof result === "string"
            ? result
            : result?.message || "Unable to delete feature."
        );
      }

      await fetchFeatures(about.id);

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Feature deleted successfully.",
      });
    } catch (err) {
      console.error("Delete Feature Error:", err);

      Swal.fire({
        icon: "error",
        title: "Error!",
        text: err.message || "Unable to delete feature.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  // Loading
  if (loading) {
    return (
      <section className="about" id="about">
        <p>Loading About Us...</p>
      </section>
    );
  }

  return (
    <section className="about" id="about">
      <h1 className="heading">
        About Us
        <span>Why Choose Us</span>
      </h1>

      {error && <p className="about-error">{error}</p>}

      {/* About Admin Actions */}
      {isLoggedIn && (
        <div className="about-admin-actions">
          {about ? (
            <>
              <button
                type="button"
                className="admin-icon edit"
                onClick={() => openAboutForm(about)}
                title="Edit About"
              >
                <Pencil size={20} />
              </button>

              <button
                type="button"
                className="admin-icon delete"
                onClick={deleteAbout}
                title="Delete About"
              >
                <Trash2 size={20} />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="admin-icon add"
              onClick={() => openAboutForm()}
              title="Add About"
            >
              <Plus size={22} />
            </button>
          )}
        </div>
      )}

      {/* About Content */}
      {about ? (
        <div className="row">
          <div className="image">
            {about.imagePath && (
              <img
                src={about.imagePath}
                alt={about.title || "About"}
              />
            )}
          </div>

          <div className="content">
            <h3>{about.title}</h3>

            <p>{about.description}</p>

            <a href="#menu" className="btn">
              Read More
            </a>

            {/* About Features */}
            <div className="icons-container">
              {features.map((item) => (
                <div className="icons" key={item.id}>
                  {isLoggedIn && (
                    <div className="feature-admin-actions">
                      <button
                        type="button"
                        className="admin-icon edit"
                        onClick={() => openFeatureForm(item)}
                        title="Edit Feature"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="admin-icon delete"
                        onClick={() => deleteFeature(item.id)}
                        title="Delete Feature"
                        disabled={deletingId === item.id}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}

                  <div className="icon-wrapper">
                    {getFeatureIcon(item.title)}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}

              {isLoggedIn && (
                <button
                  type="button"
                  className="admin-icon add"
                  onClick={() => openFeatureForm()}
                  title="Add Feature"
                >
                  <Plus size={22} />
                  <span>Add Feature</span>
                </button>
              )}
            </div>

            {features.length === 0 && (
              <p>No features available yet.</p>
            )}
          </div>
        </div>
      ) : (
        isLoggedIn && (
          <div className="about-empty">
            <p>About information has not been added.</p>

            <button
              type="button"
              className="admin-icon add"
              onClick={() => openAboutForm()}
            >
              <Plus size={20} />
              Add About Information
            </button>
          </div>
        )
      )}

      {/* Add / Edit Modal */}
      {formType && isLoggedIn && (
        <div className="about-overlay" onClick={closeForm}>
          <div
            className="about-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>
                {editingId ? "Edit" : "Add"}{" "}
                {formType === "about" ? "About" : "Feature"}
              </h3>

              <button
                type="button"
                onClick={closeForm}
                className="modal-close"
                disabled={saving}
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {formType === "feature" && (
                <>
                  <label>About ID</label>
                  <input
                    type="number"
                    name="aboutId"
                    value={featureForm.aboutId}
                    readOnly
                  />
                </>
              )}

              <label>Image URL</label>
              <input
                type="url"
                name="imagePath"
                value={
                  formType === "about"
                    ? form.imagePath
                    : featureForm.imagePath
                }
                placeholder="Enter image URL"
                onChange={
                  formType === "about"
                    ? handleAboutChange
                    : handleFeatureChange
                }
              />

              <label>Title</label>
              <input
                type="text"
                name="title"
                value={
                  formType === "about"
                    ? form.title
                    : featureForm.title
                }
                placeholder="Enter title"
                onChange={
                  formType === "about"
                    ? handleAboutChange
                    : handleFeatureChange
                }
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={
                  formType === "about"
                    ? form.description
                    : featureForm.description
                }
                placeholder="Enter description"
                onChange={
                  formType === "about"
                    ? handleAboutChange
                    : handleFeatureChange
                }
                required
              />

              <button
                type="submit"
                className="about-save"
                disabled={saving}
              >
                <Save size={18} />
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update"
                  : "Save"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;