import { useState } from 'react';
import toastStore from '../../../store/toastReducer';
import userStore from '../../../store/userReducer';
import '../../../styles/admin-styles/scss/profile.scss';

const ChangePassword = () => {
    const { setError } = toastStore();

    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const { updatePassword } = userStore();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setError('New passwords do not match!');
            return;
        }

        updatePassword({ password: newPassword, old_password: oldPassword });
    };

    const handleCancel = (e) => {
        e.preventDefault();
        // Optionally clear fields or redirect
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="page-body">
            <div className="container custom-container">
                <div className="row ">
                    <div className="profile-sec">
                        <div className="top-head">Change Password</div>
                        <div className="profile-inner">
                            <div className="change-password-fields col-md-12">
                                <div className="lead-form">
                                    <form>
                                        <div className="mb ">
                                            <div className="permInputs row ">
                                                <div className="col">
                                                    <div className="desig-inp">
                                                    <label className='form-label' for="floatingInput">Old password</label>
                                                        <input
                                                            type="password"
                                                            className="form-control"
                                                            id="floatingName"
                                                            value={oldPassword}
                                                            onChange={(e) => setOldPassword(e.target.value)}
                                                        />                             
                                                    </div>
                                                </div>
                                                <div className="col">
                                                    <div className="desig-inp">
                                                    <label className='form-label' for="floatingPassword">New Password</label>
                                                        <input
                                                            type="password"
                                                            className="form-control"
                                                            id="floatingDesc"
                                                            value={newPassword}
                                                            onChange={(e) => setNewPassword(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col">
                                                    <div className="desig-inp">
                                                    <label className='form-label' for="floatingPassword">Re-enter the new password</label>
                                                        <input
                                                            type="password"
                                                            className="form-control"
                                                            id="floatingDesc"
                                                            value={confirmPassword}
                                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="two-btn chg-pwd">
                                            <button className="btn btn-outline" onClick={(e) => handleCancel(e)}>
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="save btn-common green-btn"
                                                onSubmit={handleSubmit}
                                            >
                                                Submit
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChangePassword;
