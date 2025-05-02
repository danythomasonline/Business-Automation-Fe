import React, { useEffect, useState } from 'react';
import '../../../styles/admin-styles/scss/profile.scss';
import userStore from '../../../store/userReducer';
import { getItem } from '../../../helpers/localStorage';
import Skeleton from 'react-loading-skeleton';
import PhoneInput from 'react-phone-number-input';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import parsePhoneNumberFromString from 'libphonenumber-js';

const validationSchema = yup.object({
  first_name: yup.string().trim().required('First name is required'),
  last_name: yup.string().trim().required('Last name is required'),
  phone_number: yup
    .string()
    .trim()
    .required('Phone number is required')
    .test('is-valid-phone', 'Invalid phone number', (value) => {
      const phone = parsePhoneNumberFromString(value || '');
      return phone ? phone.isValid() : false;
    }),
});
const UserProfile = () => {
  const {
    isLoading,
    getUserById,
    userDetail,
    patchUser,
    exitModal,
    patchUserLoading,
  } = userStore();
  const [isEdit, setIsEdit] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const authData = JSON.parse(getItem('authData'));

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone_number: '',
    photo: null,
  });

  useEffect(() => {
    if (exitModal) {
      setIsEdit(false);
      reset(errors);
      userStore.setState({
        exitModal: false,
      });
    }
  }, [exitModal]);

  useEffect(() => {
    getUserById(authData?.id);
  }, []);

  useEffect(() => {
    if (isEdit) {
      setFormData({
        first_name: userDetail?.first_name,
        last_name: userDetail?.last_name,
        phone_number: userDetail?.phone_number,
        photo: userDetail?.photo,
        preview: userDetail?.photo,
      });
      setValue('first_name', userDetail?.first_name || '');
      setValue('last_name', userDetail?.last_name || '');
      setValue('phone_number', userDetail?.phone_number || '');
    }
  }, [userDetail, isEdit, setValue]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData({ photo: file, preview: previewUrl });
    }
  };

  const handleSave = (data) => {
    const updatedData = new FormData();
    updatedData.append('first_name', data.first_name);
    updatedData.append('last_name', data.last_name);
    updatedData.append('email', userDetail?.email);
    updatedData.append('phone_number', data.phone_number);

    if (formData.photo) {
      updatedData.append('photo', formData.photo);
    }
    patchUser(authData?.id, updatedData);
  };

  return (
    <div className="page-body">
      <div className="container custom-container">
        <div className="row">
          <div className="profile-sec">
            <div className="top-head">My Profile</div>
            {!isEdit ? (
              <div className="profile-inner">
                <div className="profile-pic">
                  {isLoading || (!isImageLoaded && userDetail?.photo) ? (
                    <Skeleton circle={true} height={100} width={100} />
                  ) : null}
                  <div
                    className="profile-img"
                    style={{ display: isImageLoaded ? 'block' : 'none' }}
                  >
                    <img
                      src={userDetail?.photo}
                      alt="user"
                      onLoad={() => setIsImageLoaded(true)}
                      onError={() => setIsImageLoaded(true)}
                      loading="lazy"
                    />
                  </div>
                  {!userDetail?.photo && (
                    <div className="profile-img">
                      <img
                        src="img/user-pic.png"
                        alt="default user"
                        style={{ display: 'block' }}
                      />
                    </div>
                  )}
                </div>
                <div className="profile-details">
                  <div className="profile-name pb-0">
                    <div className="top-img">
                      <div className="imag-sec">
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="9.208"
                            height="13.08"
                            viewBox="0 0 9.208 13.08"
                          >
                            <g
                              id="Group_70317"
                              data-name="Group 70317"
                              transform="translate(-958.961 -148)"
                            >
                              <path
                                id="Vector"
                                d="M3.107,0a3.1,3.1,0,0,0-.078,6.207.528.528,0,0,1,.144,0h.046A3.1,3.1,0,0,0,3.107,0Z"
                                transform="translate(960.458 148)"
                                fill="#1A8FFF"
                              />
                              <path
                                id="Vector-2"
                                data-name="Vector"
                                d="M7.927.912a6.494,6.494,0,0,0-6.638,0A2.582,2.582,0,0,0,0,3.025a2.56,2.56,0,0,0,1.282,2.1A6.043,6.043,0,0,0,4.6,6.046a6.043,6.043,0,0,0,3.322-.922A2.58,2.58,0,0,0,9.208,3.012,2.575,2.575,0,0,0,7.927.912Z"
                                transform="translate(958.961 155.034)"
                                fill="#1A8FFF"
                              />
                            </g>
                          </svg>
                        </span>
                        <span className="details">First name</span>
                      </div>
                      <div className="text-sec">
                        {isLoading ? (
                          <Skeleton width={100} />
                        ) : (
                          userDetail?.first_name
                        )}
                      </div>
                    </div>
                    <div className="top-img">
                      <div className="imag-sec">
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="9.208"
                            height="13.08"
                            viewBox="0 0 9.208 13.08"
                          >
                            <g
                              id="Group_70317"
                              data-name="Group 70317"
                              transform="translate(-958.961 -148)"
                            >
                              <path
                                id="Vector"
                                d="M3.107,0a3.1,3.1,0,0,0-.078,6.207.528.528,0,0,1,.144,0h.046A3.1,3.1,0,0,0,3.107,0Z"
                                transform="translate(960.458 148)"
                                fill="#1A8FFF"
                              />
                              <path
                                id="Vector-2"
                                data-name="Vector"
                                d="M7.927.912a6.494,6.494,0,0,0-6.638,0A2.582,2.582,0,0,0,0,3.025a2.56,2.56,0,0,0,1.282,2.1A6.043,6.043,0,0,0,4.6,6.046a6.043,6.043,0,0,0,3.322-.922A2.58,2.58,0,0,0,9.208,3.012,2.575,2.575,0,0,0,7.927.912Z"
                                transform="translate(958.961 155.034)"
                                fill="#1A8FFF"
                              />
                            </g>
                          </svg>
                        </span>
                        <span className="details">Last name</span>
                      </div>
                      <div className="text-sec">
                        {isLoading ? (
                          <Skeleton width={100} />
                        ) : (
                          userDetail?.last_name
                        )}
                      </div>
                    </div>
                    <div className="top-img">
                      <div className="imag-sec">
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11.373"
                            height="9.667"
                            viewBox="0 0 11.373 9.667"
                          >
                            <path
                              id="Vector"
                              d="M8.53,0H2.843A2.55,2.55,0,0,0,0,2.843V6.824A2.55,2.55,0,0,0,2.843,9.667H8.53a2.55,2.55,0,0,0,2.843-2.843V2.843A2.55,2.55,0,0,0,8.53,0ZM8.8,3.463,7.017,4.885a2.2,2.2,0,0,1-2.661,0L2.576,3.463a.437.437,0,0,1-.068-.6.425.425,0,0,1,.6-.068l1.78,1.422a1.357,1.357,0,0,0,1.6,0l1.78-1.422a.42.42,0,0,1,.6.068A.431.431,0,0,1,8.8,3.463Z"
                              fill="#1A8FFF"
                            />
                          </svg>
                        </span>
                        <span className="details">Email ID</span>
                      </div>
                      <div className="text-sec">
                        {isLoading ? (
                          <Skeleton width={200} />
                        ) : (
                          userDetail?.email
                        )}
                      </div>
                    </div>
                    <div className="top-img">
                      <div className="imag-sec">
                        <span className="icon">
                          <img src="img/phone-icon.svg" alt="" />
                        </span>
                        <span className="details">Phone number</span>
                      </div>
                      <div className="text-sec">
                        {isLoading ? (
                          <Skeleton width={120} />
                        ) : (
                          userDetail?.phone_number
                        )}
                      </div>
                    </div>
                  </div>
                  {!isLoading ? (
                    <div className="edit-sec">
                      <button
                        className="btn-common edit-btn"
                        onClick={() => {
                          setIsEdit(!isEdit);
                          reset(errors);
                        }}
                      >
                        <span className="icon">
                          <svg
                            id="edit"
                            xmlns="http://www.w3.org/2000/svg"
                            width="14.427"
                            height="14.427"
                            viewBox="0 0 14.427 14.427"
                          >
                            <path
                              id="Path_9768"
                              data-name="Path 9768"
                              d="M11.422,90.625a.6.6,0,0,0-.6.6v4.809a.6.6,0,0,1-.6.6H1.8a.6.6,0,0,1-.6-.6V87.62a.6.6,0,0,1,.6-.6H6.613a.6.6,0,0,0,0-1.2H1.8A1.806,1.806,0,0,0,0,87.62v8.416a1.806,1.806,0,0,0,1.8,1.8H10.22a1.806,1.806,0,0,0,1.8-1.8V91.226a.6.6,0,0,0-.6-.6Zm0,0"
                              transform="translate(0 -83.412)"
                              fill="currentcolor"
                            ></path>
                            <path
                              id="Path_9769"
                              data-name="Path 9769"
                              d="M182.322,73.018a.3.3,0,0,0-.082.153l-.425,2.126a.3.3,0,0,0,.3.359.287.287,0,0,0,.059-.006l2.125-.425a.3.3,0,0,0,.154-.082l4.756-4.756-2.125-2.125Zm0,0"
                              transform="translate(-176.685 -66.353)"
                              fill="currentcolor"
                            ></path>
                            <path
                              id="Path_9770"
                              data-name="Path 9770"
                              d="M394.4.941a1.5,1.5,0,0,0-2.125,0l-.832.832L393.571,3.9l.832-.832a1.5,1.5,0,0,0,0-2.125Zm0,0"
                              transform="translate(-380.415 -0.501)"
                              fill="currentcolor"
                            ></path>
                          </svg>
                        </span>
                        <span>Edit</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="profile-inner">
                <div className="profile-pic">
                  {isLoading ? (
                    <Skeleton circle={true} height={100} width={100} />
                  ) : (
                    <div className="profile-img edit">
                      <img
                        src={
                          formData?.preview
                            ? formData.preview
                            : 'img/user-pic.png'
                        }
                        alt="profile-pic"
                      />
                      <label htmlFor="file-input" className="camera-icon">
                        <img src="img/Camera.svg" alt="Camera Icon" />
                      </label>
                      <input
                        type="file"
                        id="file-input"
                        className="file-input"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </div>
                  )}
                </div>
                <div className="profile-details">
                  <form onSubmit={handleSubmit(handleSave)}>
                    <div className="permInputs row">
                      <div className="col-md-12 col-lg-4">
                        <div className="desig-inp form-group">
                          <label htmlFor="first_name" className="form-label">
                            First name
                          </label>
                          <Controller
                            name="first_name"
                            control={control}
                            render={({ field }) => (
                              <input
                                {...field}
                                type="text"
                                className="form-control"
                                defaultValue=""
                              />
                            )}
                          />
                          {errors.first_name && (
                            <p className="error-text">
                              {errors.first_name.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-4">
                        <div className="desig-inp form-group">
                          <label htmlFor="last_name" className="form-label">
                            Last name
                          </label>
                          {isLoading ? (
                            <Skeleton width="100%" height={50} />
                          ) : (
                            <>
                              <Controller
                                name="last_name"
                                control={control}
                                render={({ field }) => (
                                  <input
                                    {...field}
                                    type="text"
                                    className="form-control"
                                    defaultValue=""
                                  />
                                )}
                              />
                              {errors.last_name && (
                                <p className="error-text">
                                  {errors.last_name.message}
                                </p>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-4">
                        <div className="desig-inp form-group">
                          <label htmlFor="email" className="form-label">
                            Email ID
                          </label>
                          {isLoading ? (
                            <Skeleton width="100%" height={50} />
                          ) : (
                            <input
                              type="email"
                              className="form-control"
                              name="email"
                              value={userDetail?.email || ''}
                              readOnly
                            />
                          )}
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-4">
                        <div className="desig-inp form-group">
                          <label htmlFor="phone_number" className="form-label">
                            Phone number
                          </label>
                          <Controller
                            name="phone_number"
                            control={control}
                            render={({ field }) => (
                              <PhoneInput
                                {...field}
                                international
                                defaultCountry="IN"
                                countryCallingCodeEditable={false}
                                defaultValue=""
                                className={`form-control ${
                                  errors.phone_number ? 'error-border' : ''
                                }`}
                              />
                            )}
                          />
                          {errors.phone_number && (
                            <p className="error-text">
                              {errors.phone_number.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="two-btn edit-pro">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setIsEdit(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="save btn-common green-btn"
                        disabled={isLoading || patchUserLoading}
                      >
                        {patchUserLoading ? (
                          <span className="flex items-center gap-2">
                            <span className="loader border-white"></span>
                          </span>
                        ) : (
                          'Save'
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
