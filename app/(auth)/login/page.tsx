/**
 * Login Page
 */

'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { login, storeAuthData } from '@/lib/auth';
import { LoginCredentials } from '@/types/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getDashboardRoute } from '@/lib/rbac';
import { useState } from 'react';
import { authService } from '@/lib/services';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/admin';

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: {
      email: '',
      password: '',
      role: 'admin',
    },
  });

  const onSubmit = async (data: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      // Call real API login
      const authResponse = await login(data);

      // Store authentication data
      storeAuthData(authResponse);

      // Set cookies for middleware
      document.cookie = `auth_token=${authResponse.token}; path=/; max-age=86400`;
      document.cookie = `user_role=${authResponse.user.role}; path=/; max-age=86400`;

      const dashboardRoute = getDashboardRoute(authResponse.user.role);
      router.push(dashboardRoute);
    } catch (err: any) {
      console.error('Login failed:', err);
      setError(err.message || 'Login failed. Please check your credentials and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-gray-800 relative">
        {/* Logo text in the top-left corner */}
        <div className="absolute top-12 left-12 z-20">
          <span className="text-3xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
            LOGO
          </span>
        </div>
        <div className="w-full flex justify-center items-center min-h-[80vh]">
          <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-[20px] shadow-2xl p-8 flex flex-col items-center">
            <div className="w-full">
              <h1 className="text-3xl font-bold mb-2 text-center">Sign in</h1>
              <p className="text-black font-light capitalize text-sm mb-8 text-center">
                Welcome back — enter your username and password.
              </p>

              {error && (
                <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-300 rounded">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Email
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    placeholder="you@example.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    className="py-5"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Password
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <Input
                    id="password"
                    type="password"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters',
                      },
                    })}
                    placeholder="••••••••"
                    aria-invalid={errors.password ? 'true' : 'false'}
                    className="py-5"
                  />
                  <div className="flex justify-end mt-1">
                    <Link
                      href="/forgot-password"
                      className="text-sm font-medium hover:underline"
                      style={{ color: '#2563EB' }}
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.password.message}
                    </p>
                  )}

                  {/* Terms and Privacy Info */}
                  <div className="mt-4 text-xs text-gray-600 dark:text-gray-400 text-justify">
                    By registering for an account, you are consenting to our{' '}
                    <Link
                      href="/terms"
                      className="font-medium hover:underline"
                      style={{ color: '#2563EB' }}
                      target="_blank"
                    >
                      Terms of Service
                    </Link>
                    {' '}and confirming that you have reviewed and accepted the{' '}
                    <Link
                      href="/privacy"
                      className="font-medium hover:underline"
                      style={{ color: '#2563EB' }}
                      target="_blank"
                    >
                      Global Privacy Statement
                    </Link>
                    .
                  </div>
                </div>


                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full"
                  style={{ backgroundColor: '#2563EB', color: '#fff' }}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Edge to edge Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-100 dark:bg-gray-900 items-stretch">
        <div className="relative w-full h-full">
          <Image
            src="/assets/Login.jpg"
            alt="Login illustration"
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}