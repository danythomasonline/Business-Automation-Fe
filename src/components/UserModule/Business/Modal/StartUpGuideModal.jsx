import React from 'react';
import CustomModal from '../../../../Common/CustomModal';
import '../../../../styles/user-styles/scss/modal.scss';

export default function StartUpGuideModal({
  closeModal,
  showModal,
  PlanOfActionData,
}) {
  console.log('PlanOfActionData', PlanOfActionData);
  const renderHeader = () => (
    <>
      <h1 className="modal-title" id="paymentSuccessModalLabel">
        Startup Guide:
      </h1>
      <div className="list-items">
        <div className="item-title">Website Progress</div>
        <div className="progress-wrp">
          <div
            className="progress"
            role="progressbar"
            aria-label="Example with label"
            aria-valuenow="10"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div className="progress-bar" style={{ width: '10%' }}></div>
          </div>
          <span className="progress-perc">10%</span>
        </div>
      </div>
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="modal"
        aria-label="Close"
      ></button>
    </>
  );

  const renderBody = () => (
    <>
      <div className="stepper">
        <div className="step completed">
          <div className="circle">✔</div>
          <div className="content">
            <div className="step-title">
              <span>Step 1</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Donec vitae mi vulputate, suscipit urna in, malesuada nisl...
            </div>
          </div>
        </div>

        <div className="step completed">
          <div className="circle">✔</div>
          <div className="content">
            <div className="step-title">
              <span>Step 2</span> Set Up Your Website
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi, et pulvinar massa eleifend
              sed...
            </div>
          </div>
        </div>

        <div className="step completed">
          <div className="circle">✔</div>
          <div className="content">
            <div className="step-title">
              <span>Step 3</span> Customize Your Chatbot
            </div>
            <div className="step-desc">
              Massa eleifend sed. Donec vitae mi vulputate...
            </div>
          </div>
        </div>

        <div className="step completed">
          <div className="circle">✔</div>
          <div className="content">
            <div className="step-title">
              <span>Step 4</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pulvinar massa eleifend sed. Donec vitae mi vulputate...
            </div>
          </div>
        </div>

        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 5</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 6</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 7</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 8</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 9</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
        <div className="step upcoming">
          <div className="circle"></div>
          <div className="content">
            <div className="step-title">
              <span>Step 10</span> Purchase A Domain
            </div>
            <div className="step-desc">
              Pellentesque laoreet pretium nisi...
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <CustomModal
      className="modal startup-guide-modal fade show"
      dialgName="modal-dialog modal-dialog-centered modal-dialog-scrollable"
      show={showModal}
      closeModal={closeModal}
      body={renderBody()}
      header={renderHeader()}
      headerClass="modal-hdr"
      createModal
    />
  );
}
