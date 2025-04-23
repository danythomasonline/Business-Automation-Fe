import React from 'react';
import '../styles/admin-styles/scss/header.scss';
import CustomModal from './CustomModal.jsx';

function CustomDeleteModal({ showModal, closeModal, deleteTitle, handleDelete, isLoading }) {
    const renderBody = () => (
        <div className="modal-body">
            <div className="modal-data-content">
                <div className="delete-modal-area">
                    <div class="profile-img">
                        <img src="img/delete.svg" alt="sign" />
                    </div>
                    <div class="popup-title">{deleteTitle}</div>
                    <div class="two-btn logout-btn">
                        <button
                            type="submit"
                            class="btn-common close"
                            data-bs-dismiss="modal"
                            onClick={() => closeModal()}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="save btn-common green-btn"
                            onClick={() => !isLoading && handleDelete()}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span
                                    className="spinner-border spinner-border-sm me-2"
                                    role="status"
                                    aria-hidden="true"
                                ></span>
                            ) : null}
                            {'Confirm'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
    const renderHeader = () => (
        <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
            onClick={() => closeModal()}
        ></button>
    );
    return (
        <CustomModal
            className="modal change-pass fade employee-modal"
            dialgName="modal-dialog  modal-dialog-centered"
            createModal
            show={!!showModal}
            closeModal={() => {
                closeModal(false);
            }}
            header={renderHeader()}
            body={renderBody()}
        />
    );
}

export default CustomDeleteModal;
