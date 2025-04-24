import React from 'react';
import Select from 'react-select';

function CustomSelect({
  showIndicator,
  options = [],
  className,
  value,
  onChange,
  ...rest
}) {
  const { isMulti } = { ...rest };

  const classNames = [className];
  if (isMulti) {
    classNames.push('multiple-select');
  }

  return (
    <Select
      value={value}
      onChange={onChange}
      classNamePrefix="react-select"
      className={classNames.join(' ')}
      options={options}
      components={
        showIndicator
          ? {}
          : { DropdownIndicator: () => null, IndicatorSeparator: () => null }
      }
      {...rest}
    />
  );
}

export default CustomSelect;
