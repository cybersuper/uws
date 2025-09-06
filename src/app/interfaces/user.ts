// src/app/interfaces/user.ts

export interface UserDTO {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
    role: string;
    address?: string | null;
    phoneNumber?: string | null;
  }