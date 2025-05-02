// import React, { useState, useMemo, useEffect } from 'react';
// import CustomModal from '../../../../Common/CustomModal';
// import businessStore from '../../../../store/businessReducer';
// import CommonStore from '../../../../store/commonReducer';
// import Select from 'react-select';
// import { v4 as uuidv4 } from 'uuid';
// import { getItem } from '../../../../helpers/localStorage';
// import CreateLogoModal from './CreateLogoModal';
// import uploadIcon from '../../../../../public/img/upload-icon.svg';
// import toastStore from '../../../../store/toastReducer';

// export default function AddEditModal({
//   closeModal,
//   showModal = false,
//   isEdit,
// }) {
//   const [formDataValue, setFormDataValue] = useState({
//     projectName: '',
//     url: '',
//     category: '',
//     subCategory: '',
//     description: '',
//     logo: '',
//     descType: '',
//     ai_uid: '',
//     otherSubcategory: '',
//     otherCategory: '',
//   });
//   const [fileData, setFileData] = useState({});
//   const [generate, setIsGenerate] = useState(false);
//   const authData = JSON.parse(getItem('authData'));
//   const {
//     postBusinessDescription,
//     postResponseData,
//     isBusinessDescriptionLoading,
//     postBusiness,
//     businessData,
//     patchBusiness,
//     isGetByIdLoading,
//     businessDetail,
//     existModal,
//     isBusinessLoading,
//     postBusinessData,
//   } = businessStore();
//   const {
//     getAllCategory,
//     categoryData,
//     subCategoryData,
//     isSubCategoryLoading,
//     getSubCategoryByCategory,
//     isLoading,
//   } = CommonStore();
//   const [errors, setErrors] = useState({});
//   const [id, setId] = useState('');
//   const [showAiModal, setShowAiModal] = useState(false);
//   const { setSuccess } = toastStore.getState();
//   const categoryOptions = (
//     categoryData?.data?.map((c) => ({
//       value: c.id,
//       label: c.name,
//     })) || []
//   ).concat({ value: 'other', label: 'Other' });

//   const subCategorySelectOptions = (
//     subCategoryData?.data?.map((sc) => ({
//       value: sc.id,
//       label: sc.name,
//     })) || []
//   ).concat({ value: 'other', label: 'Other' });
//   const categoryName =
//     formDataValue?.category === 'other'
//       ? formDataValue?.otherCategory || ''
//       : categoryData?.data?.find(
//           (category) => category.id === formDataValue.category
//         )?.name || '';

//   const subCategoryName =
//     formDataValue?.subCategory === 'other'
//       ? formDataValue?.otherSubcategory || ''
//       : subCategorySelectOptions?.find(
//           (subCategory) => subCategory.value === formDataValue.subCategory
//         )?.label || '';

//   useEffect(() => {
//     getAllCategory();
//   }, []);
//   useEffect(() => {
//     if (existModal) {
//       closeModal();
//     }
//   }, [existModal]);

//   useEffect(() => {
//     if (showModal?.id) {
//       setFormDataValue({
//         projectName: businessDetail?.name,
//         url: businessDetail?.domain,
//         category: businessDetail?.category_id,
//         subCategory: businessDetail?.sub_category_id,
//         description: businessDetail?.description,
//         logo: businessDetail?.logo,
//         descType: '',
//         // manual_desc: '',
//         ai_uid: businessDetail?.ai_uid,
//         otherSubcategory: '',
//         otherCategory: '',
//       });
//       setFileData({
//         fileName: businessDetail?.fileName,
//         fileSize: businessDetail?.logoSize,
//         uploadProgress: 100,
//         uploadPreview: businessDetail?.logo,
//       });
//       setId(businessDetail?.id);
//       if (businessDetail?.category_id)
//         getSubCategoryByCategory(businessDetail?.category_id);
//     }
//   }, [businessDetail]);

//   useEffect(() => {
//     if (formDataValue?.descType === 'auto' && generate) {
//       const commonData = {
//         project_name: formDataValue.projectName,
//         ai_uid: formDataValue?.ai_uid || uuidv4(),
//         user_id: authData?.id,
//         url: formDataValue.url,
//         category: categoryName,
//         subcategory: subCategoryName,
//       };
//       postBusinessDescription(commonData);
//     }
//   }, [postBusinessData, businessData]);

//   useEffect(() => {
//     setId(businessData?.business_id);
//   }, [businessData?.business_id]);

