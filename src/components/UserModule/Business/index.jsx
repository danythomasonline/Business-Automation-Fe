import React, { useState } from 'react';
import '../../../styles/user-styles/scss/business.scss';
import AddEditModal from './Modal/AddEditModal.jsx';
import businessStore from '../../../store/businessReducer.js';

const businessList = [
  {
    title: 'Acme Corporation',
    description: 'Leading provider of innovative tech solutions.',
    category: 'Technology',
    image: '',
    url: 'https://www.acmecorp.com',
    urlText: 'Visit Website',
  },
  {
    title: 'Green Gardens',
    description: 'Eco-friendly landscaping services.',
    category: 'Environment',
    image: '', // No image
    url: 'https://www.greengardens.com',
    urlText: 'Visit Green Gardens',
  },
  {
    title: 'Blue Ocean Marketing',
    description: 'Digital marketing solutions for small businesses.',
    category: 'Marketing',
    image: '',
    url: 'https://www.blueoceanmarketing.com',
    urlText: 'Explore Services',
  },
];

export const Business = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="inner-wrp">
      <div className="container custom-container">
        <div className="top-info-wrp">
          <div className="title-sec common-title">Business</div>
          <div className="sec-rt">
            <button
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#addBusiness"
              onClick={() => setShowModal(true)}
            >
              <span className="ico">
                <img src="/img/plus-icon.svg" alt="Add icon" />
              </span>
              <span className="txt">Add</span>
            </button>
          </div>
        </div>

        <div className="bussiness-blks-wrp">
          {businessList.length > 0 ? (
            businessList.map((item, idx) => (
              <div className="blks" key={idx}>
                <div className={`blk-top ${!item.image ? 'no-data' : ''}`}>
                  {item.image ? (
                    <img src={item.image} alt="" />
                  ) : (
                    <div className="no-data-blk">
                      <img
                        src="/img/no-image-category.png"
                        alt="No image available"
                      />
                    </div>
                  )}
                </div>
                <div className="blk-cont">
                  <div className="box-title">{item.title}</div>
                  <div className="box-desc">{item.description}</div>
                  <div className="category-list">
                    <span>Category:</span>
                    <span className="list-item">{item.category}</span>
                  </div>
                  <div className="box-url">
                    <a
                      className="link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.urlText}
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No businesses found.</p>
          )}
        </div>
      </div>
      {!!showModal && (
        <AddEditModal
          closeModal={() => {
            setShowModal(false);
            businessStore.setState({
              postResponseData: {},
              businessData: {},
              existModal: false,
            });
          }}
          showModal={showModal}
          isEdit={showModal?.id || false}
        />
      )}
    </div>
  );
};

export default Business;
