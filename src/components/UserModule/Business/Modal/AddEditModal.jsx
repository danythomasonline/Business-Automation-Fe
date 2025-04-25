import React, { useState, useMemo, useEffect } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import businessStore from '../../../../store/businessReducer';
import CommonStore from '../../../../store/commonReducer';
import Select from 'react-select';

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
    logo: '',
    descType: '',
    manual_desc: '',
  });
  const [fileData, setFileData] = useState({});
  const {
    postBusinessDescription,
    postResponseData,
    isBusinessDescriptionLoading,
  } = businessStore();
  const {
    getAllCategory,
    categoryData,
    subCategoryData,
    isSubCategoryLoading,
    getSubCategoryByCategory,
    isLoading,
  } = CommonStore();

  const [errors, setErrors] = useState({
    logo: '',
    fileName: '',
    fileSize: '',
    uploadProgress: '',
    uploadPreview: '',
  });
  const categoryOptions =
    categoryData?.data?.map((c) => ({
      value: c.id,
      label: c.name,
    })) || [];
  const subCategorySelectOptions =
    subCategoryData?.data?.map((sc) => ({
      value: sc.id,
      label: sc.name,
    })) || [];

  useEffect(() => {
    getAllCategory();
  }, []);
  useEffect(() => {
    if (formData?.descType === 'ai') {
      setFormData({
        ...formData,
        description: postResponseData?.data?.Buisness_Content,
      });
    }
  }, [postResponseData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'descType') {
      setFormData((prev) => ({
        ...prev,
        description: '',
        manual_desc: value === 'auto' ? '' : prev.manual_desc,
        [name]: value,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const validate = (descType = '') => {
    const _errors = {};

    if (!formData.projectName.trim())
      _errors.projectName = 'Project name required';
    if (descType) {
      if (descType === 'auto') {
        if (!formData.url.trim() && isValidUrl) _errors.url = 'URL is required';
      }
      if (descType === 'ai') {
        if (!formData.category) _errors.category = 'Category required';
        if (!formData.subCategory)
          _errors.subCategory = 'Sub-category required';
        if (!formData.manual_desc) errors.description = 'Description Required';
      }
    } else {
      if (!formData.category) _errors.category = 'Category required';
      if (!formData.subCategory) _errors.subCategory = 'Sub-category required';
      if (
        !formData.manual_desc &&
        !formData?.description &&
        formData?.descType !== 'auto'
      )
        _errors.description = 'Description required';
    }

    setErrors(_errors);
    return !Object.keys(_errors).length;
  };

  const handleSubmit = (e) => {
    const isValid = validate();

    if (!isValid) return;

    closeModal();
  };

  const renderHeader = () => (
    <h1 className="modal-title fs-5">
      {isEdit ? 'Edit Business' : 'Add Business'}
    </h1>
  );
  const handleGenerateDesc = () => {
    if (!formData?.descType) {
      setErrors({ ...errors, descType: 'Required Field' });
    } else {
      if (validate(formData?.descType)) {
        const categoryName = formData?.category
          ? categoryData?.data.find(
              (category) => category.id === formData.category
            )?.name || ''
          : '';

        const subCategoryName = formData?.subCategory
          ? subCategorySelectOptions.find(
              (subCategory) => subCategory.value === formData.subCategory
            )?.label || ''
          : '';

        const commonData = {
          project_name: formData.projectName,
        };

        const postData =
          formData?.descType === 'auto'
            ? { ...commonData, url: formData.url }
            : {
                ...commonData,
                category: categoryName,
                subcategory: subCategoryName,
                description: formData.manual_desc,
              };

        postBusinessDescription(postData);
      }
    }
  };

  const handleDeleteFile = () => {
    setFileData({
      uploadPreview: '',
      fileName: '',
      fileSize: '',
      uploadProgress: 0,
    });
    setFormData((prev) => ({
      ...prev,
      logo: '',
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();

      reader.onloadstart = () => {
        setFileData((prev) => ({
          ...prev,
          uploadProgress: 0,
        }));
      };

      reader.onprogress = (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100);
          setFileData((prev) => ({
            ...prev,
            uploadProgress: progress,
          }));
        }
      };

      reader.onload = () => {
        setFileData((prev) => ({
          ...prev,
          logo: file,
          fileName: file.name,
          fileSize: formatBytes(file.size),
          uploadProgress: 100,
          uploadPreview: reader.result,
        }));
        setFormData({ ...formData, logo: file });
      };

      reader.readAsDataURL(file);
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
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
            <label htmlFor="url" className="form-label">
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
            <Select
              id="category"
              name="category"
              classNamePrefix="react-select"
              className={errors.category ? 'error-border' : ''}
              options={categoryOptions}
              value={
                categoryOptions.find(
                  (opt) => opt.value === formData.category
                ) || null
              }
              onChange={(selected) => {
                setFormData((prev) => ({
                  ...prev,
                  category: selected?.value || '',
                  subCategory: '',
                }));
                getSubCategoryByCategory(selected?.value);
              }}
              isLoading={isLoading}
              isClearable
              placeholder="Select…"
            />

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
        <div className="col-md-6">
          <div className="form-group">
            <label htmlFor="subCategory" className="form-label req">
              Sub category
            </label>
            <Select
              id="subCategory"
              name="subCategory"
              classNamePrefix="react-select"
              className={errors.subCategory ? 'error-border' : ''}
              options={subCategorySelectOptions}
              value={
                subCategorySelectOptions.find(
                  (opt) => opt.value === formData.subCategory
                ) || null
              }
              onChange={(selected) => {
                setFormData((prev) => ({
                  ...prev,
                  subCategory: selected?.value || '',
                }));
              }}
              placeholder="Select Sub-category"
              isLoading={isSubCategoryLoading}
              isDisabled={formData?.category === 'Other'}
              isClearable
            />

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
            {errors.descType && (
              <div className="error-message">{errors.descType}</div>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <div className="generate-data-blk">
            <div className="content-area">{formData.description}</div>
            <div className="btn-blk">
              <button
                className="btn btn-secondary"
                onClick={handleGenerateDesc}
                disabled={isBusinessDescriptionLoading}
              >
                {isBusinessDescriptionLoading ? (
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : null}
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
              {fileData.uploadPreview && (
                <button className="btn btn-delete" onClick={handleDeleteFile}>
                  <img src="./img/delete-icon-upload.svg" alt="Delete" />
                </button>
              )}
            </div>
            <div className="inner-blk">
              <div className="logo-view">
                <img src={fileData.uploadPreview} alt="Logo" />
              </div>
              <div className="info-box">
                <span className="file-name">{fileData.fileName}</span>
                <span className="file-size">{fileData.fileSize}</span>
              </div>
              <div className="progress-box">
                <div
                  className="progress"
                  role="progressbar"
                  aria-label="Upload progress"
                  aria-valuenow={fileData.uploadProgress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className="progress-bar"
                    style={{ width: `${fileData.uploadProgress}%` }}
                  ></div>
                </div>
                <span className="progress-perc">
                  {fileData.uploadProgress}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <input
            type="file"
            id="logoUpload"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <a
            href="#"
            className="create-link link"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('logoUpload').click();
            }}
          >
            Create Logo
          </a>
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