//   useEffect(() => {
//     if (formDataValue?.descType === 'ai') {
//       setFormDataValue({
//         ...formDataValue,
//         description: postResponseData?.data?.Buisness_Content,
//       });
//     }
//     if (postResponseData?.data && formDataValue?.descType === 'ai' && !id) {
//       const formData = new FormData();
//       formData.append('ai_uid', formDataValue?.ai_uid);
//       postBusiness(formData);
//     }
//   }, [postResponseData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (errors?.[name]) {
//       setErrors((prevErrors) => {
//         const updatedErrors = { ...prevErrors };
//         delete updatedErrors[name];
//         return updatedErrors;
//       });
//     }

//     if (name === 'descType' && value === 'auto') {
//       setFormDataValue((prev) => ({
//         ...prev,
//         description: '',
//         [name]: value,
//       }));
//       setErrors({});
//     } else {
//       setFormDataValue((prev) => ({
//         ...prev,
//         [name]: value,
//       }));
//     }
//   };

//   const validate = (type = '') => {
//     const _errors = {};

//     const trimVal = (val) => (typeof val === 'string' ? val.trim() : val);

//     const isRequired = (value, key, message = 'Required') => {
//       if (!trimVal(value)) {
//         _errors[key] = message;
//       }
//     };
//     const validateCategoryFields = () => {
//       isRequired(formDataValue.category, 'category', 'Category is required');
//       if (formDataValue.category === 'other') {
//         isRequired(
//           formDataValue.otherCategory,
//           'otherCategory',
//           'Category name is required'
//         );
//       }

//       isRequired(
//         formDataValue.subCategory,
//         'subCategory',
//         'Sub-category is required'
//       );
//       if (formDataValue.subCategory === 'other') {
//         isRequired(
//           formDataValue.otherSubcategory,
//           'otherSubcategory',
//           'Sub-category name is required'
//         );
//       }
//     };

//     const projectName = trimVal(formDataValue.projectName);
//     isRequired(projectName, 'projectName', 'Project Name is required');
//     if (projectName?.length > 25) {
//       _errors.projectName = 'Name should not exceed 25 characters';
//     }
//     if (type === 'logo') {
//       validateCategoryFields();
//     }

//     if (type === 'auto') {
//       const url = trimVal(formDataValue.url);
//       if (!url || !isValidUrl(url)) {
//         _errors.url = 'Valid URL is required';
//       }
//     }

//     if (type === 'ai') {
//       validateCategoryFields();
//       isRequired(
//         formDataValue.description,
//         'description',
//         'Description is required'
//       );
//     }

//     if (!type) {
//       validateCategoryFields();
//       const url = trimVal(formDataValue.url);
//       if (url && !isValidUrl(url)) {
//         _errors.url = 'Valid URL is required';
//       }

//       if (
//         !trimVal(formDataValue.description) &&
//         formDataValue.descType !== 'auto'
//       ) {
//         _errors.description = 'Description is required';
//       }
//     }

//     setErrors(_errors);
//     return Object.keys(_errors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     const isValid = validate();
//     if (!isValid) return;

//     const isEditing = Boolean(id);
//     const formData = new FormData();

//     formData.append('project_name', formDataValue?.projectName);
//     formData.append('website_url', formDataValue?.url || '');

//     if (formDataValue?.category !== 'other') {
//       formData.append('category_id', formDataValue?.category);
//     } else {
//       formData.append('other_category', formDataValue?.otherCategory);
//     }

//     if (formDataValue?.subCategory !== 'other') {
//       formData.append('subcategory_id', formDataValue?.subCategory);
//     } else {
//       formData.append('other_subcategory', formDataValue?.otherSubcategory);
//     }

//     const description = formDataValue?.description;
//     formData.append('description', description);
//     if (formDataValue?.logo !== businessDetail?.logo || !showModal?.id) {
//       formData.append('logo_url', formDataValue?.logo);
//     }

//     formData.append('ai_uid', formDataValue?.ai_uid || uuidv4());
//     const successMessage = 'Business Added Successfully';
//     if (isEditing || showModal?.id) {
//       patchBusiness(id || showModal?.id, formData, successMessage);
//     } else {
//       postBusiness(formData, successMessage);
//     }
//   };

//   const renderHeader = () => (
//     <h1 className="modal-title">{isEdit ? 'Edit Business' : 'Add Business'}</h1>
//   );
//   const handleGenerateDesc = (type) => {
//     if (type === 'ai') {
//       if (validate('ai')) {
//         const uniqueId = uuidv4();

