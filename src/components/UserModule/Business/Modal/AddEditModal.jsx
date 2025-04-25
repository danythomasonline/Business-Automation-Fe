import React, { useState, useMemo } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import businessStore from '../../../../store/businessReducer';

const CATEGORIES = ['Design', 'Development', 'Marketing', 'Other'];
const SUB_CATEGORIES = {
  Design: ['Logo', 'Branding', 'UI/UX', 'Other'],
  Development: ['Frontend', 'Backend', 'DevOps', 'Other'],
  Marketing: ['SEO', 'Content', 'Social', 'Other'],
  Other: ['Other'],
};

export default function AddEditModal({
  closeModal,
  showModal = false,
  isEdit,
}) {
  const [formData, setFormData] = useState({
    projectName: '',
    url: '',
    category: '',
    subCategory: '',
    description: '',
    logoList: [],
    descType: '',
    manual_desc: '',
  });
  const { postBusiness } = businessStore();

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'descType' && (value === 'auto' || value === 'ai')) {
      const updatedData = { ...formData, [name]: value };

      if (validate(updatedData)) {
        setFormData(updatedData);

        if (value === 'auto') {
          postBusiness({
            project_name: updatedData.projectName,
            url: updatedData.url,
          });
        }

        if (value === 'ai') {
          postBusiness({
            project_name: updatedData.projectName,
            category: updatedData.category,
            sub_category: updatedData.subCategory,
            manual_desc: updatedData.description,
          });
        }
      }

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const _errors = {};

    if (!formData.projectName.trim())
      _errors.projectName = 'Project name required';

    if (formData.descType === 'auto') {
      if (!formData.url.trim()) _errors.url = 'URL is required';
    }

    if (formData.descType === 'ai') {
      if (!formData.category) _errors.category = 'Category required';
      if (!formData.subCategory) _errors.subCategory = 'Sub-category required';
      if (!formData.description.trim())
        _errors.description = 'Description required';
    }

    setErrors(_errors);
    return !Object.keys(_errors).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // if (!validate()) return;

    closeModal();
  };

  const subCategoryOptions = useMemo(
    () => SUB_CATEGORIES[formData.category] || [],
    [formData.category]
  );

  const renderHeader = () => (
    <h1 className="modal-title fs-5">
      {isEdit ? 'Edit Business' : 'Add Business'}
    </h1>
  );
  const handleGenerateDesc = () => {
    const generated = `Auto generated description for ${formData.url}`;
    setFormData((prev) => ({
      ...prev,
      generatedDesc: generated,
      description: generated,
    }));
  };

  const handleDeleteFile = () => {
    setFormData((prev) => ({
      ...prev,
      uploadPreview: '',
      fileName: '',
      fileSize: '',
      uploadProgress: 0,
    }));
  };

  const handleCreateLogo = () => {
    const newLogo = 'https://dummyimage.com/100x100/000/fff&text=Logo';
    setFormData((prev) => ({
      ...prev,
      logoList: [...(prev.logoList || []), newLogo],
    }));
  };
  const renderBody = () => (
    <div className="form-wrp">
      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="projectName" className="form-label req">
              Project name
            </label>
            <input
              type="text"
              id="projectName"
              name="projectName"
              className={`form-control ${
                errors.projectName ? 'error-border' : ''
              }`}
              value={formData.projectName}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="url" className="form-label req">
              URL
            </label>
            <input
              type="text"
              id="url"
              name="url"
              className={`form-control ${errors.url ? 'error-border' : ''}`}
              value={formData.url}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="category" className="form-label req">
              Category
            </label>
            <select
              id="category"
              name="category"
              className={`form-select ${errors.category ? 'error-border' : ''}`}
              value={formData.category}
              onChange={(e) => {
                handleChange(e);
                setFormData((prev) => ({ ...prev, subCategory: '' }));
              }}
            >
              <option value="">Select…</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {formData.category === 'Other' && (
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Enter custom category"
                value={formData.categoryCustom || ''}
                name="categoryCustom"
                onChange={handleChange}
              />
            )}
          </div>
        </div>
        {console.log('errors', errors)}
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="subCategory" className="form-label req">
              Sub category
            </label>
            <select
              id="subCategory"
              name="subCategory"
              className={`form-select ${
                errors.subCategory ? 'error-border' : ''
              }`}
              value={formData.subCategory}
              onChange={handleChange}
            >
              <option value="">Select…</option>
              {formData?.category &&
                formData?.category !== 'Other' &&
                subCategoryOptions.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
            </select>

            {(formData.subCategory === 'Other' ||
              formData.category === 'Other') && (
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Enter custom sub-category"
                name="subCategoryCustom"
                onChange={handleChange}
              />
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col fetch-data-wrp">
          <div className="form-group">
            <label className="form-label req">Description</label>
            <div className="inner-radio-wrp">
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="descType"
                  id="descAuto"
                  value="auto"
                  checked={formData.descType === 'auto'}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="descAuto">
                  Auto-fetch from URL
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="descType"
                  id="descAI"
                  value="ai"
                  checked={formData.descType === 'ai'}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="descAI">
                  Generate With AI
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Description */}
      <div className="row">
        <div className="col">
          <div className="generate-data-blk">
            <div className="content-area">{formData.generatedDesc}</div>
            <div className="btn-blk">
              <button
                className="btn btn-secondary"
                onClick={handleGenerateDesc}
              >
                Generate
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="description" className="form-label req">
              Description
            </label>
            <textarea
              id="description"
              name="manual_desc"
              className={`form-control ${
                errors.description ? 'error-border' : ''
              }`}
              value={formData?.manual_desc}
              onChange={handleChange}
              rows="4"
              disabled={formData?.descType === 'auto'}
            />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <div className="upload-wrp">
            <div className="delete-blk">
              <button className="btn btn-delete" onClick={handleDeleteFile}>
                <img src="./img/delete-icon-upload.svg" alt="Delete" />
              </button>
            </div>
            <div className="inner-blk">
              <div className="logo-view">
                <img src={formData.uploadPreview} alt="Logo" />
              </div>
              <div className="info-box">
                <span className="file-name">{formData.fileName}</span>
                <span className="file-size">{formData.fileSize}</span>
              </div>
              <div className="progress-box">
                <div
                  className="progress"
                  role="progressbar"
                  aria-label="Upload progress"
                  aria-valuenow={formData.uploadProgress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className="progress-bar"
                    style={{ width: `${formData.uploadProgress}%` }}
                  ></div>
                </div>
                <span className="progress-perc">
                  {formData.uploadProgress}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFooter = () => (
    <>
      <button type="button" className="btn btn-secondary" onClick={closeModal}>
        Cancel
      </button>
      <button
        type="submit"
        className="btn btn-primary"
        form="modalForm"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </>
  );

  return (
    <CustomModal
      className="modal fade add-asset-modal bussiness-modal"
      dialgName="modal-dialog-scrollable"
      contentClassName="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
      defaultHeader={isEdit ? 'Edit Category' : 'Add Category'}
      headerClass="modal-hdr"
      createModal
      footer={renderFooter()}
    />
  );
}
