import React, { useEffect, useState } from 'react';
import AddEditModal from './Modal/AddEditModal';

const index = (props) => {
  const [showModal, setShowModal] = useState(true);
  return (
    <AddEditModal
      closeModal={() => setShowModal(false)}
      showModal={showModal}
      isEdit={showModal?.id || false}
    />
  );
};

index.propTypes = {};

export default index;
