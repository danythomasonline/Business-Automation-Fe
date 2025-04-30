import React, { useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import Skeleton from 'react-loading-skeleton';
import moment from 'moment';

const ViewModal = ({ showModal, closeModal, data, isLoading }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const renderSkeletonOr = (content) =>
    isLoading ? <Skeleton height={20} /> : content;

  const renderHeader = () => (
    <>
      <h5 className="modal-title" id="categoryInfoModalLabel">
        User Info
      </h5>
    </>
  );

  const renderBody = () => (
    <>
      <div className="col-12 d-flex justify-content-center">
        <div className="round-img">
          {!imageLoaded && !imageError && (
            <Skeleton circle height={100} width={100} />
          )}
          <img
            src={
              imageError
                ? 'img/user-pic.png'
                : data?.photo || 'img/user-pic.png'
            }
            alt="Profile"
            className="add-modal-img"
            style={{
              display: imageLoaded && !imageError ? 'block' : 'none',
            }}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
        </div>
      </div>
      <div className="view-wrap-list">
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/usr-mngmnt.svg" alt="" />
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
              <img src="img/usr-mngmnt.svg" alt="" />
            </span>
            <span className="title">Last Name</span>
          </div>
          <div className="label-value">{renderSkeletonOr(data?.last_name)}</div>
        </div>
        <div className="col-itemes">
          <div className="label-title">
            <span className="icon">
              <img src="img/enevelope-icon.svg" alt="" />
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
              <img src="img/usr-mngmnt.svg" alt="" />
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
      className="modal fade common-admin-modal"
      dialgName="modal-dialog-scrollable modal-medium"
      contentClassName="modal-content"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
    />
  );
};

export default ViewModal;
