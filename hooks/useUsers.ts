'use client';

import { useState, useCallback } from 'react';
import { getUsers, createUser, updateUser, deleteUser, activateUser, deactivateUser, resetPassword, revokeTokens } from '@/services/users.service';
import type { UserData, CreateUserRequest, UpdateUserRequest } from '@/src/types/user';

export const useUsers = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

  // Récupérer la liste des utilisateurs
  const fetchUsers = useCallback(async (page = 1, limit = 10, search = '', isActive: boolean | undefined = undefined) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getUsers(page, limit, search, isActive);
      setUsers(response.data.items);
      setPagination({ page: response.data.pagination.page, limit: response.data.pagination.limit, total: response.data.pagination.total, pages: response.data.pagination.totalPages });
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la récupération des utilisateurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Créer un utilisateur
  const handleCreateUser = useCallback(async (userData: CreateUserRequest) => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la création de l\'utilisateur');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Modifier un utilisateur
  const handleUpdateUser = useCallback(async (id: string, userData: UpdateUserRequest) => {
    setLoading(true);
    setError(null);
    try {
      const updatedUser = await updateUser(id, userData);
      setUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
      return updatedUser;
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la modification de l\'utilisateur');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Activer/Désactiver un utilisateur
  const handleToggleStatus = useCallback(async (id: string, isActive: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const updatedUser = isActive ? await activateUser(id) : await deactivateUser(id);
      setUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
      return updatedUser;
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors du changement de statut');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Réinitialiser le mot de passe
  const handleResetPassword = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await resetPassword(id);
      return response;
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la réinitialisation du mot de passe');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Supprimer un utilisateur
  const handleDeleteUser = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la suppression de l\'utilisateur');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Révoquer manuellement un token
  const handleRevokeToken = useCallback(async (userId: string) => {
    setError(null);
    try {
      return await revokeTokens(userId);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la révocation du token');
      throw err;
    }
  }, []);

  return {
    users,
    loading,
    error,
    pagination,
    fetchUsers,
    createUser: handleCreateUser,
    updateUser: handleUpdateUser,
    toggleStatus: handleToggleStatus,
    resetPassword: handleResetPassword,
    deleteUser: handleDeleteUser,
    revokeToken: handleRevokeToken,
  };
};
