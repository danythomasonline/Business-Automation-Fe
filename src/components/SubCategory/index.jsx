import { useEffect, useState } from 'react';
import CommonActionModal from '../../Common/CommonActionModal';
import CommonHeader from '../../Common/CommonHeader';
import CommonTable from '../../Common/Table';
import subCategoryStore from '../../store/subCategoryReducer';
import AddEditModal from './Modals/AddEditModal';

const SubCategory = () => {
    const [showModal, setShowModal] = useState({
        type: '',
        data: null,
    });
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        totalCount: 0,
    });

    const { getSubCategory, subCategoryGetData, isGetLoading, patchSubCategory } = subCategoryStore();

    useEffect(() => {
        getSubCategory(pagination);
    }, [pagination.limit, pagination.page]);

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
            name: 'Category',
            selector: 'category_name',
            thclass: 'mail',
            contentClass: 'table-content',
            sort: true,
            capitalizedText: true,
        },
        {
            name: 'Added On',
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
                        className={`btn btn-status ${statusName ? statusName.toLowerCase() : ''}`}
                        data-tip={statusName === 'BLOCKED' ? 'This category is blocked' : ''}
                    >
                        {statusName || 'Unknown'}
                        {/* <Tooltip /> */}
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
                    {row?.status !== '0' && (
                        <button
                            className="btn btn-action edit"
                            onClick={() => {
                                setShowModal({ type: 'EDIT', data: row });
                            }}
                        >
                            <img src="img/edit.svg" alt="edit" />
                        </button>
                    )}

                    {row?.status !== '0' && (
                        <button
                            className="btn btn-action block"
                            onClick={() => {
                                patchSubCategory(row?.id, row?.status === '1' ? { status: '3' } : { status: '1' });
                            }}
                        >
                            <img src="img/usr-block.svg" alt="block" />
                        </button>
                    )}
                    <button
                        className="btn btn-action delete"
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                        onClick={() => setShowModal({ type: 'DELETE', data: row })}
                    >
                        <img src="img/delete.svg" alt="delete" />
                    </button>
                </div>
            ),
        },
    ];

    const closeModal = () => {
        setShowModal({
            type: '',
            data: null,
        });
    };
    return (
        <div className="page-body">
            <div className="prospect">
                <div className="container-fluid">
                    <CommonHeader
                        title="Sub Category Management"
                        searchPlaceholder="Search Categories..."
                        // onSearchChange={handleSearchChange}
                        // onApplyFilter={handleApplyFilter}
                        // onClearFilter={handleClearFilter}
                        onAddClick={() => setShowModal({ type: 'ADD' })}
                        addButtonLabel="Add Sub Category"
                    />
                    <CommonTable
                        columns={columns}
                        data={subCategoryGetData?.data}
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
                    />
                    {(showModal.type === 'ADD' || showModal.type === 'EDIT') && (
                        <AddEditModal showModal={showModal} closeModal={closeModal} />
                    )}

                    {showModal.type === 'DELETE' && (
                        <CommonActionModal
                            showModal={showModal}
                            closeModal={closeModal}
                            // isLoading={isLoading}
                            title={`Are you sure you want to delete ${showModal?.data?.name}?`}
                            handleAction={() => {
                                patchSubCategory(showModal.data?.id, { status: '0' }, () => {
                                    closeModal();
                                });
                            }}
                            isDelete
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default SubCategory;
