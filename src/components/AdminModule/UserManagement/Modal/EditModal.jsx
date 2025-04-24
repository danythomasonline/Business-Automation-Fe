import React, { useEffect, useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import userStore from '../../../../store/userReducer';
import Select from 'react-select';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Spinner } from 'react-bootstrap';
import Loader from '../../../../Common/Loader';

const EditModal = ({ closeModal, showModal = false }) => {
  const { userByIdLoading, userDetail, patchUser, patchUserLoading } =
    userStore();

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    status: '',
  });

  const [errors, setErrors] = useState({});

  const USER_STATUS = {
    DELETED: '0',
    APPROVED: '1',
    PENDING: '2',
    BLOCKED: '3',
  };

  const statusOptions = Object.entries(USER_STATUS).map(([label, value]) => ({
    label,
    value,
  }));

  useEffect(() => {
    if (userDetail) {
      setFormData({
        first_name: userDetail.first_name || '',
        last_name: userDetail.last_name || '',
        email: userDetail.email || '',
        phone_number: userDetail.phone_number || '',
        status: userDetail.status || '',
      });
    }
  }, [userDetail]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue =
      name === 'phone_number' ? value.replace(/\s/g, '') : value;
    setFormData({ ...formData, [name]: sanitizedValue });
  };

  const validate = () => {
    const newErrors = {};

    const trimmedFirstName = formData.first_name.trim();
    const trimmedLastName = formData.last_name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone_number.trim();

    if (!trimmedFirstName) {
      newErrors.first_name = 'First name is required';
    }

    if (!trimmedLastName) {
      newErrors.last_name = 'Last name is required';
    }

    if (!trimmedEmail) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Invalid email format';
    }

    if (!trimmedPhone) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^\d{10,15}$/.test(trimmedPhone)) {
      newErrors.phone_number =
        'Phone number must be 10–15 digits with no spaces';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    patchUser(showModal?.id, formData, null, () => {
      closeModal();
    });
  };

  const renderSkeletonOr = (content) =>
    userByIdLoading ? <Skeleton height={40} /> : content;

  return (
    <CustomModal
      isLoading={userByIdLoading}
      show={showModal}
      closeModal={closeModal}
      header={
        <>
          <h5 className="modal-title">Edit User</h5>
          <button className="btn-close" onClick={closeModal}></button>
        </>
      }
      body={
        <div className="lead-form">
          <form onSubmit={handleSubmit} noValidate>
            <div className="scroll-modal-wrp">
              <div className="container-fluid">
                <div className="row g-3">
                  {/* First Name */}
                  <div className="col-md-6">
                    {renderSkeletonOr(
                      <div className="form-floating">
                        <input
                          type="text"
                          name="first_name"
                          placeholder="First Name"
                          className={`form-control ${
                            errors.first_name ? 'error-border' : ''
                          }`}
                          value={formData.first_name}
                          onChange={handleChange}
                          disabled={userByIdLoading}
                        />
                        <label>
                          First Name <span className="star">*</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Last Name */}
                  <div className="col-md-6">
                    {renderSkeletonOr(
                      <div className="form-floating">
                        <input
                          type="text"
                          name="last_name"
                          placeholder="Last Name"
                          className={`form-control ${
                            errors.last_name ? 'error-border' : ''
                          }`}
                          value={formData.last_name}
                          onChange={handleChange}
                          disabled={userByIdLoading}
                        />
                        <label>
                          Last Name <span className="star">*</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    {renderSkeletonOr(
                      <div className="form-floating">
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                          className={`form-control ${
                            errors.email ? 'error-border' : ''
                          }`}
                          value={formData.email}
                          onChange={handleChange}
                          disabled={userByIdLoading}
                        />
                        <label>
                          Email <span className="star">*</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="col-md-6">
                    {renderSkeletonOr(
                      <div className="form-floating">
                        <input
                          type="text"
                          name="phone_number"
                          placeholder="Phone Number"
                          className={`form-control ${
                            errors.phone_number ? 'error-border' : ''
                          }`}
                          value={formData.phone_number}
                          onChange={handleChange}
                          disabled={userByIdLoading}
                        />
                        <label>
                          Phone Number <span className="star">*</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="col-md-6">
                    {renderSkeletonOr(
                      <div className="form-floating react-select-wrapper">
                        <Select
                          name="status"
                          options={statusOptions}
                          value={statusOptions.find(
                            (opt) => opt.value === formData.status
                          )}
                          onChange={(selected) =>
                            handleChange({
                              target: { name: 'status', value: selected.value },
                            })
                          }
                          classNamePrefix="react-select"
                          isSearchable={false}
                          isDisabled={userByIdLoading}
                        />
                        <label>
                          Status <span className="star">*</span>
                        </label>
                        {errors.status && (
                          <div className="text-danger mt-1">
                            {errors.status}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="two-btn mt-3">
              <button
                type="button"
                className="btn-common close"
                onClick={closeModal}
              >
                Close
              </button>
              <button
                type="submit"
                className="save btn-common green-btn"
                disabled={userByIdLoading || patchUserLoading}
              >
                {patchUserLoading ? <Loader /> : 'Update'}
              </button>
            </div>
          </form>
        </div>
      }
    />
  );
};

export default EditModal;
