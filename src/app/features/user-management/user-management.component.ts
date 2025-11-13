import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { UserListItem, CreateUserDto, UpdateUserDto } from '../../models/user.model';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  users: UserListItem[] = [];
  myUsers: UserListItem[] = [];
  selectedUser: UserListItem | null = null;
  showCreateForm = false;
  showEditForm = false;
  showAllUsers = true;
  loading = false;
  errorMessage = '';
  successMessage = '';

  // Form models
  createUserDto: CreateUserDto = {
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  };

  updateUserDto: UpdateUserDto = {
    firstName: '',
    lastName: '',
    password: ''
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';
    
    if (this.showAllUsers) {
      this.userService.getAllUsers().subscribe({
        next: (users) => {
          this.users = users;
          this.loading = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to load users. Please try again.';
          this.loading = false;
          console.error('Error loading users:', error);
        }
      });
    } else {
      this.userService.getMyUsers().subscribe({
        next: (users) => {
          this.myUsers = users;
          this.loading = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to load your users. Please try again.';
          this.loading = false;
          console.error('Error loading my users:', error);
        }
      });
    }
  }

  toggleView(): void {
    this.showAllUsers = !this.showAllUsers;
    this.loadUsers();
  }

  showCreateUserForm(): void {
    this.showCreateForm = true;
    this.showEditForm = false;
    this.createUserDto = {
      firstName: '',
      lastName: '',
      email: '',
      password: ''
    };
    this.clearMessages();
  }

  showEditUserForm(user: UserListItem): void {
    this.selectedUser = user;
    this.showEditForm = true;
    this.showCreateForm = false;
    this.updateUserDto = {
      firstName: user.firstName,
      lastName: user.lastName,
      password: ''
    };
    this.clearMessages();
  }

  cancelForm(): void {
    this.showCreateForm = false;
    this.showEditForm = false;
    this.selectedUser = null;
    this.clearMessages();
  }

  createUser(): void {
    if (!this.createUserDto.firstName || !this.createUserDto.lastName || 
        !this.createUserDto.email || !this.createUserDto.password) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    this.loading = true;
    this.clearMessages();

    this.userService.createUser(this.createUserDto).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'User created successfully!';
        this.loading = false;
        this.showCreateForm = false;
        this.loadUsers();
        this.createUserDto = {
          firstName: '',
          lastName: '',
          email: '',
          password: ''
        };
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to create user. Please try again.';
        this.loading = false;
        console.error('Error creating user:', error);
      }
    });
  }

  updateUser(): void {
    if (!this.selectedUser) return;

    this.loading = true;
    this.clearMessages();

    this.userService.updateUser(this.selectedUser.id, this.updateUserDto).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'User updated successfully!';
        this.loading = false;
        this.showEditForm = false;
        this.selectedUser = null;
        this.loadUsers();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to update user. Please try again.';
        this.loading = false;
        console.error('Error updating user:', error);
      }
    });
  }

  deleteUser(user: UserListItem): void {
    if (!confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
      return;
    }

    this.loading = true;
    this.clearMessages();

    this.userService.deleteUser(user.id).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'User deleted successfully!';
        this.loading = false;
        this.loadUsers();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to delete user. Please try again.';
        this.loading = false;
        console.error('Error deleting user:', error);
      }
    });
  }

  viewUserDetails(user: UserListItem): void {
    this.loading = true;
    this.clearMessages();

    this.userService.getUser(user.id).subscribe({
      next: (userDetails) => {
        this.selectedUser = userDetails;
        this.loading = false;
        alert(`User Details:\nID: ${userDetails.id}\nName: ${userDetails.firstName} ${userDetails.lastName}\nEmail: ${userDetails.email}\nCreated By ID: ${userDetails.createdById || 'N/A'}`);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to load user details.';
        this.loading = false;
        console.error('Error loading user details:', error);
      }
    });
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }
}

