import React, { useEffect, useState } from 'react';
import '../../../styles/user-styles/scss/business.scss';
import AddEditModal from './Modal/AddEditModal.jsx';
import businessStore from '../../../store/businessReducer.js';

export const Business = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDropdownToggle = (idx) => {
    setActiveDropdown((prevIdx) => (prevIdx === idx ? null : idx));
  };

  const { getBusinessList, businessList, getByIdBusiness } = businessStore();

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalCount: 0,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  useEffect(() => {
    getBusinessList({ ...pagination, search: searchQuery });
  }, [
    pagination.limit,
    pagination.page,
    pagination?.sortBy,
    pagination?.sortOrder,
    searchQuery,
  ]);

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

        <div className="bussiness-blks-wrp">
          {businessList?.rows?.length > 0 ? (
            businessList.rows.map((item, idx) => (
              <div className="blks" key={item.id}>
                <div className="blk-top">
                  <img
                    src={item.image || '/img/no-image-category.png'}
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
                            setShowModal(item?.id);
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
                        <a className="dropdown-item" href="#">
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
                  <div className="box-title">{item.name}</div>
                  <div className="box-desc">{item.description}</div>
                  <div className="category-list">
                    <span>Category:</span>
                    <span className="list-item">{item.category_name}</span>
                  </div>
                  <div className="list-items">
                    <div className="item-title">Website Progress</div>
                    <div className="progress-wrp">
                      <div
                        className="progress"
                        role="progressbar"
                        aria-label="Example with label"
                        aria-valuenow={item.progress || 0}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        <div
                          className="progress-bar"
                          style={{ width: `${item.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="progress-perc">
                        {item.progress || 0}%
                      </span>
                    </div>
                  </div>

                  {item.domain && item.domain !== 'undefined' && (
                    <div className="box-url">
                      <a
                        className="link"
                        href={item.domain}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.domain}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>No businesses found.</p>
          )}
        </div>
      </div>

      {!!showModal && (
        <AddEditModal
          closeModal={() => {
            setShowModal(false);
            businessStore.setState({
              postResponseData: {},
              businessData: {},
              existModal: false,
            });
          }}
          showModal={showModal}
          isEdit={showModal?.id || false}
        />
      )}
    </div>
  );
};

export default Business;
