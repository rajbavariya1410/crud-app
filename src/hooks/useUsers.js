import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/api';

/**
 * Custom hook for managing users data
 * Handles all CRUD operations with loading and error states
 */
export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all users
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await userService.getAll();
      setUsers(response.data);
      return response.data;
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create user
  const createUser = useCallback(async (userData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await userService.create(userData);
      setUsers((prev) => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      setError(err.message || 'Failed to create user');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update user
  const updateUser = useCallback(async (id, userData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await userService.update(id, userData);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? response.data : user))
      );
      return response.data;
    } catch (err) {
      setError(err.message || 'Failed to update user');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Delete user
  const deleteUser = useCallback(async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      await userService.delete(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      return true;
    } catch (err) {
      setError(err.message || 'Failed to delete user');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    isLoading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    setUsers,
  };
};
