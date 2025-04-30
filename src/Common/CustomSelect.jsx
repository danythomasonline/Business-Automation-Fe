import React from 'react';
import Select from 'react-select';

function CustomSelect({
  showIndicator,
  options = [],
  className,
  value,
  onChange,
  disabled,
  position = 'auto',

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
      isDisabled={disabled}
      onChange={onChange}
      menuPlacement={position}
      menuPortalTarget={document.body}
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
