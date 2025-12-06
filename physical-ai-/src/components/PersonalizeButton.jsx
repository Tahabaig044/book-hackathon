import React, { useState, useEffect } from 'react';
import './PersonalizeButton.css';

const PersonalizeButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [preferences, setPreferences] = useState({
    experienceLevel: 'intermediate',
    focusArea: 'all',
    notificationEnabled: true
  });

  // Load preferences from localStorage on component mount
  useEffect(() => {
    const savedPreferences = localStorage.getItem('textbookPreferences');
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences));
    }
  }, []);

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('textbookPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetPreferences = () => {
    const defaultPrefs = {
      experienceLevel: 'intermediate',
      focusArea: 'all',
      notificationEnabled: true
    };
    setPreferences(defaultPrefs);
    localStorage.setItem('textbookPreferences', JSON.stringify(defaultPrefs));
  };

  return (
    <div className="personalize-container">
      <button className="personalize-toggle" onClick={toggleMenu}>
        {isOpen ? '▼ Personalize' : '▶ Personalize'}
      </button>

      {isOpen && (
        <div className="personalize-menu">
          <h3>Personalization Settings</h3>

          <div className="preference-group">
            <label>Experience Level:</label>
            <select
              value={preferences.experienceLevel}
              onChange={(e) => handlePreferenceChange('experienceLevel', e.target.value)}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="preference-group">
            <label>Focus Area:</label>
            <select
              value={preferences.focusArea}
              onChange={(e) => handlePreferenceChange('focusArea', e.target.value)}
            >
              <option value="all">All Topics</option>
              <option value="ros2">ROS 2</option>
              <option value="simulation">Simulation</option>
              <option value="nvidia">NVIDIA Isaac</option>
              <option value="vla">Vision-Language-Action</option>
              <option value="humanoid">Humanoid Robotics</option>
            </select>
          </div>

          <div className="preference-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={preferences.notificationEnabled}
                onChange={(e) => handlePreferenceChange('notificationEnabled', e.target.checked)}
              />
              Enable content recommendations
            </label>
          </div>

          <div className="preference-actions">
            <button className="reset-btn" onClick={resetPreferences}>
              Reset to Default
            </button>
          </div>

          <p className="preference-info">
            Your preferences help us recommend relevant content and adjust the difficulty level.
          </p>
        </div>
      )}
    </div>
  );
};

export default PersonalizeButton;