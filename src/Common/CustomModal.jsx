import { useLocation } from 'react-router-dom';
import { Modal } from 'react-bootstrap';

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
  headerClass,
}) {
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
        <Modal.Header className={headerClass}>
          {header ||
            (defaultHeader && (
              <h5 className={`modal-title`}>{`${defaultHeader}`}</h5>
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
      {createModal ? (
        <Modal.Body className={bodyClassname || ''}>{body}</Modal.Body>
      ) : (
        body
      )}
      {footer ? <Modal.Footer> {footer}</Modal.Footer> : null}
    </Modal>
  );
}
