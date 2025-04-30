import React, { useState } from 'react';
import ContactReducer from '../../../store/contactusReducer.js';
export const Contactus = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // Clear error on input
  };
  const { postContactUs, isLoading } = ContactReducer();
  const handleSubmit = async (e) => {
    console.log('e', e, formData);
    e.preventDefault();

    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.description.trim())
      newErrors.description = 'Description is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Call postContactUs from the store
      await postContactUs(formData);

      // Reset form on success
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        description: '',
      });
      setErrors({});
    } catch (err) {
      console.error('Error submitting contact form:', err);
    }
  };

  return (
    <section className="contact-wrap">
      <div className="contact-position-wrap">
        <div className="container custom-container">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <div className="input-wrap">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    className="txt"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && (
                    <span className="error-border">{errors.firstName}</span>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-wrap">
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="txt"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && (
                    <span className="error-border">{errors.lastName}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="input-wrap">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    className="txt"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="error-border">{errors.email}</span>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-wrap">
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number (optional)"
                    className="txt"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div >
                <div className="input-wrap">
                  <textarea
                    name="description"
                    placeholder="Description"
                    className="txtarea"
                    value={formData.description}
                    onChange={handleChange}
                  ></textarea>
                  {errors.description && (
                    <span className="error-border">{errors.description}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <div className="button-wrap">
                  <button
                    type="submit"
                    className="btn btn-blue-grad"
                    disabled={isLoading}
                  >
                    <span>{isLoading ? 'Sending...' : 'Send'}</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
