import React, { useEffect } from 'react';
import CustomModal from '../../../../Common/CustomModal';
import userStore from '../../../../store/userReducer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Loader from '../../../../Common/Loader';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  first_name: yup.string().required('First name is required'),
  last_name: yup.string().required('Last name is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  phone_number: yup
    .string()
    .required('Phone number is required')
    .test('is-valid-phone', 'Invalid phone number', (value) => {
      const phone = parsePhoneNumberFromString(value || '');
      return phone ? phone.isValid() : false;
    }),
});

const EditModal = ({ closeModal, showModal = false, user = null }) => {
  const { userByIdLoading, patchUser, patchUserLoading } = userStore();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone_number: '',
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone_number: user.phone_number || '',
      });
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    patchUser(user?.id, data, null, () => {
      closeModal();
    });
  };

  const renderSkeletonOr = (content) =>
    userByIdLoading ? <Skeleton height={40} /> : content;

  return (
    <CustomModal
      isLoading={userByIdLoading}
      show={showModal}
      closeModal={closeModal}
      className="common-admin-modal"
      dialgName="modal-medium"
      header={<h5 className="modal-title">Edit User</h5>}
      body={
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="modal-body">
            <div className="lead-form">
              <div className="scroll-modal-wrp">
                <div className="container-fluid">
                  <div className="row">
                    {/* First Name */}
                    <div className="col-md-6">
                      {renderSkeletonOr(
                        <div className="form-floating">
                          <input
                            type="text"
                            placeholder="First Name"
                            className={`form-control ${
                              errors.first_name ? 'error-border' : ''
                            }`}
                            {...register('first_name')}
                            disabled={userByIdLoading}
                          />
                          <label>
                            First Name <span className="star">*</span>
                          </label>
                          {errors.first_name && (
                            <small className="error">
                              {errors.first_name.message}
                            </small>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Last Name */}
                    <div className="col-md-6">
                      {renderSkeletonOr(
                        <div className="form-floating">
                          <input
                            type="text"
                            placeholder="Last Name"
                            className={`form-control ${
                              errors.last_name ? 'error-border' : ''
                            }`}
                            {...register('last_name')}
                            disabled={userByIdLoading}
                          />
                          <label>
                            Last Name <span className="star">*</span>
                          </label>
                          {errors.last_name && (
                            <small className="error">
                              {errors.last_name.message}
                            </small>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      {renderSkeletonOr(
                        <div className="form-floating">
                          <input
                            type="email"
                            placeholder="Email"
                            className={`form-control ${
                              errors.email ? 'error-border' : ''
                            }`}
                            {...register('email')}
                            disabled
                            readOnly
                          />
                          <label>
                            Email <span className="star">*</span>
                          </label>
                          {errors.email && (
                            <small className="error">
                              {errors.email.message}
                            </small>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="col-md-6">
                      {renderSkeletonOr(
                         <div className="form-floating">
                          <Controller
                            name="phone_number"
                            control={control}
                            render={({ field }) => (
                              <PhoneInput
                                {...field}
                                international
                                defaultCountry="IN"
                                countryCallingCodeEditable={false}
                                className={`form-control ${
                                  errors.phone_number ? 'error-border' : ''
                                }`}
                                disabled={userByIdLoading}
                              />
                            )}
                          />
                                                    <label className="mb-1">
                            Phone Number <span className="star">*</span>
                          </label>
                          {errors.phone_number && (
                            <small className="error">
                              {errors.phone_number.message}
                            </small>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="two-btn">
            <button
              type="button"
              className="btn-common close"
              onClick={closeModal}
            >
              Close
            </button>
            <button
              type="submit"
              className="save btn-common green-btn"
              disabled={userByIdLoading || patchUserLoading}
            >
              {patchUserLoading ? <Loader /> : 'Update'}
            </button>
          </div>
        </form>
      }
    />
  );
};

export default EditModal;
