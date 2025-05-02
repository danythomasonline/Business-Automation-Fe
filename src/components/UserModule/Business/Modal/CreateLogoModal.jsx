import React, { useState } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import businessStore from '../../../../store/businessReducer';

const CreateLogoModal = ({
  showModal,
  close,
  data,
  handleCreateLogoSubmit,
}) => {
  const [promptText, setPromptText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const { getLogo, logoResponse, getIsLogo } = businessStore();

  const handleGenerate = () => {
    console.log(data);
    getLogo({ ...data, promptText });
  };

  const handleSelectImage = (image) => {
    setSelectedImage(image);
  };

  const renderHeader = () => <h1 className="modal-title">Generate Logo</h1>;

  const renderFooter = () => (
    <>
      <button
        className="btn btn-primary generate"
        onClick={handleGenerate}
        disabled={getIsLogo}
      >
        {getIsLogo && (
          <span
            className="spinner-border spinner-border-sm me-2"
            role="status"
            aria-hidden="true"
          ></span>
        )}
        Build with AI
        <span className="icon">
          <img src="./img/build-ai-icon-small.svg" alt="" />
        </span>
      </button>

      <button
        className="btn btn-primary"
        onClick={() => handleCreateLogoSubmit(selectedImage)}
        disabled={!selectedImage}
      >
        Submit
        <span className="icon">
          <img src="./img/build-ai-icon-small.svg" alt="" />
        </span>
      </button>
    </>
  );

  const renderBody = () => (
    <div>
      <div className="prompt-wrp">
        <label htmlFor="prompt" className="form-label">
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
        {logoResponse?.images?.length
          ? logoResponse.images.map((imgUrl, idx) => (
              <div
                key={idx}
                className={`logos ${
                  selectedImage === imgUrl ? 'selected' : ''
                }`}
                onClick={() => handleSelectImage(imgUrl)}
              >
                <img src={imgUrl} alt={`Logo ${idx + 1}`} />
              </div>
            ))
          : null}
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
      defaultHeader="Generate Logo"
      headerClass="modal-hdr"
      createModal
      footer={renderFooter()}
    />
  );
};

export default CreateLogoModal;
