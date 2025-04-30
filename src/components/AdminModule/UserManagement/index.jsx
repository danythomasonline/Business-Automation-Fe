import React, { useEffect, useRef, useState } from 'react';
import AddEditModal from './Modal/EditModal.jsx';
import userStore from '../../../store/userReducer.js';
import CommonTable from '../../../Common/Table.jsx';
import CustomDeleteModal from '../../../Common/CommonActionModal.jsx';
import CommonHeader from '../../../Common/CommonHeader.jsx';
import { Tooltip } from 'react-tooltip';
import CommonActionModal from '../../../Common/CommonActionModal.jsx';
import EditModal from './Modal/EditModal.jsx';
import CustomSelect from '../../../Common/CustomSelect.jsx';
import ViewModal from './Modal/viewModal.jsx';
import editPenIcon from '../../../../public/img/pen-edit.svg';
import moment from 'moment';

export const UserIndex = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [blockUserModal, setBlockUserModal] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingStatusUserId, setEditingStatusUserId] = useState(null);
  const [showViewModal, setShowViewModal] = useState(null);
  const [filterData, setFilterData] = useState({
    status: '',
    fromDate: '',
    toDate: '',
  });

  const {
    isLoading,
    getUser,
    isGetLoading,
    userGetData,
    exitModal,
    deleteUser,
    patchUser,
    patchUserLoading,
    getUserById,
    userByIdLoading,
    userDetail,
  } = userStore();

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

    getUser({ ...pagination, search: searchQuery, ...cleanedFilter });
  }, [
    pagination.limit,
    pagination.page,
    pagination?.sortBy,
    pagination?.sortOrder,
    searchQuery,
    filterData,
  ]);

  useEffect(() => {
    if (exitModal) {
      setShowDeleteModal(null);
      setShowModal(null);
      userStore.setState({
        exitModal: false,
        addedImages: null,
        singleFile: null,
      });
    }
  }, [exitModal]);

  useEffect(() => {
    const newTotal = userGetData?.total_count || 0;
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
  }, [userGetData?.total_count]);

  const handleDelete = () => {
    deleteUser({ id: showDeleteModal?.id, data: { status: '0' } });
  };

  const renderName = ({ first_name, last_name }) =>
    `${first_name}${last_name ? ' ' + last_name : ''}`;

  const USER_STATUS = {
    // DELETED: '0',
    ACTIVE: '1',
    BLOCKED: '2',
    PENDING: '3',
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
    setFilterData({ status: '', fromDate: '', toDate: '' });
    setPagination({ ...pagination, page: 1 });
  };

  const statusOptions = [
    // { label: 'DELETED', value: '0' },
    { label: 'ACTIVE', value: '1' },
    { label: 'BLOCKED', value: '2' },
    { label: 'PENDING', value: '3' },
  ];

  const selectRef = useRef(null);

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

  const renderStatus = (row) => {
    const statusName = Object.keys(USER_STATUS)?.find(
      (key) => USER_STATUS[key] === row.status.toString()
    );

    if (editingStatusUserId === row.id) {
      return (
        <div className="status">
          <div className="loan-status-wrp" ref={selectRef}>
            <CustomSelect
              name="status"
              options={statusOptions}
              value={statusOptions.find((opt) => opt.value === row.status)}
              isLoading={patchUserLoading}
              onChange={(selected) => {
                const selectedValue = selected.value;
                if (selectedValue !== row.status) {
                  patchUser(row?.id, { status: selectedValue }, null, () => {
                    setEditingStatusUserId(null);
                  });
                } else {
                  setEditingStatusUserId(null);
                }
              }}
              disabled={patchUserLoading}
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
      name: 'Email Address',
      selector: 'email',
      thclass: 'email',
      contentClass: 'table-content',
      sort: true,
    },
    {
      name: 'First Name',
      selector: 'first_name',
      thclass: 'name',
      contentClass: 'table-content',
      sort: true,
    },
    {
      name: 'Last Name',
      selector: 'last_name',
      thclass: 'name',
      contentClass: 'table-content',
      sort: true,
    },
    {
      name: 'Phone Number',
      selector: 'phone_number',
      thclass: 'phone',
      contentClass: 'table-content',
      sort: true,
    },
    {
      name: 'Joined Date',
      selector: 'created_at',
      thclass: 'jd',
      contentClass: 'table-content',
      sort: true,
      isDate: true,
    },
    {
      name: 'Status',
      selector: 'status',
      thclass: 'status-th',
      contentClass: 'status',
      sort: true,
      cell: ({ row }) => renderStatus(row),
    },

    {
      name: 'Actions',
      selector: 'actions',
      thclass: 'action-th',
      disableViewClick: true,
      cell: ({ row }) => (
        <div className="actions">
          {row.status !== '2' && (
            <>
              <Tooltip className="tooltip-action" id="view" />
              <button
                class="btn btn-action view"
                data-tooltip-id="view"
                data-tooltip-content="View"
                onClick={() => {
                  getUserById(row?.id);
                  setShowViewModal(true);
                }}
              >
                <img src="img/eye-circle.svg" alt="eye" />
              </button>
            </>
          )}

          {row.status !== '2' && (
            <>
              <Tooltip className="tooltip-action" id="edit" />
              <button
                className="btn btn-action edit"
                onClick={() => {
                  setSelectedUser(row);
                  setShowModal(true);
                }}
                data-tooltip-id="edit"
                data-tooltip-content="Edit User"
              >
                <img src="img/edit.svg" alt="edit" />
              </button>
            </>
          )}

          {/* <Tooltip className="tooltip-action" id="block" />
          <div
            data-tooltip-id="block"
            data-tooltip-content={
              row?.status === '3' ? 'Unblock user' : 'Block user'
            }
            className="tooltip-wrapper"
          >
            <button
              className="btn btn-action block"
              onClick={() => {
                setBlockUserModal(row);
              }}
            >
              {row?.status === '3' ? (
                <img src="img/usr-block.svg" alt="block" />
              ) : (
                <img src="img/usr-blocked.svg" alt="block" />
              )}
            </button>
          </div> */}

          <Tooltip className="tooltip-action" id="delete" />
          <button
            className="btn btn-action delete"
            type="button"
            onClick={() => setShowDeleteModal(row)}
            data-tip="Delete user"
            data-tooltip-id="delete"
            data-tooltip-content={'Delete'}
          >
            <img src="img/delete.svg" alt="delete" />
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
            title="User Management"
            searchPlaceholder="Search "
            onSearchChange={handleSearchChange}
            onApplyFilter={handleApplyFilter}
            onClearFilter={handleClearFilter}
            statusFilter={[
              { value: '1', label: 'Approved' },
              { value: '2', label: 'Pending' },
              { value: '3', label: 'Rejected' },
            ]}
            filterValue={filterData}
          />

          <CommonTable
            columns={columns}
            data={userGetData?.data}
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
            onRowDoubleClick={(row) => {
              getUserById(row?.id);
              setShowViewModal(true);
              // Call whatever function you want on double click
              // Example: open edit modal, navigate to detail page, etc.
            }}
          />

          {showModal && (
            <EditModal
              closeModal={() => setShowModal(false)}
              showModal={showModal}
              user={selectedUser}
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

          {blockUserModal && (
            <CommonActionModal
              showModal={!!blockUserModal}
              closeModal={() => setBlockUserModal(null)}
              title={`Are you sure you want to ${
                blockUserModal?.status === '3' ? 'unblock' : 'block'
              } ${renderName(blockUserModal)}?`}
              handleAction={async () => {
                const newStatus = blockUserModal?.status === '3' ? '1' : '3';
                await patchUser(
                  blockUserModal?.id,
                  { status: newStatus },
                  `User ${
                    newStatus === '3' ? 'blocked' : 'unblocked'
                  } successfully`
                );
                setBlockUserModal(null);
              }}
              isLoading={patchUserLoading}
            />
          )}

          {showViewModal && (
            <ViewModal
              showModal={showViewModal}
              closeModal={() => setShowViewModal(false)}
              data={userDetail}
              isLoading={userByIdLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UserIndex;
