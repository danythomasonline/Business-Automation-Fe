import React from 'react';
import OtpInput from 'react-otp-input';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import userStore from '../../../store/userReducer';
import Loader from '../../../Common/Loader';

// Validation schema
const schema = yup.object().shape({
  otp: yup
    .string()
    .required('OTP is required')
    .length(6, 'OTP must be 6 digits'),
});

const VerifyOtpPage = () => {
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
  const { VerifyOtp, verifyLoading } = userStore();

  const params = useParams();
  const navigate = useNavigate();
  const onSubmit = (data) => {
    VerifyOtp({ token: params?.id, otp: data?.otp }, () => navigate('/login'));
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
                        inputClassName="otp-form"
                        //   inputStyle={{
                        //     width: '100%',
                        //     // height: '100%',
                        //     // marginRight: '8px',
                        //     // fontSize: '16px',
                        //     // borderRadius: '4px',
                        //     // border: '1px solid #ccc',
                        //   }}
                        containerStyle={{
                          width: '100%',
                          flex: '1 1 auto',
                          justifyContent: 'center',
                        }}
                        containerClassName="container-otp"
                        skipDefaultStyles={true}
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
                  disabled={verifyLoading}
                >
                  {verifyLoading ? <Loader /> : 'Verify'}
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
