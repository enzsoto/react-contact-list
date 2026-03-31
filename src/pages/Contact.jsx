import { Link, useNavigate, useParams } from "react-router-dom";
import { Container } from "../components/Container";
import useGlobalReducer from "../context/contact/ContactContextProvider";
import { useEffect, useState } from "react";

export const Contact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { contact, createNewContact, actualizeContact } = useGlobalReducer();

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    if (!id) {
      setFormData({
        fullName: "",
        address: "",
        phone: "",
        email: "",
      });
      return;
    }

    const selectedContact = contact.contacts.find((item) => item.id === id);

    if (selectedContact) {
      setFormData({
        fullName: selectedContact.fullName || "",
        address: selectedContact.address || "",
        phone: selectedContact.phone || "",
        email: selectedContact.email || "",
      });
    }
  }, [id, contact.contacts]);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const action = id
      ? actualizeContact(id, formData)
      : createNewContact(formData);

    action
      .then(() => {
        setFormData({
          fullName: "",
          address: "",
          phone: "",
          email: "",
        });

        navigate("/");
      })
      .catch(console.error);
  };

  return (
    <Container>
      <div className="row">
        <div className="col-12">
          <h3 className="w-100 p-3 text-center">Add a New Contact</h3>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <form onSubmit={handleSubmit}>
            <div className="form-group pb-2">
              <label htmlFor="fullName" className="pb-2">
                Full Name
              </label>
              <input
                type="text"
                className="form-control"
                id="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group pb-2">
              <label htmlFor="email" className="pb-2">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group pb-2">
              <label htmlFor="phone" className="pb-2">
                Phone
              </label>
              <input
                type="text"
                className="form-control"
                id="phone"
                placeholder="Enter Phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group pb-2">
              <label htmlFor="address" className="pb-2">
                Address
              </label>
              <input
                type="text"
                className="form-control"
                id="address"
                placeholder="Enter Address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 text-center">
              Save
            </button>
          </form>
        </div>

        <div className="row">
          <div className="col-3 p-2">
            <Link to="/" className="btn btn-secondary w-100 text-center">
              Get back to contacts
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
};
