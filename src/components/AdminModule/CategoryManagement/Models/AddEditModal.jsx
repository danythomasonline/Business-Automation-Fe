import React, { useEffect, useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import categoryStore from '../../../../store/categoryReducer';
import Select from 'react-select';

const AddEditModal = ({ closeModal, showModal = false, isEdit = false }) => {
  const {
    isLoading,
    categoryDetail,
    postCategory,
    patchCategory,
    isGetByIdLoading,
  } = categoryStore();
  console.log('isGetByIdLoading', isGetByIdLoading);

  const [formData, setFormData] = useState({
    name: '',
    status: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    status: '',
  });

  const CATEGORY_STATUS = {
    APPROVED: '1',
    PENDING: '2',
    BLOCKED: '3',
  };

  const statusOptions = Object.keys(CATEGORY_STATUS).map((key) => ({
    label: key,
    value: CATEGORY_STATUS[key],
  }));

  useEffect(() => {
    if (isEdit && categoryDetail) {
      setFormData({
        name: categoryDetail?.name || '',
        status: categoryDetail?.status || '',
      });
    } else {
      setFormData({ name: '', status: '' });
    }
    setErrors({ name: '', status: '' });
  }, [categoryDetail, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', status: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (isEdit && !formData.status) {
      newErrors.status = 'Status is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEdit) {
      patchCategory(showModal?.id, formData);
    } else {
      postCategory({ name: formData?.name });
    }
  };

  const renderHeader = () => (
    <>
      <h5 className="modal-title" id="addStoreModalLabel">
        {isEdit ? 'Edit Category' : 'Add Category'}
      </h5>
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="modal"
        aria-label="Close"
        onClick={closeModal}
      ></button>
    </>
  );

  const renderBody = () => (
    <div className="lead-form">
      <form onSubmit={handleSubmit}>
        <div className="scroll-modal-wrp">
          <div className="form-floating desig-inp">
            <input
              type="text"
              className={`form-control ${errors.name ? 'error-border' : ''}`}
              id="floatingName"
              placeholder="Category Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            <label htmlFor="floatingName">
              Name <span className="star">*</span>
            </label>
          </div>

          {isEdit && (
            <div className="form-floating floating-label-select desig-inp react-select-wrapper">
              <Select
                id="floatingStatus"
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
                className={`react-select ${
                  errors.status ? 'error-border' : ''
                }`}
                classNamePrefix="react-select"
                isSearchable={false}
              />
              <label className="floating" htmlFor="floatingStatus">
                Status <span className="star">*</span>
              </label>
            </div>
          )}
        </div>
        <div className="two-btn">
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
            disabled={isLoading || isGetByIdLoading}
          >
            {isLoading ? (
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
            ) : null}
            {isEdit ? 'Update' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <CustomModal
      isLoading={isLoading}
      className="modal fade add-asset-modal"
      dialgName="modal-dialog modal-dialog-centered create-modal"
      contentClassName="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
      defaultHeader={isEdit ? 'Edit Category' : 'Add Category'}
    />
  );
};

export default AddEditModal;
