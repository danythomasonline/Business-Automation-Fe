import React from 'react';
import CustomModal from '../../../../Common/CustomModal';
import Skeleton from 'react-loading-skeleton';
import moment from 'moment';

const ViewModal = ({ showModal, closeModal, data, isLoading }) => {
  const renderSkeletonOr = (content) =>
    isLoading ? <Skeleton height={20} /> : content;

  const renderHeader = () => (
    <>
      <h5 className="modal-title" id="categoryInfoModalLabel">
        User Info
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
    <>
      <div className="col-12 d-flex justify-content-center pb-5">
        <div className="round-img">
          <img
            src={data?.profile_photo || 'img/user-pic.svg'}
            alt="Profile"
            className="add-modal-img"
          />
        </div>
      </div>
      <div className="view-wrap-list">
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/store-icon.svg" alt="" />
            </span>
            <span className="title">First Name</span>
          </div>
          <div className="label-value">
            {renderSkeletonOr(data?.first_name)}
          </div>
        </div>
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/store-locator.svg" alt="" />
            </span>
            <span className="title">Last Name</span>
          </div>
          <div className="label-value">{renderSkeletonOr(data?.last_name)}</div>
        </div>
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/phone-icon.svg" alt="" />
            </span>
            <span className="title">Email</span>
          </div>
          <div className="label-value">{renderSkeletonOr(data?.email)}</div>
        </div>
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/phone-icon.svg" alt="" />
            </span>
            <span className="title">Phone Number</span>
          </div>
          <div className="label-value">
            {renderSkeletonOr(data?.phone_number || 'N/A')}
          </div>
        </div>
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/Website.svg" alt="" />
            </span>
            <span className="title">Created At</span>
          </div>
          <div className="label-value">
            {renderSkeletonOr(
              data?.created_at
                ? moment(data?.created_at).format('DD/MM/YYYY hh:mm A')
                : 'N/A'
            )}
          </div>
        </div>
      </div>
    </>
  );

  return (
    <CustomModal
      className="modal fade"
      dialgName="modal-dialog-scrollable create-modal info-view"
      contentClassName="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
    />
  );
};

export default ViewModal;