//         const commonData = {
//           project_name: formDataValue.projectName,
//           ai_uid: formDataValue?.ai_uid || uniqueId,
//           user_id: authData?.id,
//         };

//         const updatedFormData = {
//           ...formDataValue,
//           descType: 'ai',
//           ai_uid: formDataValue?.ai_uid || uniqueId,
//         };
//         setFormDataValue(updatedFormData);

//         const postData = {
//           ...commonData,
//           category: categoryName,
//           subcategory: subCategoryName,
//           description: formDataValue.description,
//         };

//         postBusinessDescription(postData);
//       }
//     }
//     if (type === 'auto') {
//       if (validate('auto')) {
//         setIsGenerate(true);
//         setSuccess(
//           `Auto-fetching of the description will begin after the form is submitted. You'll receive an email notification once it's complete.`
//         );
//       }
//     }
//   };

//   const handleDeleteFile = () => {
//     setFileData({
//       uploadPreview: '',
//       fileName: '',
//       fileSize: '',
//       uploadProgress: 0,
//     });
//     setFormDataValue((prev) => ({
//       ...prev,
//       logo: '',
//     }));
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const maxSizeMB = 5;
//       const maxSizeBytes = maxSizeMB * 1024 * 1024;

//       if (file.size > maxSizeBytes) {
//         setErrors({
//           ...errors,
//           photo: `File size should not exceed ${maxSizeMB} MB`,
//         });
//         return;
//       }

//       const reader = new FileReader();

//       reader.onloadstart = () => {
//         setFileData((prev) => ({
//           ...prev,
//           uploadProgress: 0,
//         }));
//       };

//       reader.onprogress = (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100);
//           setFileData((prev) => ({
//             ...prev,
//             uploadProgress: progress,
//           }));
//         }
//       };
//       console.log('file', file);

//       reader.onload = () => {
//         setFileData((prev) => ({
//           ...prev,
//           logo: file,
//           fileName: file?.name,
//           fileSize: formatBytes(file?.size),
//           uploadProgress: 100,
//           uploadPreview: reader.result,
//         }));
//         setFormDataValue({ ...formDataValue, logo: file });
//       };

//       e.target.value = '';
//       reader.readAsDataURL(file);
//     }
//   };
//   const formatBytes = (bytes) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const isValidUrl = (url) => {
//     try {
//       new URL(url);
//       return true;
//     } catch (e) {
//       return false;
//     }
//   };
//   const renderBody = () => (
//     <div className="form-wrp">
//       <div className="row">
//         <div className="col">
//           <div className="form-group">
//             <label htmlFor="projectName" className="form-label req">
//               Project name
//             </label>
//             <input
//               type="text"
//               id="projectName"
//               name="projectName"
//               className={`form-control ${
//                 errors?.projectName ? 'error-border' : ''
//               }`}
//               value={formDataValue.projectName || ''}
//               onChange={handleChange}
//             />
//             {errors?.projectName && (
//               <div className="error">{errors.projectName}</div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col">
//           <div className="form-group">
//             <label htmlFor="url" className="form-label">
//               URL
//             </label>
//             <input
//               type="text"
//               id="url"
//               name="url"
//               className={`form-control ${errors?.url ? 'error-border' : ''}`}
//               value={formDataValue.url || ''}
//               onChange={handleChange}
//             />
//             {errors?.url && <div className="error">{errors.url}</div>}
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-6">
//           <div className="form-group">
//             <label htmlFor="category" className="form-label req">
//               Category
//             </label>
//             <Select
//               id="category"
//               name="category"
//               classNamePrefix="react-select"
//               className={errors?.category ? 'error-border-select' : ''}
//               options={categoryOptions}
//               value={
//                 categoryOptions.find(
//                   (opt) => opt.value === formDataValue.category
//                 ) || null
//               }
//               onChange={(selected) => {
//                 setFormDataValue((prev) => ({
//                   ...prev,
//                   category: selected?.value || '',
//                   subCategory: '',
//                 }));
//                 if (errors?.['category']) {
//                   setErrors((prevErrors) => {
//                     const updatedErrors = { ...prevErrors };
//                     delete updatedErrors['category'];
//                     return updatedErrors;
//                   });
//                 }
//                 if (selected?.value !== 'other' && selected?.value)
//                   getSubCategoryByCategory(selected?.value);
//               }}
//               isLoading={isLoading}
//               isClearable
//               placeholder="Select…"
//             />
//             {errors?.category && <div className="error">{errors.category}</div>}

