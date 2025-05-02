import React, { useEffect, useState } from 'react';
import '../../../styles/user-styles/scss/business.scss';
import AddEditModal from './Modal/AddEditModal.jsx';
import businessStore from '../../../store/businessReducer.js';
import CommonActionModal from '../../../Common/CommonActionModal.jsx';
import View from '../Business/View.jsx';
import { useNavigate } from 'react-router-dom';
import InfiniteScroll from 'react-infinite-scroll-component';

export const Business = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);

  const {
    getBusinessList,
    businessList,
    getByIdBusiness,
    isBusinessLoading,
    exitModal,
    deleteBusiness,
  } = businessStore();

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    totalCount: 0,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  console.log('pagination', pagination);
  console.log('businessList', businessList);

  // Fetch business list
  useEffect(() => {
    getBusinessList({ ...pagination, search: searchQuery });
  }, [
    pagination.page,
    pagination.limit,
    pagination.sortBy,
    pagination.sortOrder,
    searchQuery,
  ]);

  useEffect(() => {
    if (exitModal) {
      setShowDeleteModal(false);
      setActiveDropdown(false);
    }
  }, [exitModal]);

  const handleDelete = () => {
    deleteBusiness(showDeleteModal?.id);
  };

  const handleDropdownToggle = (idx) => {
    setActiveDropdown((prevIdx) => (prevIdx === idx ? null : idx));
  };

  return (
    <div className="inner-wrp">
      <div className="container custom-container">
        <div className="top-info-wrp">
          <div className="title-sec common-title">Business</div>
          <div className="sec-rt">
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <span className="ico">
                <img src="/img/plus-icon.svg" alt="Add icon" />
              </span>
              <span className="txt">Add</span>
            </button>
          </div>
        </div>
        <div
          className="custom-scroll"
          id="scrollableDiv"
          style={{
            overflowY: 'auto',
            height: '90vh',
            maxHeight: '90vh',
          }}
        >
          <InfiniteScroll
            dataLength={businessList?.rows?.length || 0}
            next={() => {
              getBusinessList({
                limit: 6,
                ...pagination,
                page:
                  Math.ceil(
                    (businessList?.data?.updatedData?.length || 1) / 6
                  ) + 1,
              });
            }}
            hasMore={businessList?.count > businessList?.rows?.length}
            loader={<div className="loader">Loading more...</div>}
            endMessage={
              businessList?.rows?.length ? (
                <div className="loadmore">
                  <b>No more businesses to load...</b>
                </div>
              ) : null
            }
            className="bussiness-blks-wrp"
            scrollableTarget="scrollableDiv"
            // scrollThreshold={0.9}
          >
            {businessList?.rows?.length > 0 ? (
              businessList.rows.map((item, idx) => (
                <div className="blks" key={item.id}>
                  <div className="blk-top">
                    <img
                      src={item.logo || '/img/no-image-category.png'}
                      alt=""
                    />
                    <div className="dropdown option-draw">
                      <button
                        className="btn btn-transparent"
                        type="button"
                        onClick={() => handleDropdownToggle(idx)}
                      >
                        <img src="/img/gray-circle-dot.svg" alt="" />
                      </button>
                      <ul
                        className={`dropdown-menu ${
                          activeDropdown === idx ? 'show' : ''
                        }`}
                      >
                        <li>
                          <a
                            className="dropdown-item"
                            href="#"
                            onClick={() => {
                              navigate(`/business/${item.id}`);
                              setViewModal(item);
                            }}
                          >
                            <span className="icon">
                              <img src="/img/eye-circle.svg" alt="" />
                            </span>
                            View
                          </a>
                        </li>
                        <li>
                          <a
                            className="dropdown-item"
                            href="#"
                            onClick={() => {
                              setShowModal(item);
                              getByIdBusiness(item?.id);
                            }}
                          >
                            <span className="icon">
                              <img src="/img/edit-drp.svg" alt="" />
                            </span>
                            Edit
                          </a>
                        </li>
                        <li>
                          <a
                            className="dropdown-item"
                            href="#"
                            onClick={() => setShowDeleteModal(item)}
                          >
                            <span className="icon">
                              <img src="/img/delete-drp.svg" alt="" />
                            </span>
                            Delete
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="blk-cont">
                    <div className="box-title">{item?.name}</div>
                    <div className="box-desc">
                      {item?.description?.length > 100
                        ? item?.description?.slice(0, 100) + '...'
                        : item?.description}
                    </div>

                    <div className="category-list">
                      <span>Category:</span>
                      <span className="list-item">{item?.category_name}</span>
                    </div>
                    <div className="list-items">
                      <div className="item-title">Website Progress</div>
                      <div className="progress-wrp">
                        {(() => {
                          const total = item?.poa_count || 0;
                          const marked = item?.poa_marked_count || 0;
                          const percent =
                            total > 0 ? Math.round((marked / total) * 100) : 0;
                          return (
                            <>
                              <div
                                className="progress"
                                role="progressbar"
                                aria-label="Website Progress"
                                aria-valuenow={percent}
                                aria-valuemin="0"
                                aria-valuemax="100"
                              >
                                <div
                                  className="progress-bar"
                                  style={{ width: `${percent}%` }}
                                ></div>
                              </div>
                              <span className="progress-perc">{percent}%</span>
                            </>
                          );
                        })()}
                      </div>
                    </div>

                    {item?.domain && item?.domain !== 'undefined' && (
                      <div className="box-url">
                        <a
                          className="link"
                          href={item?.domain}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item?.domain}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p>No businesses found.</p>
            )}
          </InfiniteScroll>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {!!showModal && (
        <AddEditModal
          closeModal={() => {
            setShowModal(false);
            businessStore.setState({
              postResponseData: {},
              businessData: {},
              existModal: false,
              businessDetail: {},
            });
          }}
          showModal={showModal}
          isEdit={showModal?.id || false}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <CommonActionModal
          showModal={showDeleteModal}
          closeModal={() => setShowDeleteModal(false)}
          isLoading={isBusinessLoading}
          title={`Are you sure you want to delete business ${showDeleteModal?.name}?`}
          isDelete
          handleAction={handleDelete}
        />
      )}

      {/* View Modal */}
      {viewModal && (
        <View showModal={viewModal} closeModal={() => setViewModal(false)} />
      )}
    </div>
  );
};

export default Business;
