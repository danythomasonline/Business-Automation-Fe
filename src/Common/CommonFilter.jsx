import React from 'react';

const CommonFilter = () => {
  return (
    <div className="dropdown-menu dropdown-menu-end filter-dropdown show">
      <div className="drop-title">Filter By</div>
      <div className="drp-cont">
        <div className="row">
          <label htmlFor="staticEmail" className="col-sm-3 col-form-label">
            Join Date :{' '}
          </label>
          <div className="col-sm-9 field-mask">
            <input type="text" className="form-control" id="inputPassword" />
            <span className="calendar-icon">
              <img src="img/calend-icon.svg" alt="" />
            </span>
          </div>
        </div>
        <div className="row">
          <label htmlFor="inputPassword" className="col-sm-3 col-form-label">
            Status :
          </label>
          <div className="col-sm-9">
            <select className="form-select" aria-label="Default select example">
              <option selected="">Select status</option>
              <option value={1}>Accept</option>
              <option value={2}>Pending</option>
              <option value={3}>Reject</option>
            </select>
          </div>
        </div>
      </div>
      <div className="filter-ftr">
        <button className="btn clr">Clear All Filters</button>
        <div className="grp-btn">
          <button className="btn btn-Cancel">Cancel</button>
          <button className="btn btn-primary">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default CommonFilter;
