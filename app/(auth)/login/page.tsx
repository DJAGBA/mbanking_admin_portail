'use client';

import { useState } from 'react';
import Image from 'next/image';
import { login } from '@/services/auth.service';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import type { AxiosError } from 'axios';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  // Handle form submission
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      // Redirect after successful login
      router.push('/dashboard');
    } catch (err) {
      const axiosError = err as AxiosError<{ message: string }>;
      setError(axiosError.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Left side - Login form */}
      <div className="w-1/2 flex flex-col justify-center items-center px-12">
        {/* Logo */}
        <Image
          src="/YAS3.png"
          alt="Logo"
          width={60}
          height={60}
          className="mb-8"
        />

        {/* Welcome text */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenue !</h1>
        <p className="text-gray-600 text-sm mb-8">
          Connectez-vous pour accéder à votre espace
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          {/* Username/Email field */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
              Nom d&apos;utilisateur
            </label>
            <input
              id="email"
              type="email"
              placeholder="Nom d'utilisateur "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          {/* Password field */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          {/* Error message */}
          {error && (
            <p className="text-red-600 text-sm mb-4">{error}</p>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            disabled={loading}
            variant="default"
            className="w-full"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </form>
      </div>

      {/* Right side - Illustration */}
      <div className="w-1/2 bg-white flex flex-col justify-center items-center px-12">
        {/* Illustration image */}
        <Image
          src="/sss.png"
          alt="Security illustration"
          width={400}
          height={400}
          className="mb-8"
        />

        {/* Right side text */}
        <h2 className="text-2xl font-bold text-black mb-2 text-center">
          Gérez votre entreprise efficacement
        </h2>
        <p className="text-gray-500 text-sm text-center">
          Accédez à tous vos outils en un seul endroit
        </p>
      </div>
    </div>
  );
}