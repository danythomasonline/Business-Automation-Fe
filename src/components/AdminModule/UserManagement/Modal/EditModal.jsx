import React, { useEffect, useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import categoryStore from '../../../../store/categoryReducer';
import Select from 'react-select';

const AddEditModal = ({ closeModal, showModal = false, isEdit = false }) => {
  const { isLoading, categoryDetail, postCategory, patchCategory } =
    categoryStore();

  const [formData, setFormData] = useState({
    name: '',
    status: '',
  });

  const CATEGORY_STATUS = {
    DELETED: '0',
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
  }, [categoryDetail, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      patchCategory(showModal?.id, formData);
    } else {
      postCategory({ name: formData?.name });
    }
    closeModal();
  };

  const renderHeader = () => (
    <>
      <h5 className="modal-title" id="addStoreModalLabel">
        {isEdit ? 'Edit Category' : 'Add Category'}
      </h5>
      <button
        isEdit="button"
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
          <div className="mb-lg-3 mb-sm-0 container-fluid">
            <div className="row">
              <div className="col-md-6">
                <div className="form-floating desig-inp">
                  <input
                    isEdit="text"
                    className="form-control"
                    id="floatingName"
                    placeholder="Category Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="floatingName">
                    Name <span className="star">*</span>
                  </label>
                </div>
              </div>
              {isEdit && (
                <div className="col-md-6">
                  <div className="form-floating desig-inp react-select-wrapper">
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
                      classNamePrefix="react-select"
                      isSearchable={false}
                    />
                    <label htmlFor="floatingStatus">
                      Status <span className="star">*</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="two-btn">
          <button
            isEdit="button"
            className="btn-common close"
            onClick={closeModal}
          >
            Close
          </button>
          <button isEdit="submit" className="save btn-common green-btn">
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
