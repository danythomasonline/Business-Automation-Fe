import React, { useEffect, useRef, useState } from 'react';
import { Tooltip } from 'react-tooltip';
import CommonHeader from '../../../Common/CommonHeader.jsx';
import CustomDeleteModal from '../../../Common/CommonActionModal.jsx';
import CommonTable from '../../../Common/Table.jsx';
import categoryStore from '../../../store/categoryReducer.js';
import AddEditModal from './Models/AddEditModal.jsx';
import CommonActionModal from '../../../Common/CommonActionModal.jsx';
import moment from 'moment';
import editPenIcon from '../../../../public/img/pen-edit.svg';
import CustomSelect from '../../../Common/CustomSelect.jsx';

export const CategoryIndex = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [blockCategoryModal, setBlockCategoryModal] = useState(null);
  const [editingStatusUserId, setEditingStatusUserId] = useState(null);
  const [filterData, setFilterData] = useState({
    status: '',
    fromDate: '',
    toDate: '',
  });

  const {
    postCategory,
    isLoading,
    getCategory,
    isGetLoading,
    categoryGetData,
    getCategoryById,
    exitModal,
    deleteCategory,
    patchCategory,
  } = categoryStore();
  const selectRef = useRef(null);


  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalCount: 0,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  useEffect(() => {
    const cleanedFilter = Object.fromEntries(
      Object.entries(filterData).filter(([_, value]) => value !== '')
    );

    getCategory({
      ...pagination,
      search: searchQuery,
      ...cleanedFilter,
    });
  }, [
    pagination.limit,
    pagination.page,
    pagination.sortBy,
    pagination.sortOrder,
    searchQuery,
    filterData,
  ]);

  useEffect(() => {
    if (exitModal) {
      setShowDeleteModal(null);
      setShowModal(false);
      setEditingStatusUserId(null)
      categoryStore.setState({
        exitModal: false,
      });
    }
  }, [exitModal]);
  useEffect(() => {
      const handleClickOutside = (event) => {
        if (selectRef.current && !selectRef.current.contains(event.target)) {
          setEditingStatusUserId(null); // Close dropdown on outside click
        }
      };
  
      document.addEventListener('mousedown', handleClickOutside);
  
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

  useEffect(() => {
    const newTotal = categoryGetData?.total_count || 0;
    setPagination((prev) => {
      if (prev.totalCount !== newTotal) {
        return {
          ...prev,
          totalCount: newTotal,
          page: prev.page > 1 ? 1 : prev.page,
        };
      }
      return prev;
    });
  }, [categoryGetData?.total_count]);

  const handleDelete = () => {
    deleteCategory({ id: showDeleteModal?.id, data: { status: '0' } });
  };

  const renderName = ({ name }) => `${name}`;

  const CATEGORY_STATUS = {
    APPROVED: '1',
    PENDING: '2',
    BLOCKED: '3',
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPagination({ ...pagination, page: 1 });
  };

  const handleApplyFilter = (filterValue) => {
    setPagination({ ...pagination, page: 1 });
    setFilterData({
      status: filterValue?.status,
      fromDate: moment(filterValue?.fromDate, 'DD/MM/YYYY', true).isValid()
        ? moment(filterValue?.fromDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
        : '',
      toDate: moment(filterValue?.toDate, 'DD/MM/YYYY', true).isValid()
        ? moment(filterValue?.toDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
        : '',
    });
  };

  const handleClearFilter = () => {
    setPagination({ ...pagination, page: 1 });
  };
  const statusOptions = [
    // { label: 'DELETED', value: '0' },
    { value: '1', label: 'Approved' },
    { value: '2', label: 'Pending' },
    { value: '3', label: 'Blocked' },
  ];
  const renderStatus = (row) => {
    const statusName = Object.keys(CATEGORY_STATUS)?.find(
      (key) => CATEGORY_STATUS[key] === row.status.toString()
    );

    if (editingStatusUserId === row.id) {
      return (
        <div className="status">
          <div className="loan-status-wrp" ref={selectRef}>
            <CustomSelect
              name="status"
              options={statusOptions}
              value={statusOptions.find((opt) => opt.value === row.status)}
              isLoading={isLoading === row?.id}
              onChange={(selected) => {
                const selectedValue = selected.value;
                if (selectedValue !== row.status) {
                  patchCategory(row?.id, { status: selectedValue });
                } else {
                  setEditingStatusUserId(null);
                }
              }}
              disabled={isLoading}
              classNamePrefix="react-select"
              isSearchable={false}
              isClearable={false}
              showIndicator
              isDisabled={false}
            />
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="status">
          <button
            className={`btn btn-status ${
              statusName ? statusName.toLowerCase() : ''
            }`}
          >
            {statusName || 'Unknown'}
          </button>
          <img
            className="edit-btn"
            onClick={() => setEditingStatusUserId(row.id)}
            src={editPenIcon}
            alt="edit"
          />
        </div>
      </>
    );
  };

  const columns = [
    {
      name: 'Name',
      selector: 'name',
      thclass: 'mail',
      contentClass: 'table-content',
      sort: true,
      capitalizedText: true,
    },
    {
      name: 'Status',
      selector: 'status',
      thclass: 'status-th',
      contentClass: 'status',
      cell: ({ row }) => renderStatus(row),
      // cell: ({ row }) => {
      //   const statusName = Object.keys(CATEGORY_STATUS).find(
      //     (key) => CATEGORY_STATUS[key] === row.status.toString()
      //   );
      //   return (
      //     <button
      //       className={`btn btn-status ${
      //         statusName ? statusName.toLowerCase() : ''
      //       }`}
      //       data-tip={
      //         statusName === 'BLOCKED' ? 'This category is blocked' : ''
      //       }
      //     >
      //       {statusName || 'Unknown'}
      //       <Tooltip />
      //     </button>
      //   );
      // },
    },
    {
      name: 'Created date',
      selector: 'created_at',
      thclass: 'jd',
      sort: true,
      isDate: true,
    },
    {
      name: 'Updated date',
      selector: 'updated_at',
      thclass: 'jd',
      sort: true,
      isDate: true,
    },
    {
      name: 'Actions',
      selector: 'actions',
      thclass: 'action-th',
      disableViewClick: true,
      cell: ({ row }) => (
        <div className="actions">
          <Tooltip className="tooltip-action" id="edit" />
          <button
            className="btn btn-action edit"
            onClick={() => {
              getCategoryById(row?.id);
              setShowModal(row);
            }}
            data-tooltip-id="edit"
            data-tooltip-content="Edit Category"
          >
            <img src="img/edit.svg" alt="edit" />
          </button>
          {/* <div
            data-tooltip-id="block"
            data-tooltip-content={
              row?.status === '3'
                ? 'This category is already blocked'
                : 'Block this category'
            }
            className="tooltip-wrapper"
          >
            <button
              className="btn btn-action block"
              onClick={() => {
                if (row?.status !== '3') {
                  setBlockCategoryModal(row);
                }
              }}
              disabled={row?.status === '3'}
            >
              <img src="img/usr-block.svg" alt="block" />
            </button>
          </div> */}

          <Tooltip className="tooltip-action" id="block" />

          <Tooltip className="tooltip-action" id="delete" />
          <button
            className="btn btn-action delete"
            type="button"
            data-bs-toggle="modal"
            data-bs-target="#deleteModal"
            onClick={() => setShowDeleteModal(row)}
            data-tip="Delete category"
            data-tooltip-id="delete"
            data-tooltip-content={'Delete'}
          >
            <img src="img/delete.svg" alt="delete" />
            <Tooltip />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-body">
      <div className="prospect">
        <div className="container-fluid">
          <CommonHeader
            title="Category Management"
            searchPlaceholder="Search Categories..."
            onSearchChange={handleSearchChange}
            onApplyFilter={handleApplyFilter}
            onClearFilter={handleClearFilter}
            onAddClick={() => setShowModal(true)}
            addButtonLabel="Add Category"
            statusFilter={statusOptions}
            filterValue={filterData}
          />

          <CommonTable
            columns={columns}
            data={categoryGetData?.data}
            isLoading={isGetLoading}
            currentPage={pagination?.page}
            totalCount={pagination?.totalCount || 0}
            onSorting={(sortBy) => {
              setPagination({
                ...pagination,
                sortBy,
                sortOrder: pagination?.sortOrder === 'DESC' ? 'ASC' : 'DESC',
                page: 1,
              });
            }}
            onPageChange={(currentPage) =>
              setPagination((prevState) => ({
                ...prevState,
                page: currentPage,
              }))
            }
            setLimit={(limit) =>
              setPagination((prevState) => ({
                ...prevState,
                limit,
              }))
            }
            limit={pagination?.limit}
          />

          {showModal && (
            <AddEditModal
              closeModal={() => setShowModal(false)}
              showModal={showModal}
              isEdit={showModal?.id || false}
            />
          )}

          {showDeleteModal && (
            <CommonActionModal
              showModal={showDeleteModal}
              closeModal={() => setShowDeleteModal(false)}
              isLoading={isLoading}
              title={`Are you sure you want to delete ${renderName(
                showDeleteModal
              )}?`}
              isDelete
              handleAction={handleDelete}
            />
          )}
          {blockCategoryModal && (
            <CommonActionModal
              showModal={!!blockCategoryModal}
              closeModal={() => setBlockCategoryModal(null)}
              title={`Are you sure you want to block ${renderName(
                blockCategoryModal
              )}?`}
              handleAction={async () => {
                await patchCategory(
                  blockCategoryModal?.id,
                  { status: '3' },
                  'Catgeory blocked successfully'
                );
                setBlockCategoryModal(null);
              }}
              isLoading={isLoading === blockCategoryModal?.id}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryIndex;
