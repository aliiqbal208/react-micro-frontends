import React, { useState, useEffect } from 'react';
import './styles.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: false,
      sms: false
    },
    privacy: {
      profileVisible: true,
      showEmail: false,
      showActivity: true
    },
    preferences: {
      language: 'English',
      timezone: 'UTC-5 (EST)',
      dateFormat: 'MM/DD/YYYY'
    }
  });
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    // Get current user from auth service
    if (window.authService) {
      setUser(window.authService.getCurrentUser());
      
      // Listen for auth changes
      const unsubscribe = window.authService.onAuthChange((newUser) => {
        setUser(newUser);
      });

      return unsubscribe;
    }
  }, []);

  useEffect(() => {
    // Get current theme
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    setTheme(currentTheme);

    // Listen for theme changes
    const handleThemeChange = (event) => {
      setTheme(event.detail.theme);
    };

    window.addEventListener('theme-changed', handleThemeChange);
    return () => window.removeEventListener('theme-changed', handleThemeChange);
  }, []);

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleToggle = (section, key) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: !prev[section][key]
      }
    }));
  };

  const handleSelectChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setSaveMessage('Settings saved successfully! ✓');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleReset = () => {
    const defaultSettings = {
      notifications: {
        email: true,
        push: false,
        sms: false
      },
      privacy: {
        profileVisible: true,
        showEmail: false,
        showActivity: true
      },
      preferences: {
        language: 'English',
        timezone: 'UTC-5 (EST)',
        dateFormat: 'MM/DD/YYYY'
      }
    };
    setSettings(defaultSettings);
    localStorage.removeItem('userSettings');
    setSaveMessage('Settings reset to defaults');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  if (!user) {
    return (
      <div className={`settings-container ${theme}`}>
        <div className="welcome-message">
          <h1>Settings</h1>
          <p>Please login to access settings</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`settings-container ${theme}`}>
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account preferences</p>
      </div>

      {saveMessage && (
        <div className="save-message">
          {saveMessage}
        </div>
      )}

      <div className="settings-sections">
        {/* Account Section */}
        <div className="settings-section">
          <h2>👤 Account Information</h2>
          <div className="setting-item">
            <div className="setting-info">
              <label>Username</label>
              <p className="setting-description">Your unique identifier</p>
            </div>
            <div className="setting-value">
              {user.username}
            </div>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Email</label>
              <p className="setting-description">Your email address</p>
            </div>
            <div className="setting-value">
              {user.email}
            </div>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>User ID</label>
              <p className="setting-description">Your account ID</p>
            </div>
            <div className="setting-value setting-id">
              {user.id}
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="settings-section">
          <h2>🔔 Notifications</h2>
          <div className="setting-item">
            <div className="setting-info">
              <label>Email Notifications</label>
              <p className="setting-description">Receive updates via email</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={() => handleToggle('notifications', 'email')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Push Notifications</label>
              <p className="setting-description">Receive browser notifications</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={() => handleToggle('notifications', 'push')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>SMS Notifications</label>
              <p className="setting-description">Receive text messages</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.notifications.sms}
                onChange={() => handleToggle('notifications', 'sms')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="settings-section">
          <h2>🔒 Privacy</h2>
          <div className="setting-item">
            <div className="setting-info">
              <label>Public Profile</label>
              <p className="setting-description">Make your profile visible to others</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.privacy.profileVisible}
                onChange={() => handleToggle('privacy', 'profileVisible')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Show Email Address</label>
              <p className="setting-description">Display email on your profile</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.privacy.showEmail}
                onChange={() => handleToggle('privacy', 'showEmail')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Show Activity</label>
              <p className="setting-description">Let others see your recent activity</p>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.privacy.showActivity}
                onChange={() => handleToggle('privacy', 'showActivity')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="settings-section">
          <h2>⚙️ Preferences</h2>
          <div className="setting-item">
            <div className="setting-info">
              <label>Language</label>
              <p className="setting-description">Select your preferred language</p>
            </div>
            <select
              className="setting-select"
              value={settings.preferences.language}
              onChange={(e) => handleSelectChange('preferences', 'language', e.target.value)}
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Japanese</option>
            </select>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Timezone</label>
              <p className="setting-description">Your local timezone</p>
            </div>
            <select
              className="setting-select"
              value={settings.preferences.timezone}
              onChange={(e) => handleSelectChange('preferences', 'timezone', e.target.value)}
            >
              <option>UTC-8 (PST)</option>
              <option>UTC-5 (EST)</option>
              <option>UTC+0 (GMT)</option>
              <option>UTC+1 (CET)</option>
              <option>UTC+9 (JST)</option>
            </select>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <label>Date Format</label>
              <p className="setting-description">How dates should be displayed</p>
            </div>
            <select
              className="setting-select"
              value={settings.preferences.dateFormat}
              onChange={(e) => handleSelectChange('preferences', 'dateFormat', e.target.value)}
            >
              <option>MM/DD/YYYY</option>
              <option>DD/MM/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="settings-section">
          <h2>🎨 Appearance</h2>
          <div className="setting-item">
            <div className="setting-info">
              <label>Theme</label>
              <p className="setting-description">Current theme: {theme === 'dark' ? 'Dark' : 'Light'}</p>
            </div>
            <button 
              className="theme-btn"
              onClick={() => {
                const newTheme = theme === 'dark' ? 'light' : 'dark';
                document.body.classList.remove('light-theme', 'dark-theme');
                document.body.classList.add(`${newTheme}-theme`);
                localStorage.setItem('theme', newTheme);
                window.dispatchEvent(new CustomEvent('theme-changed', { 
                  detail: { theme: newTheme } 
                }));
              }}
            >
              {theme === 'dark' ? '☀️ Switch to Light' : '🌙 Switch to Dark'}
            </button>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="save-btn" onClick={handleSave}>
          💾 Save Changes
        </button>
        <button className="reset-btn" onClick={handleReset}>
          🔄 Reset to Defaults
        </button>
      </div>
    </div>
  );
}

export default App;
