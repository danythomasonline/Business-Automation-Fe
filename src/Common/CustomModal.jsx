import { useLocation } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import '../styles/admin-styles/scss/modal-designs.scss';
import '../styles/admin-styles/scss/form-designs.scss';
import '../styles/admin-styles/scss/prospect-modal.scss';
import '../styles/admin-styles/scss/table-common.scss';

export default function CustomModal({
  defaultHeader,
  className,
  dialgName,
  show,
  closeModal,
  body,
  footer,
  header,
  bodyClassname,
  createModal,
  disableCenter,
  contentClassName,
  isLoading,
  isNoCloseButton,
}) {
  const location = useLocation();
  // const titleName = getSidenavTitle(location?.pathname);

  return (
    <Modal
      className={className || ''}
      dialogClassName={dialgName || ''}
      contentClassName={contentClassName || ''}
      show={show}
      onHide={closeModal}
      backdrop="static"
      centered={!disableCenter}
    >
      {(header || defaultHeader || isLoading) && (
        <Modal.Header
          style={
            (isLoading && !defaultHeader && !header && { padding: '0' }) || {}
          }
        >
          {isLoading && <div className="animate-progress top-position" />}
          {header ||
            (defaultHeader && (
              <h5 className="modal-title">{`${defaultHeader}`}</h5>
            )) ||
            ''}
          {!isNoCloseButton && (
            <button
              type="button"
              className="btn-close"
              onClick={closeModal}
            ></button>
          )}
        </Modal.Header>
      )}
      {console.log(body)}
      {createModal ? (
        <Modal.Body className={bodyClassname || ''}>{body}</Modal.Body>
      ) : (
        body
      )}
      {footer || null}
    </Modal>
  );
}
