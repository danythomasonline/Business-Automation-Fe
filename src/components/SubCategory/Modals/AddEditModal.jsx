import React, { useEffect, useState } from 'react';
import CustomModal from '../../../Common/CustomModal';
import CommonStore from '../../../store/commonReducer';
import subCategoryStore from '../../../store/subCategoryReducer';

const AddEditModal = ({ showModal, closeModal }) => {
    const [formData, setFormData] = useState({
        name: '',
        categoryId: '',
    });

    const { getAllCategory, isLoading, categoryData } = CommonStore();
    const { patchSubCategory, postSubCategory } = subCategoryStore();

    useEffect(() => {
        getAllCategory();

        if (showModal?.type === 'EDIT' && showModal?.data) {
            setFormData({
                name: showModal.data.name || '',
                categoryId: showModal.data.category_id || '',
            });
        } else {
            setFormData({ name: '', categoryId: '' }); // reset on new modal open
        }
    }, [showModal]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (showModal?.type === 'EDIT') {
                await patchSubCategory(showModal.data.id, formData);
            } else {
                await postSubCategory(formData);
            }
            closeModal(); // close modal after success
        } catch (err) {
            console.error('Submit error:', err);
        }
    };

    const renderHeader = () => (
        <>
            <h5 className="modal-title" id="addStoreModalLabel">
                {showModal?.type === 'EDIT' ? 'Edit Sub Category' : 'Add Sub Category'}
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
                        <div className="row ">
                            <div className="col-md-6">
                                <div className="form-floating desig-inp">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="floatingName"
                                        name="name"
                                        placeholder="Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label for="floatingInput">
                                        Name <span className="star">*</span>
                                    </label>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-floating desig-inp">
                                    <select
                                        className="form-select form-control"
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="" disabled>
                                            Select Category
                                        </option>
                                        {categoryData?.data?.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.name}
                                            </option>
                                        ))}
                                    </select>
                                    <label for="floatingInput">Category status </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="two-btn">
                    <button type="submit" className="btn-common close " data-bs-dismiss="modal" onClick={closeModal}>
                        Close
                    </button>
                    <button type="submit" className="save btn-common green-btn" data-bs-dismiss="modal">
                        {showModal?.type === 'EDIT' ? 'Update' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    );

    return (
        <CustomModal
            // isLoading={isLoading}
            className="modal fade add-asset-modal"
            dialgName="modal-dialog modal-dialog-centered create-modal"
            contentClassName="modal-content"
            show={showModal}
            closeModal={closeModal}
            body={renderBody()}
            header={renderHeader()}
            defaultHeader={showModal?.type === 'EDIT' ? 'Edit Sub Category' : 'Add Sub Category'}
        />
    );
};

export default AddEditModal;
