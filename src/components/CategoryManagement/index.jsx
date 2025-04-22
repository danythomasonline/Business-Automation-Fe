import React, { useEffect, useState } from 'react';
import AddEditModal from './Models/addEditModal.jsx';
import categoryStore from '../../store/categoryReducer.js';
import CommonTable from '../../Common/table.jsx';
import CustomDeleteModal from '../../Common/customDeleteModal.jsx';

export const CategoryIndex = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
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
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalCount: 0,
  });

  useEffect(() => {
    getCategory(pagination);
  }, [pagination.limit, pagination.page]);
  useEffect(() => {
    if (exitModal) {
      setShowDeleteModal(null);
      setShowModal(null);
      categoryStore.setState({
        exitModal: false,
        addedImages: null,
        singleFile: null,
      });
    }
  }, [exitModal]);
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
    DELETED: '0',
    APPROVED: '1',
    PENDING: '2',
    BLOCKED: '3',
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
      name: 'Category Created date',
      selector: 'createdAt',
      thclass: 'jd',
      sort: true,
      isDate: true,
    },
    {
      name: 'Status',
      selector: 'status',
      thclass: 'status-th',
      contentClass: 'status',
      cell: ({ row }) => {
        const statusName = Object.keys(CATEGORY_STATUS).find(
          (key) => CATEGORY_STATUS[key] === row.status.toString()
        );

        return (
          <button
            className={`btn btn-status ${
              statusName ? statusName.toLowerCase() : ''
            }`}
          >
            {statusName ? statusName : 'Unknown'}
          </button>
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
          <button
            className="btn btn-action edit"
            onClick={() => {
              getCategoryById(row?.id);
              setShowModal(row);
            }}
          >
            <img src="img/edit.svg" alt="edit" />
          </button>
          <button
            className="btn btn-action block"
            onClick={() => {
              patchCategory(
                row?.id,
                { status: '3' },
                'Category blocked successfully'
              );
            }}
            disabled={row?.status === '3'}
          >
            <img src="img/usr-block.svg" alt="block" />
          </button>
          <button
            className="btn btn-action delete"
            type="button"
            data-bs-toggle="modal"
            data-bs-target="#deleteModal"
            onClick={() => setShowDeleteModal(row)}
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
          <CommonTable
            columns={columns}
            data={categoryGetData?.data}
            isLoading={isGetLoading}
            currentPage={pagination?.page}
            totalCount={pagination?.totalCount || 0}
          />
          {showModal ? (
            <AddEditModal
              closeModal={() => setShowModal(false)}
              showModal={showModal}
              isEdit={showModal?.id || false}
            />
          ) : null}

          {showDeleteModal ? (
            <CustomDeleteModal
              showModal={showDeleteModal}
              closeModal={() => setShowDeleteModal(false)}
              isLoading={isLoading}
              deleteTitle={`Are you sure you want to delete this ${renderName(
                showDeleteModal
              )}?`}
              handleDelete={handleDelete}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
