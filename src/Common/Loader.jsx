import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loader = ({ size = 'sm' }) => {
  return (
    <Spinner
      size={size}
      as="span"
      animation="border"
      variant="light"
      aria-hidden="true"
      className="custom-spinner"
    />
  );
};

export default Loader;
