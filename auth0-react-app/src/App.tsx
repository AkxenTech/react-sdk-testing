import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";
import Profile from "./Profile";
import "./App.css";

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  // Debug logging
  console.log("Auth0 Debug Info:", {
    isLoading,
    isAuthenticated,
    error: error?.message,
    domain: import.meta.env.VITE_AUTH0_DOMAIN,
    clientId: import.meta.env.VITE_AUTH0_CLIENT_ID
  });

  if (isLoading) {
    console.log("App is in loading state...");
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    console.error("Auth0 Error:", error);
    return (
      <div className="app-error">
        <h2>Authentication Error</h2>
        <p>{error.message}</p>
        <button onClick={() => window.location.reload()}>Reload Page</button>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="main-card-wrapper">
        <div className="main-card">
          <div className="header">
            <img 
              src="https://cdn.auth0.com/styleguide/components/1.0.8/media/logos/img/badge.png" 
              alt="Auth0" 
              className="auth0-logo"
            />
            <h1 className="main-title">Welcome to Auth0 React SDK Testing</h1>
            <p className="subtitle">
              This is a test application for exploring Auth0 React SDK features
            </p>
          </div>

          <div className="content">
            {!isAuthenticated ? (
              <div className="login-section">
                <h2>Get Started</h2>
                <p>Click the button below to log in with Auth0</p>
                <LoginButton />
              </div>
            ) : (
              <div className="authenticated-section">
                <div className="welcome-message">
                  <h2>🎉 Welcome! You're logged in!</h2>
                  <p>You can now explore your profile and test Auth0 features.</p>
                </div>
                
                <div className="action-buttons">
                  <LogoutButton />
                </div>
                
                <div className="profile-section">
                  <Profile />
                </div>
              </div>
            )}
          </div>

          <div className="footer">
            <p>
              Built with ❤️ using{" "}
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                React
              </a>{" "}
              and{" "}
              <a href="https://auth0.com" target="_blank" rel="noopener noreferrer">
                Auth0
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
