import { useEffect, useState } from 'react';
import businessStore from '../../../store/businessReducer';
import { useNavigate, useParams } from 'react-router-dom';
import StartUpGuideModal from './Modal/StartUpGuideModal';

const View = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isOPenModal, setIsOpenModal] = useState(false);

  console.log('isOPenModal', isOPenModal);

  const {
    getByIdBusiness,
    businessDetail,
    getPlanOfAction,
    PlanOfActionData,
    isLoadingPlanOfAction,
  } = businessStore();

  console.log('isLoadingPlanOfAction', isLoadingPlanOfAction);

  useEffect(() => {
    if (id) {
      getByIdBusiness(id);
    }
  }, [id, getByIdBusiness]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // "DD/MM/YYYY"
  };

  const totalSteps = PlanOfActionData?.length || 0;
  const markedSteps =
    PlanOfActionData?.filter((step) => step.isMarked).length || 0;
  const progressPercent = totalSteps
    ? Math.round((markedSteps / totalSteps) * 100)
    : 0;

  return (
    <div className="inner-wrp">
      <div className="container custom-container">
        <div className="top-info-wrp">
          <div className="title-sec common-title">Business</div>
        </div>
        <div className="create-web-wrp">
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate('/business')}
          >
            Back
          </button>
          <div className="brand-logo">
            <img
              src={businessDetail?.logo || '/img/no-image-category.png'}
              alt=""
            />
          </div>
          <div className="box-title">
            {businessDetail?.name || 'Business Name'}
          </div>
          <div className="split-blk-wrp">
            <div className="split-blks">
              <div className="box-desc">
                {businessDetail?.description?.length > 100
                  ? businessDetail?.description?.slice(0, 100) + '...'
                  : businessDetail?.description}
              </div>
              <div className="box-url">
                <a
                  className="link"
                  href={businessDetail?.domain}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {businessDetail?.domain}
                </a>
              </div>
            </div>
            <div className="split-blks mid-blk">
              <div className="category-list">
                <span>Created Date :</span>
                <span className="list-item">
                  {formatDate(businessDetail?.created_at)}
                </span>
              </div>
              <div className="category-list">
                <span>Subcategory :</span>
                <span className="list-item">
                  {businessDetail?.sub_category_name || 'N/A'}
                </span>
              </div>
            </div>
            <div className="split-blks">
              <div className="category-list">
                <span>Category:</span>
                <span className="list-item">
                  {businessDetail?.category_name || 'N/A'}
                </span>
              </div>
              <div className="list-items">
                <div className="item-title">Website Progress</div>
                <div className="progress-wrp">
                  <div
                    aria-label="Example with label"
                    className="progress"
                    role="progressbar"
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
            </div>
          </div>
          <div className="row status-blk">
            <div className="col">
              <div className="category-list">
                <span>Status :</span>
                <span
                  className={`list-item ${
                    businessDetail?.status === '1' ? 'approved' : ''
                  }`}
                >
                  {businessDetail?.status === '1' ? 'Approved' : 'Pending'}
                </span>
              </div>
            </div>
          </div>
          <div className="row description-blk">
            <div className="col">
              <div className="desc-title">Description:</div>
              <div className="note">
                {businessDetail.description || 'No description provided.'}
              </div>
            </div>
          </div>
          <div className="navigate-blk">
            <button
              className="btn btn-primary generate"
              onClick={() => {
                if (businessDetail?.id) {
                  getPlanOfAction(businessDetail?.id);
                  setIsOpenModal(true);
                }
              }}
            >
              {isLoadingPlanOfAction ? 'Loading' : 'View Startup Guide'}
              <span className="icon">
                <img src="/img/build-ai-icon-small.svg" alt="" />
              </span>
            </button>
          </div>
        </div>
      </div>
      {isOPenModal && PlanOfActionData?.length && (
        <StartUpGuideModal
          PlanOfActionData={PlanOfActionData}
          showModal={isOPenModal && PlanOfActionData?.length}
          closeModal={() => setIsOpenModal(false)}
        />
      )}
    </div>
  );
};

export default View;
