export interface User {
  id?: number;
  email: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  token?: string;
  createdById?: number;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  password?: string;
}

export interface UserListItem {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdById?: number;
}