//             {formDataValue.category === 'other' && (
//               <>
//                 <input
//                   type="text"
//                   className={`form-control mt-2 ${
//                     errors?.otherCategory ? 'error-border' : ''
//                   }`}
//                   placeholder="Enter custom category"
//                   value={formDataValue.otherCategory || ''}
//                   name="otherCategory"
//                   onChange={handleChange}
//                 />
//                 {errors?.otherCategory && (
//                   <div className="error">{errors.otherCategory}</div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>

//         <div className="col-md-6">
//           <div className="form-group">
//             <label htmlFor="subCategory" className="form-label req">
//               Sub category
//             </label>
//             <Select
//               id="subCategory"
//               name="subCategory"
//               classNamePrefix="react-select"
//               className={errors?.subCategory ? 'error-border-select' : ''}
//               options={subCategorySelectOptions}
//               value={
//                 subCategorySelectOptions.find(
//                   (opt) => opt.value === formDataValue.subCategory
//                 ) || null
//               }
//               onChange={(selected) => {
//                 setFormDataValue((prev) => ({
//                   ...prev,
//                   subCategory: selected?.value || '',
//                 }));
//                 if (errors?.['subCategory']) {
//                   setErrors((prevErrors) => {
//                     const updatedErrors = { ...prevErrors };
//                     delete updatedErrors['subCategory'];
//                     return updatedErrors;
//                   });
//                 }
//               }}
//               placeholder="Select"
//               isLoading={isSubCategoryLoading}
//               isDisabled={formDataValue?.category === 'Other'}
//               isClearable
//             />
//             {errors?.subCategory && (
//               <div className="error">{errors.subCategory}</div>
//             )}

//             {(formDataValue.subCategory === 'other' ||
//               formDataValue.category === 'Other') && (
//               <>
//                 <input
//                   type="text"
//                   className={`form-control mt-2 ${
//                     errors?.otherSubcategory ? 'error-border' : ''
//                   }`}
//                   placeholder="Enter custom sub-category"
//                   name="otherSubcategory"
//                   onChange={handleChange}
//                 />
//                 {errors?.otherSubcategory && (
//                   <div className="error">{errors.otherSubcategory}</div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//       <div className="row">
//         <div className="col">
//           <div className="form-group">
//             <label htmlFor="description" className="form-label req">
//               Description
//             </label>
//             <textarea
//               id="description"
//               name="description"
//               className={`form-control txt-desc ${
//                 errors?.description ? 'error-border' : ''
//               }`}
//               value={formDataValue?.description || ''}
//               onChange={handleChange}
//               rows="4"
//               disabled={formDataValue?.descType === 'auto'}
//             />
//             {errors?.description && (
//               <div className="error">{errors.description}</div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col fetch-data-wrp">
//           <div className="form-group">
//             {/* <label className="form-label req">Description</label> */}
//             <div className="inner-radio-wrp">
//               <div className="form-check form-check-inline">
//                 <input
//                   className="form-check-input"
//                   type="radio"
//                   name="descType"
//                   id="descAuto"
//                   value="auto"
//                   checked={formDataValue.descType === 'auto'}
//                   onChange={handleChange}
//                 />
//                 <label className="form-check-label" htmlFor="descAuto">
//                   Auto-fetch from URL
//                 </label>
//               </div>
//               <div className="form-check form-check-inline">
//                 <input
//                   className="form-check-input"
//                   type="radio"
//                   name="descType"
//                   id="descAI"
//                   value="ai"
//                   checked={formDataValue.descType === 'ai'}
//                   onChange={() => {
//                     setFormDataValue({
//                       ...formDataValue,
//                       descType: 'ai',
//                     });
//                     setErrors({});
//                   }}
//                 />
//                 <label className="form-check-label" htmlFor="descAI">
//                   Generate With AI
//                 </label>
//               </div>
//               <div className="generate-data-blk" style={{ border: 'none' }}>
//                 <div className="btn-blk">
//                   <button
//                     className="btn btn-secondary"
//                     onClick={() => handleGenerateDesc(formDataValue?.descType)}
//                     disabled={isBusinessDescriptionLoading}
//                   >
//                     {isBusinessDescriptionLoading ? (
//                       <span
//                         className="spinner-border spinner-border-sm me-2"
//                         role="status"
//                         aria-hidden="true"
//                         style={{ width: '14px', height: '14px' }}
//                       ></span>
//                     ) : null}
//                     Generate
//                   </button>
//                 </div>
//               </div>
//             </div>
//             {errors?.descType && <div className="error">{errors.descType}</div>}
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col form-group">
//           <input
//             type="file"
//             id="logoUpload"
//             accept="image/*"
//             style={{ display: 'none' }}
//             onChange={handleFileChange}
//           />
//           <div
//             className={`uploader ${errors?.photo ? 'error-border' : ''}`}
//             onClick={(e) => {
//               e.preventDefault();
//               document.getElementById('logoUpload').click();
//             }}
//           >
//             <label htmlFor="logoUpload" className="uploader-content">
//               <div className="upload-icon">
//                 <img src={uploadIcon} alt="upload icon" />
//               </div>
//               <p className="title-txt">Click here to upload your logo</p>
//               {/* <p className="subtext">
//                 Supported Format: SVG, JPG, PNG (10mb each)
//               </p> */}
//             </label>
//           </div>
//           {errors.photo && <div className="error">{errors.photo}</div>}
//         </div>
//       </div>

