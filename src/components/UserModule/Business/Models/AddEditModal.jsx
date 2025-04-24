import React, { useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';

const AddEditModal = ({ closeModal, showModal = false, isEdit = false }) => {
  const [formData, setFormData] = useState({ name: '', status: '' });
  const [errors, setErrors] = useState({ name: '', status: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = { name: '', status: '' };
    let valid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }
    if (isEdit && !formData.status) {
      newErrors.status = 'Status is required';
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    // TODO: call patchCategory / postCategory here
  };

  /* ---------- reusable render blocks ---------- */
  const renderHeader = () => (
    <h5 className="modal-title">{isEdit ? 'Edit Business' : 'Add Business'}</h5>
  );

  const renderBody = () => (
    <form className="form-wrp">
      {/* Row: Project name */}
      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="projectName" className="form-label req">
              Project name
            </label>
            <input
              id="projectName"
              name="projectName"
              type="text"
              className="form-control"
              placeholder=""
            />
          </div>
        </div>
      </div>

      {/* Row: URL */}
      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="url" className="form-label req">
              URL
            </label>
            <input
              id="url"
              name="url"
              type="text"
              className="form-control"
              placeholder=""
            />
          </div>
        </div>
      </div>

      {/* Row: Category + Sub‑category */}
      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="category" className="form-label req">
              Category
            </label>
            <input
              id="category"
              name="category"
              type="text"
              className="form-control"
              placeholder=""
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="subCategory" className="form-label req">
              Sub category
            </label>
            <input
              id="subCategory"
              name="subCategory"
              type="text"
              className="form-control"
              placeholder=""
            />
          </div>
        </div>
      </div>

      {/* Row: Description */}
      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="description" className="form-label req">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="form-control"
            ></textarea>
          </div>
        </div>
      </div>

      {/* Row: Upload widget */}
      <div className="row">
        <div className="col">
          <div className="upload-wrp">
            <div className="delete-blk">
              <button type="button" className="btn btn-delete">
                <img src="./img/delete-icon-upload.svg" alt="" />
              </button>
            </div>

            <div className="inner-blk">
              <div className="logo-view">
                <img src="./img/client-logo.png" alt="" />
              </div>

              <div className="info-box">
                <span className="file-name">Abstract Logo.jpg</span>
                <span className="file-size">540&nbsp;KB</span>
              </div>

              <div className="progress-box">
                <div
                  className="progress"
                  role="progressbar"
                  aria-label="Example with label"
                  aria-valuenow="25"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div className="progress-bar" style={{ width: '50%' }}></div>
                </div>
                <span className="progress-perc">50%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row: Logo gallery */}
      <div className="row">
        <div className="col">
          <a href="#!" className="create-link link">
            Create Logo
          </a>

          <div className="logo-listing-blk">
            {['client-logo', 'client-logo2', 'client-logo3', 'client-logo'].map(
              (file, i) => (
                <div className="logos" key={i}>
                  <img src={`./img/${file}.png`} alt="" />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </form>
  );

  return (
    <CustomModal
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
