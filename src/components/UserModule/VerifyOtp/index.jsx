import React from 'react';
import OtpInput from 'react-otp-input';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { NavLink } from 'react-router-dom';

// Validation schema
const schema = yup.object().shape({
  otp: yup
    .string()
    .required('OTP is required')
    .length(6, 'OTP must be 6 digits'),
});

const VerifyOtpPage = ({ isLoading = false }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      otp: '',
    },
  });

  const onSubmit = (data) => {
    console.log('Submitted OTP:', data.otp);
    // Your OTP verification logic here
  };

  return (
    <div className="outer-wrp">
      <div className="island-wrp otp">
        
          <div className="content-in-wrp">
            <div className="title-sec">Verify OTP</div>
            <div className="desc-sec">
              Paste the relevant portion here and let me know what you
              <br />
              need help with.
            </div>
            </div>
            <>
            <form onSubmit={handleSubmit(onSubmit)} className="form-wrp">
            <div className="inner-container">
            <div className="content-in-wrp">
              <div className="otp-wrp">
                <Controller
                  name="otp"
                  control={control}
                  render={({ field }) => (
                    <OtpInput
                      value={field.value}
                      onChange={field.onChange}
                      numInputs={6}
                      isInputNum
                      shouldAutoFocus
                      //   inputClassName="otp-form"
                      containerStyle={false}
                      skipDefaultStyles={false}
                      renderInput={(props) => (
                        <input
                          {...props}
                          className={`otp-inp form-contrl ${
                            errors?.otp ? 'error' : ''
                          }`}
                          onKeyDown={(e) => {
                            const allowedKeys = [
                              'Backspace',
                              'Tab',
                              'ArrowLeft',
                              'ArrowRight',
                            ];
                            if (
                              !/[0-9]/.test(e.key) &&
                              !allowedKeys.includes(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }}
                        />
                      )}
                      onPaste={(e) => {
                        e.preventDefault();
                        const pasted = e.clipboardData.getData('Text');
                        if (/^\d+$/.test(pasted)) {
                          const trimmed = pasted.slice(0, 6);
                          field.onChange(trimmed);
                        }
                      }}
                    />
                  )}
                />
                {errors?.otp?.message && (
                  <span className="error">{errors.otp.message}</span>
                )}
              </div>
              </div>
              </div>
              <div className="content-in-wrp">
              <div className="btn-wrp">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? 'Verifying...' : 'Verify'}
                </button>
              </div>

              <div className="acc-blk">
                Didn’t receive code?{' '}
                <NavLink className="link" type="button">
                  Request again
                </NavLink>
              </div>
              </div>
            </form>
            </>


      </div>
    </div>
  );
};

export default VerifyOtpPage;
