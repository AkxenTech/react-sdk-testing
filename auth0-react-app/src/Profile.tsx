import { useAuth0 } from "@auth0/auth0-react";

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <div className="profile-not-authenticated">Please log in to view your profile.</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img 
          src={user?.picture} 
          alt={user?.name} 
          className="profile-avatar"
        />
        <h2 className="profile-name">{user?.name}</h2>
        <p className="profile-email">{user?.email}</p>
      </div>
      
      <div className="profile-details">
        <h3>Profile Information</h3>
        <div className="profile-info">
          <div className="info-item">
            <strong>Name:</strong> {user?.name}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-item">
            <strong>Email Verified:</strong> {user?.email_verified ? "Yes" : "No"}
          </div>
          <div className="info-item">
            <strong>User ID:</strong> {user?.sub}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
