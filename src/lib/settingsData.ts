interface ProfileData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  position: string;
  department: string;
  avatar: string;
  joinDate: string;
  lastLogin: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  taskReminders: boolean;
  weeklyReports: boolean;
  assignmentUpdates: boolean;
  gradePublished: boolean;
  meetingReminders: boolean;
  systemMaintenance: boolean;
}

interface SystemPreferences {
  language: string;
  timezone: string;
  theme: string;
  dateFormat: string;
  timeFormat: string;
  startPage: string;
  itemsPerPage: number;
  autoSave: boolean;
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
  lastPasswordChange: string;
  activeSessions: number;
  loginHistory: Array<{
    timestamp: string;
    device: string;
    location: string;
    ip: string;
  }>;
}

interface SettingsOption {
  value: string;
  label: string;
}

interface PreferencesData {
  roles: SettingsOption[];
  departments: SettingsOption[];
  languages: SettingsOption[];
  timezones: SettingsOption[];
  themes: SettingsOption[];
  dateFormats: SettingsOption[];
}

export interface SettingsData {
  profile: ProfileData;
  notifications: NotificationSettings;
  systemPreferences: SystemPreferences;
  security: SecuritySettings;
  preferences: PreferencesData;
}

export const fetchSettingsData = async (): Promise<SettingsData> => {
  try {
    const response = await fetch('/data/settings-data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch settings data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching settings data:', error);
    throw error;
  }
};

export type {
  ProfileData,
  NotificationSettings,
  SystemPreferences,
  SecuritySettings,
  PreferencesData,
  SettingsOption
};