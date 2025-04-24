import React, { useEffect, useState } from 'react';
import AddEditModal from './Modal/EditModal.jsx';
import userStore from '../../../store/userReducer.js';
import CommonTable from '../../../Common/Table.jsx';
import CustomDeleteModal from '../../../Common/CommonActionModal.jsx';
import CommonHeader from '../../../Common/CommonHeader.jsx';
import { Tooltip } from 'react-tooltip';
import CommonActionModal from '../../../Common/CommonActionModal.jsx';
import EditModal from './Modal/EditModal.jsx';
import Select from 'react-select';
import Loader from '../../../Common/Loader.jsx';

export const UserIndex = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [blockUserModal, setBlockUserModal] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingStatusUserId, setEditingStatusUserId] = useState(null);

  const {
    isLoading,
    getUser,
    isGetLoading,
    userGetData,
    exitModal,
    deleteUser,
    patchUser,
    patchUserLoading,
  } = userStore();

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalCount: 0,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  useEffect(() => {
    getUser({ ...pagination, search: searchQuery });
  }, [
    pagination.limit,
    pagination.page,
    pagination?.sortBy,
    pagination?.sortOrder,
    searchQuery,
    statusFilter,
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
    DELETED: '0',
    APPROVED: '1',
    PENDING: '2',
    BLOCKED: '3',
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPagination({ ...pagination, page: 1 });
  };

  const handleApplyFilter = () => {
    setPagination({ ...pagination, page: 1 });
  };

  const handleClearFilter = () => {
    setStatusFilter('');
    setPagination({ ...pagination, page: 1 });
  };

  const statusOptions = Object.entries(USER_STATUS).map(([label, value]) => ({
    label,
    value,
  }));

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
      cell: ({ row }) => {
        const statusName = Object.keys(USER_STATUS).find(
          (key) => USER_STATUS[key] === row.status.toString()
        );
        return (
          <>
            {editingStatusUserId === row.id ? (
              <>
                <Select
                  name="status"
                  options={statusOptions}
                  value={statusOptions?.find(
                    (opt) => opt.value === selectedUser?.status
                  )}
                  isLoading={patchUserLoading}
                  onChange={(selected) => handleStatusChange(selected, row)}
                  classNamePrefix="react-select"
                  isSearchable={false}
                  isClearable={false}
                  isDisabled={patchUserLoading}
                />
                <button
                  onClick={handleSubmit}
                  className="btn btn-primary btn-sm"
                  disabled={
                    patchUserLoading || selectedUser?.status === row.status
                  }
                >
                  {patchUserLoading ? <Loader /> : 'Save'}
                </button>
              </>
            ) : (
              <button
                className={`btn btn-status ${
                  statusName ? statusName.toLowerCase() : ''
                }`}
                onClick={() => setEditingStatusUserId(row.id)}
              >
                {statusName || 'Unknown'}
                <img src="img/pen.svg" alt="edit" />
              </button>
            )}
          </>
        );
      },
    },
    {
      name: 'Actions',
      selector: 'actions',
      thclass: 'action-th',
      disableViewClick: true,
      cell: ({ row }) => (
        <div className="actions">
          <Tooltip className="tooltip-action" id="view" />
          <button
            className="btn btn-action view"
            data-tooltip-id="view"
            data-tooltip-content="View"
          >
            <img src="img/eye-circle.svg" alt="eye" />
          </button>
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

          <Tooltip className="tooltip-action" id="block" />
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
          </div>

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

  const handleStatusChange = (selected, row) => {
    const newStatus = selected.value;
    setSelectedUser({ ...row, status: newStatus });
  };

  const handleSubmit = async () => {
    const newStatus = selectedUser.status;
    try {
      await patchUser(selectedUser.id, { status: newStatus }, null, () => {
        setEditingStatusUserId(null);
        setSelectedUser((prev) => ({ ...prev, status: newStatus }));
      });
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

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
        </div>
      </div>
    </div>
  );
};

export default UserIndex;
