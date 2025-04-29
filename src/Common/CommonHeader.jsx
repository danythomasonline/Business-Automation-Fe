import React, { useState } from 'react';
import CommonFilter from './CommonFilter';

const CommonHeader = ({
  title = '',
  searchPlaceholder = 'Search...',
  onSearchChange,
  onApplyFilter,
  onClearFilter,
  onAddClick,
  addButtonLabel = '',
  statusFilter = [],
  filterValue = {},
}) => {
  const [showFilter, setShowFilter] = useState(false); // state to toggle filter

  return (
    <div className="row">
      <div className="top-sec">
        <div className="row">
          <div className="col-md-5 col-12 align-items-center d-flex">
            <div className="heading left-sec">{title}</div>
          </div>
          <div className="col-md-7 col-12">
            <div className="right-sec d-flex align-items-center justify-content-end flex-wrap">
              <div className="search-group mx-2">
                <div className="input-group">
                  <span className="input-group-text">
                    <img src="img/search-normal.svg" alt="Search Icon" />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={searchPlaceholder}
                    onChange={onSearchChange}
                  />
                </div>
              </div>

              <div className="filter-items d-flex align-items-center">
                <div className="filter-items">
                  <div className="filter mx-2">
                    <button
                      className="btn-common"
                      role="button"
                      onClick={() => setShowFilter((prev) => !prev)}
                      data-bs-toggle="dropdown"
                      data-bs-auto-close="false"
                      aria-expanded="false"
                    >
                      <span>
                        <img src="img/filter.svg" alt="filter" />
                      </span>
                      <span>Filter</span>
                    </button>
                    {showFilter && (
                      <CommonFilter
                        onApplyFilter={(value) => {
                          onApplyFilter(value);
                          setShowFilter(false);
                        }}
                        onClearFilter={onClearFilter}
                        closeFilter={() => setShowFilter(false)}
                        statusOptions={statusFilter}
                        onCancel={() => setShowFilter(false)}
                        filterValue={filterValue}
                      />
                    )}
                  </div>
                </div>

                {onAddClick && (
                  <div className="create-btn mx-2">
                    <button
                      className="btn-common green-btn"
                      type="button"
                      data-bs-toggle="modal"
                      onClick={onAddClick}
                    >
                      <span className="icon">
                        <img src="img/create.svg" alt="Create Icon" />
                      </span>
                      <span>{addButtonLabel}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonHeader;
