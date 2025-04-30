import React from 'react';
import '../styles/admin-styles/scss/header.scss';
import CustomModal from './CustomModal.jsx';

function CommonActionModal({
  showModal,
  closeModal,
  title,
  handleAction,
  isLoading,
  isDelete,
  isLogout,
}) {
  const renderBody = () => (
    <div className="modal-body">
      <div className="modal-data-content">
        <div className="delete-modal-area">
          <div className="profile-img">
            {isDelete ? (
              <img src="img/delete.svg" alt="sign" />
            ) : isLogout ? (
              <img src="img/logout_modal-img.svg" alt="sign" />
            ) : (
              <img src="img/warning.svg" alt="sign" />
            )}
          </div>
          <div className="popup-title">{title}</div>
          <div className="two-btn logout-btn">
            <button
              type="submit"
              className="btn-common close"
              data-bs-dismiss="modal"
              onClick={() => closeModal()}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save btn-common green-btn"
              onClick={() => !isLoading && handleAction()}
              disabled={isLoading}
            >
              {isLoading ? (
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
              ) : (
                'Confirm'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  const renderHeader = () => (
    <button
      type="button"
      className="btn-close"
      data-bs-dismiss="modal"
      aria-label="Close"
      onClick={() => closeModal()}
    ></button>
  );
  return (
    <CustomModal
      className="modal change-pass fade employee-modal common-admin-modal"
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

export default CommonActionModal;
