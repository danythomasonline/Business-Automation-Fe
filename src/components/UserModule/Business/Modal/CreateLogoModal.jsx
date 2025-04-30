import React, { useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import businessStore from '../../../../store/businessReducer';

const CreateLogoModal = ({ showModal, close, data }) => {
  const [promptText, setPromptText] = useState('');
  const { getLogo, logoResponse, getIsLogo } = businessStore();
  const renderHeader = () => (
    <div class="modal-header">
      <h1 class="modal-title">Generate Logo</h1>
    </div>
  );
  const renderFooter = () => (
    <div class="modal-footer">
      <button
        class="btn btn-primary generate"
        onClick={() => getLogo({ promptText, ...data })}
      >
        {getIsLogo ? (
          <span
            className="spinner-border spinner-border-sm me-2"
            role="status"
            aria-hidden="true"
          ></span>
        ) : null}
        Build with AI
        <span class="icon">
          <img src="./img/build-ai-icon-small.svg" alt="" />
        </span>
      </button>
      <button class="btn btn-primary generate">
        Submit
        <span class="icon">
          <img src="./img/build-ai-icon-small.svg" alt="" />
        </span>
      </button>
    </div>
  );
  const renderBody = () => (
    <div>
      <div class="prompt-wrp">
        <label for="" class="form-label">
          Enter Your Prompt
        </label>
        <textarea
          id="prompt"
          name="prompt"
          className="prompt-text"
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          rows="6"
        />
      </div>
      <div className="logo-listing-blk">
        <div
          className="logos"
          onClick={() => handleSelectImage('./img/client-logo.png')}
        >
          <img src="./img/client-logo.png" alt="" />
        </div>
        <div
          className="logos"
          onClick={() => handleSelectImage('./img/client-logo2.png')}
        >
          <img src="./img/client-logo2.png" alt="" />
        </div>
        <div
          className="logos"
          onClick={() => handleSelectImage('./img/client-logo3.png')}
        >
          <img src="./img/client-logo3.png" alt="" />
        </div>
        <div
          className="logos"
          onClick={() => handleSelectImage('./img/client-logo.png')}
        >
          <img src="./img/client-logo.png" alt="" />
        </div>
      </div>
    </div>
  );
  return (
    <CustomModal
      className="modal fade generate-img-modal generate-logo-modal-wrap"
      dialgName="modal-dialog-scrollable"
      contentClassName="modal-content"
      show={showModal}
      closeModal={close}
      body={renderBody()}
      header={renderHeader()}
      defaultHeader={'Generate Logo'}
      headerClass="modal-hdr"
      createModal
      footer={renderFooter()}
    />
  );
};

export default CreateLogoModal;
