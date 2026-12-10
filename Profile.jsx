
import './Profile.css';

function Profile() {
    return (
        <div className="profile-section">

            <h2>My Profile</h2>
            <p className="profile-subtitle">
                Manage your personal information.
            </p>

            <div className="profile-card">

                <div className="profile-picture">
                    U
                </div>

                <h3>User Name</h3>
                <p className="profile-role">Student</p>

                <div className="profile-details">

                    <div className="profile-detail">
                        <p>Email</p>
                        <h4>user@email.com</h4>
                    </div>

                    <div className="profile-detail">
                        <p>Role</p>
                        <h4>Student</h4>
                    </div>

                </div>

                <button className="edit-profile-button">
                    Edit Profile
                </button>

            </div>

        </div>
    );
}

export default Profile;
