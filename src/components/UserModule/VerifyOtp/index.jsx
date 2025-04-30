import React from 'react';
import OtpInput from 'react-otp-input';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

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
        <div className="inner-container">
          <div className="content-in-wrp">
            <div className="title-sec">Verify OTP</div>
            <div className="desc-sec">
              Paste the relevant portion here and let me know what you
              <br />
              need help with.
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="form-wrp">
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
                      renderInput={(props) => (
                        <input
                          {...props}
                          className={`otp-inp form-contrl ${
                            errors?.otp ? 'error' : ''
                          }`}
                        />
                      )}
                      inputClassName="otp-form"
                      containerStyle={false}
                      skipDefaultStyles={false}
                      // inputStyle={{
                      //   width: '40px',
                      //   height: '40px',
                      //   marginRight: '8px',
                      //   fontSize: '16px',
                      //   borderRadius: '4px',
                      //   border: '1px solid #ccc',
                      // }}
                    />
                  )}
                />
                {errors?.otp?.message && (
                  <span className="error">{errors.otp.message}</span>
                )}
              </div>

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
                <a className="link" href="#">
                  Request again
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
