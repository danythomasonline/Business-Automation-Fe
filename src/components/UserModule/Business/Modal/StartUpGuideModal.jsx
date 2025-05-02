import React from 'react';
import CustomModal from '../../../../Common/CustomModal';
import '../../../../styles/user-styles/scss/modal.scss';
import businessStore from '../../../../store/businessReducer';
import { useParams } from 'react-router-dom';

export default function StartUpGuideModal({
  closeModal,
  showModal,
  PlanOfActionData,
}) {
  const { id } = useParams();
  const { putPlanOfAction } = businessStore();

  const handleStepClick = async (step, index, allSteps) => {
    const previousSteps = allSteps.slice(0, index);
    const allPreviousMarked = previousSteps.every((s) => s.isMarked);

    if (!step.isMarked && !allPreviousMarked) {
      alert('Please complete previous steps before marking this one.');
      return;
    }

    try {
      if (step.isMarked) {
        // Uncheck current and all following steps
        const stepsToUnmark = allSteps.slice(index).filter((s) => s.isMarked);
        for (const s of stepsToUnmark) {
          await putPlanOfAction({
            id: s.id,
            isMarked: 0,
            itemId: id,
          });
        }
      } else {
        // Just mark the current step
        await putPlanOfAction({
          id: step.id,
          isMarked: 1,
          itemId: id,
        });
      }
      // Optionally refresh data here
    } catch (err) {
      console.error('Failed to toggle step mark:', err);
    }
  };

  const renderHeader = () => {
    const totalSteps = PlanOfActionData?.length || 0;
    const markedSteps =
      PlanOfActionData?.filter((step) => step.isMarked).length || 0;
    const progressPercent = totalSteps
      ? Math.round((markedSteps / totalSteps) * 100)
      : 0;

    return (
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
              aria-label="Progress bar"
              aria-valuenow={progressPercent}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="progress-bar"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <span className="progress-perc">{progressPercent}%</span>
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
  };

  const renderBody = () => (
    <div className="stepper">
      {PlanOfActionData?.sort((a, b) => a.order - b.order).map(
        (step, index) => (
          <div
            key={step.id}
            className={`step ${step?.isMarked ? 'completed' : 'upcoming'}`}
            onClick={() => handleStepClick(step, index, PlanOfActionData)}
            style={{ cursor: 'pointer' }}
          >
            <div className="circle">{step.isMarked ? '✔' : ''}</div>
            <div className="content">
              <div className="step-title">
                <span>Step {index + 1}</span>{' '}
                {step?.title
                  .replace(/_/g, ' ')
                  .replace(/\b\w/g, (c) => c.toUpperCase())}
              </div>
              <div className="step-desc">{step?.description}</div>
            </div>
          </div>
        )
      )}
    </div>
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