//       {fileData.uploadPreview ? (
//         <div className="upload-wrp">
//           <div className="delete-blk">
//             {fileData.uploadPreview && (
//               <button className="btn btn-delete" onClick={handleDeleteFile}>
//                 <img src="./img/delete-icon-upload.svg" alt="Delete" />
//               </button>
//             )}
//           </div>
//           <div className="inner-blk">
//             {fileData.uploadPreview ? (
//               <div className="logo-view">
//                 <img src={fileData.uploadPreview} alt="Logo" />
//               </div>
//             ) : null}
//             <div className="info-box">
//               <span className="file-name">{fileData.fileName}</span>
//               <span className="file-size">{fileData?.fileSize}</span>
//             </div>
//             <div className="progress-box">
//               <div
//                 className="progress"
//                 role="progressbar"
//                 aria-label="Upload progress"
//                 aria-valuenow={fileData.uploadProgress}
//                 aria-valuemin="0"
//                 aria-valuemax="100"
//               >
//                 <div
//                   className="progress-bar"
//                   style={{ width: `${fileData.uploadProgress}%` }}
//                 ></div>
//               </div>
//               <span className="progress-perc">{fileData.uploadProgress}%</span>
//             </div>
//           </div>
//         </div>
//       ) : null}
//       <div className="row">
//         <div className="col generate-ai-wrp">
//           <button
//             type="button"
//             className="btn btn-primary generate"
//             onClick={() => {
//               if (validate('logo')) setShowAiModal(true);
//             }}
//           >
//             Create Logo
//             <span className="icon">
//               <img alt="" src="/img/build-ai-icon-small.svg" />
//             </span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const renderFooter = () => (
//     <>
//       <button type="button" className="btn btn-secondary" onClick={closeModal}>
//         Cancel
//       </button>
//       <button
//         type="submit"
//         className="btn btn-primary"
//         form="modalForm"
//         onClick={handleSubmit}
//         disabled={isGetByIdLoading}
//       >
//         {isBusinessLoading ? (
//           <span
//             className="spinner-border spinner-border-sm me-2"
//             role="status"
//             aria-hidden="true"
//           ></span>
//         ) : null}
//         Submit
//       </button>
//     </>
//   );

//   return (
//     <>
//       <CustomModal
//         className="modal fade bussiness-modal"
//         dialgName="modal-dialog-scrollable"
//         contentClassName="modal-content"
//         show={showModal}
//         closeModal={closeModal}
//         body={renderBody()}
//         header={renderHeader()}
//         defaultHeader={isEdit ? 'Edit Category' : 'Add Category'}
//         headerClass="modal-hdr"
//         createModal
//         footer={renderFooter()}
//       />
//       {showAiModal ? (
//         <CreateLogoModal
//           showModal={showAiModal}
//           close={() => setShowAiModal()}
//           data={{
//             projectName: formDataValue?.projectName,
//             business_category: categoryName,
//             business_subcategory: subCategoryName,
//             ...(formDataValue?.description
//               ? { business_description: formDataValue?.description }
//               : {}),
//           }}
//           handleCreateLogoSubmit={(imgPath) => {
//             if (imgPath) {
//               setFormDataValue({
//                 ...formDataValue,
//                 logo: imgPath?.uploadPreview,
//               });
//               setFileData({
//                 uploadProgress: 100,
//                 uploadPreview: imgPath?.uploadPreview,
//                 fileName: imgPath?.fileName,
//                 fileSize: imgPath?.fileSize,
//               });
//               setShowAiModal(false);
//               businessStore.setState({
//                 logoResponse: {},
//               });
//             }
//           }}
//         />
//       ) : null}
//     </>
//   );
// }
