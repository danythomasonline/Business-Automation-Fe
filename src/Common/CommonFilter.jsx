import React, { useState, useEffect } from 'react';
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import moment from 'moment';

const CommonFilter = ({
  dateRange,
  onApplyFilter,
  onClear,
  onCancel,
  statusOptions = [],
  onDateRangeChange,
  noMaxDate = false,
  filterValue = {},
  onClearFilter,
}) => {
  const [filter, setFilter] = useState({
    status: '',
    fromDate: '',
    toDate: '',
  });

  useEffect(() => {
    if (filterValue) {
      const formattedFilter = {
        status: filterValue.status || '',
        fromDate: filterValue.fromDate
          ? moment(filterValue.fromDate).format('DD/MM/YYYY')
          : '',
        toDate: filterValue.toDate
          ? moment(filterValue.toDate).format('DD/MM/YYYY')
          : '',
      };
      setFilter(formattedFilter);
    }
  }, []);

  useEffect(() => {
    if (dateRange && dateRange[0] && dateRange[1]) {
      setFilter((prevFilter) => ({
        ...prevFilter,
        fromDate: moment(dateRange[0]).format('DD/MM/YYYY'),
        toDate: moment(dateRange[1]).format('DD/MM/YYYY'),
      }));handleClearFilter
    }
  }, [dateRange]);

  const handleDateRangeChange = (start, end) => {
    setFilter((prevFilter) => ({
      ...prevFilter,
      fromDate: start.format('DD/MM/YYYY'),
      toDate: end.format('DD/MM/YYYY'),
    }));

    if (onDateRangeChange) {
      onDateRangeChange(start, end);
    }
  };

  const handleStatusChange = (e) => {
    const selectedStatus = e.target.value;
    setFilter((prevFilter) => ({
      ...prevFilter,
      status: selectedStatus,
    }));
  };

  const handleApplyFilter = () => {
    if (onApplyFilter) {
      onApplyFilter(filter);
    }
  };
  const handleClearFilter = () => {
    setFilter({ status: '', fromDate: '', toDate: '' });
    if (onClear) {
      onClear();
    }
  };

  const handleCancelFilter = () => {
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="dropdown-menu dropdown-menu-end filter-dropdown show">
      <div className="drop-title">Filter By</div>

      <div className="drp-cont">
        <div className="row mb-3">
          <label className="col-sm-3 col-form-label">Join Date:</label>
          <div className="col-sm-9 field-mask position-relative">
            <DateRangePicker
              initialSettings={{
                locale: { format: 'DD/MM/YYYY' },
                maxDate: noMaxDate ? null : moment(),
              }}
              onCallback={(start, end) => handleDateRangeChange(start, end)}
            >
              <button className="form-control">
                {filter?.fromDate && filter?.toDate
                  ? `${filter.fromDate} - ${filter.toDate}`
                  : 'Select Date Range'}
              </button>
            </DateRangePicker>
            <span
              className="calendar-icon position-absolute"
              style={{ top: '10px', right: '10px' }}
            >
              <img src="img/calend-icon.svg" alt="Calendar" />
            </span>
          </div>
        </div>

        <div className="row mb-3">
          <label className="col-sm-3 col-form-label">Status:</label>
          <div className="col-sm-9">
            <select
              className="form-select"
              value={filter.status}
              onChange={handleStatusChange}
            >
              <option value="">Select status</option>
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="filter-ftr">
        <button className="btn clr" onClick={handleClearFilter}>
          Clear All Filters
        </button>
        <div className="grp-btn">
          <button className="btn btn-Cancel" onClick={handleCancelFilter}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleApplyFilter}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommonFilter;
