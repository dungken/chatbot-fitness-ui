// Mock authentication data and functions for development

export interface MockUser {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role: 'patient' | 'doctor' | 'dentist';
}

// Mock users database
export const mockUsers: MockUser[] = [
  {
    id: 1,
    name: "Tôn Thất Tùng",
    email: "user1@example.com",
    avatar: "https://github.com/shadcn.png",
    role: "doctor"
  },
  {
    id: 2,
    name: "Nguyễn Văn An",
    email: "doctor@example.com",
    avatar: "https://github.com/shadcn.png",
    role: "doctor"
  },
  {
    id: 3,
    name: "Trần Thị Bình",
    email: "dentist@example.com",
    avatar: "https://github.com/shadcn.png",
    role: "dentist"
  },
  {
    id: 4,
    name: "Lê Minh Hạnh",
    email: "patient@example.com",
    avatar: "https://github.com/shadcn.png",
    role: "patient"
  }
];

// Mock login credentials (email/password pairs)
export const mockCredentials = {
  "user1@example.com": "password",
  "doctor@example.com": "password",
  "dentist@example.com": "password",
  "patient@example.com": "password",
  "admin@example.com": "admin123"
};

// Mock login function
export const mockLogin = async (email: string, password: string): Promise<{
  success: boolean;
  user?: MockUser;
  token?: string;
  error?: string;
}> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Check credentials
  if (mockCredentials[email as keyof typeof mockCredentials] === password) {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      return {
        success: true,
        user,
        token: `mock-token-${user.id}-${Date.now()}`
      };
    }
  }

  return {
    success: false,
    error: "Invalid email or password"
  };
};

// Check if we should use mock authentication (for development)
export const shouldUseMockAuth = (): boolean => {
  return process.env.NODE_ENV === 'development' ||
         process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true';
};