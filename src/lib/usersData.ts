export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
  joinDate: string;
  lastLogin: string;
  bio?: string;
}

export interface UsersData {
  users: User[];
  roles: string[];
  departments: string[];
  statuses: string[];
}

export const fetchUsersData = async (): Promise<UsersData> => {
  try {
    const response = await fetch('/data/users-data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch users data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching users data:', error);
    throw error;
  }
};