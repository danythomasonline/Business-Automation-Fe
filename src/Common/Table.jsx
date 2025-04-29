import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import '../styles/admin-styles/scss/table-common.scss';
import CustomLoader from './CustomLoader';
import NoTableData from './NoTableData';

const CommonTable = ({
  data = [],
  columns = [],
  currentPage = 1,
  limit = 10,
  onPageChange,
  totalCount,
  isLoading,
  onView,
  showSlNo,
  onSorting,
  setLimit,
  showEntriesTop,
  onRowDoubleClick,
}) => {
  const [tempCount, setTempCount] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [isSortingOrPaginating, setIsSortingOrPaginating] = useState(false);
  const [scrollVal, setScrollVal] = useState(0);

  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  console.log('isSortingOrPaginating', isSortingOrPaginating);

  useEffect(() => {
    if (!isLoading) {
      setTempCount(totalCount || 0);
    }
  }, [totalCount, isLoading]);

  useEffect(() => {
    const scrollDiv = scrollRef?.current;
    const handleClickOutside = (event) => {
      if (inputRef.current && !inputRef.current.contains(event.target)) {
        setShowInput(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    scrollDiv.addEventListener('scroll', handleScroll);

    return () => {
      scrollDiv.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDotClick = () => {
    setShowInput(true);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setScrollVal(scrollRef.current.scrollTop);
    }
  };

  const totalPages = () => (tempCount ? Math.ceil(tempCount / limit) : 0);

  const dateFormat = (value) => moment(value).format('DD/MM/YYYY hh:mm A');

  const handleSorting = (selector) => {
    onSorting(selector);
    setIsSortingOrPaginating(true);
  };

  const renderPagination = () => {
    const onPrevClicked = () => {
      if (currentPage === 1) {
        return;
      }
      onPageChange(currentPage - 1);
      setIsSortingOrPaginating(true);
    };

    const onNextClicked = () => {
      if (currentPage === totalPages()) {
        return;
      }
      onPageChange(currentPage + 1);
      setIsSortingOrPaginating(true);
    };

    const onPageNumberClick = (index) => {
      if (currentPage === index) {
        return;
      }
      onPageChange(index);
      setIsSortingOrPaginating(true);
    };

    const handlePageNumberChange = (e) => {
      const newPageNumber = parseInt(e.target.value, 10);
      const total = totalCount;
      const doesPageExist = Math.ceil(total / (limit ?? 10));
      if (e.target.value === '') {
        return;
      }
      if (newPageNumber >= 1 && newPageNumber <= doesPageExist) {
        onPageChange(newPageNumber);
      } else {
        const { error } = useAlertReducer.getState();
        error('Page not found');
      }
    };

    const numbersToShow = () => {
      const pageNumbers = [];
      for (let index = 1; index <= totalPages(); index += 1) {
        const condition =
          index === 1 ||
          index === totalPages() ||
          Math.abs(currentPage - index) < 3 ||
          index === currentPage;
        if (condition) pageNumbers.push(index);
      }
      return pageNumbers;
    };

    const renderPageStart = () => {
      if (currentPage === 1) return 1;
      return limit * (currentPage - 1) + 1;
    };

    const renderPageEnd = () => {
      if (isLoading) return ' ';
      if (limit * currentPage > tempCount) return tempCount;
      return limit * currentPage;
    };

    if (!data?.length && !isLoading) return null;

    return (
      <div className="pagination-iiner d-flex">
        <div className="container-fluid">
          <div className="pagination-wrp">
            {!showEntriesTop && (
              <div className="left-sec">
                <div className="dataTables_length">
                  <label>
                    {'Show'}
                    <select
                      name="selectRows"
                      id="selectRows"
                      className="custom-select custom-select-sm form-control form-control-sm"
                      style={{ cursor: 'pointer' }}
                      value={limit}
                      onChange={(e) => {
                        setLimit(e.target.value);
                      }}
                    >
                      {' '}
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                    {'entries'}
                  </label>
                </div>
              </div>
            )}
            <div className="result-txt">
              {`Show ${renderPageStart()} to ${renderPageEnd()} of ${tempCount} entries`}
            </div>
            <div className="page-totalCount">
              <ul className="pagination justify-content-center">
                <li
                  className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
                  type={currentPage !== 1 ? 'button' : ''}
                  onClick={() => currentPage !== 1 && onPrevClicked()}
                >
                  <img src="img/left.svg" alt="prev" />
                </li>

                {numbersToShow().map((num, index) => (
                  <React.Fragment key={`pg${num}`}>
                    {!showInput &&
                      num > 1 &&
                      !numbersToShow().includes(num - 1) && (
                        <span
                          onClick={handleDotClick}
                          href="# "
                          className="page-link link-dots"
                        >
                          ...
                        </span>
                      )}

                    {showInput &&
                      numbersToShow().indexOf(num) ===
                        numbersToShow()?.length - 1 && (
                        <input
                          className="pageination-input"
                          style={{ width: '30px' }}
                          type="text"
                          onKeyDown={(event) => {
                            if (
                              !/[0-9]/.test(event?.key) &&
                              event.key !== 'Backspace' &&
                              event.key !== 'Delete'
                            ) {
                              event.preventDefault();
                            }
                          }}
                          ref={(input) => input && input?.focus()}
                          onBlur={() => setShowInput(false)}
                          onChange={handlePageNumberChange}
                        />
                      )}

                    <li
                      className={`page-item ${
                        num === currentPage ? 'active' : ''
                      }`}
                      onClick={() => onPageNumberClick(num)}
                    >
                      <a href="# " className="page-link ">
                        {num}
                      </a>
                    </li>
                  </React.Fragment>
                ))}

                <li
                  className={`page-item ${
                    currentPage === totalPages() ? 'disabled' : ''
                  }`}
                  type={currentPage !== totalPages() ? 'button' : ''}
                  onClick={() =>
                    currentPage !== totalPages() && onNextClicked()
                  }
                >
                  <img src="img/right.svg" alt="next" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        className="table-wrapper table-responsive prospect-table"
        ref={scrollRef}
      >
        <table className="table table-striped">
          {data?.length > 0 && (
            <thead>
              <tr>
                {showSlNo && <th className="sl-no">Sl. No.</th>}
                {columns?.map(
                  (
                    {
                      thclass,
                      sort,
                      selector,
                      name,
                      permission = true,
                      thProps,
                      width,
                      style,
                    },
                    headIndex
                  ) =>
                    permission && (
                      <th
                        className={thclass}
                        key={`head${name}${headIndex}`}
                        width={width}
                        style={style}
                        {...thProps}
                      >
                        <div className="tb-head">
                          <span>{name}</span>
                          {sort && (
                            <span
                              className="sort"
                              role="button"
                              onClick={() => handleSorting(selector)}
                            >
                              <img src="img/sort.svg" alt="sort" />
                            </span>
                          )}
                        </div>
                      </th>
                    )
                )}
              </tr>
            </thead>
          )}

          {isLoading ? (
            <CustomLoader showSlNo={showSlNo} columns={columns} limit={limit} />
          ) : !data?.length ? (
            <NoTableData columns={columns} />
          ) : (
            <tbody>
              {data?.length &&
                data?.map((row, rowIndex) => (
                  <tr
                    style={onRowDoubleClick ? { cursor: 'pointer' } : {}}
                    key={rowIndex}
                    onDoubleClick={() =>
                      onRowDoubleClick && onRowDoubleClick(row)
                    }
                  >
                    {columns?.map(
                      (
                        {
                          selector,
                          cell,
                          colClassName = '',
                          contentClass = '',
                          disableViewClick,
                          capitalizedText,
                          isDescription,
                          isTextEditor,
                          isDate,
                          isValue = '-',
                          minWidth = 0,
                          maxWidth = 25,
                          permission = true,
                          ...rest
                        },
                        colIndex
                      ) => {
                        if (!permission) return null;

                        const handleClick = () => {
                          if (disableViewClick) return;
                          onView && onView(row);
                        };

                        const commonProps = {
                          onClick: handleClick,
                          style: {
                            cursor:
                              !disableViewClick && onView ? 'pointer' : '',
                          },
                          className: `${contentClass} ${colClassName} ${
                            !disableViewClick && onView ? 'cursor-pointer' : ''
                          } ${capitalizedText ? 'text-capitalize' : ''}`,
                        };

                        let content = null;

                        if (cell) {
                          // If a custom cell function is provided, use it
                          content = (
                            <td {...commonProps}>
                              {cell({ row, selector, ...rest }) ?? '-'}
                            </td>
                          );
                        } else {
                          // Default cell content rendering
                          if (isTextEditor) {
                            content = `${removeHTMLTags(row[selector])?.slice(
                              minWidth,
                              maxWidth
                            )}${row[selector]?.length > maxWidth ? '...' : ''}`;
                          } else if (isDescription) {
                            content = handleTableDesc(row[selector]);
                          } else if (isDate) {
                            content = dateFormat(row?.[selector]);
                          } else {
                            content = row[selector] || isValue;
                          }

                          if (colClassName.includes('table-content')) {
                            content = (
                              <div className="table-content">{content}</div>
                            );
                          }

                          content = <td {...commonProps}>{content}</td>;
                        }

                        return content;
                      }
                    )}
                  </tr>
                ))}
            </tbody>
          )}
        </table>
      </div>
      {renderPagination()}
    </>
  );
};

export default CommonTable;
