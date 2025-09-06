// src/app/interfaces/user.ts
export interface UserDTO {
  id?: number;
  email: string;
  password?: string; // Add this field to match your backend UserDTO.java
  firstName: string;
  lastName: string;
  address?: string;
  phoneNumber?: string;
  role: string;
  cart?: number;
}