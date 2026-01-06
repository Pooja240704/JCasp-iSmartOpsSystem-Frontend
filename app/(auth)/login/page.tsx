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
import { useState, Suspense } from 'react';
import { authService } from '@/lib/services';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/admin';

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<{
    message: string;
    type: 'auth' | 'network' | 'server';
    field?: 'email' | 'password' | 'general';
  } | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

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
    setFormError(null); // Clear any previous form errors
    setIsSuccess(false); // Clear success state

    try {
      // Call real API login
      const authResponse = await login(data);

      // Log login response for debugging
      console.log('Login response:', authResponse);

      // Store authentication data
      storeAuthData(authResponse);

      // Set cookies for middleware
      document.cookie = `auth_token=${authResponse.token}; path=/; max-age=86400`;
      document.cookie = `user_role=${authResponse.user.role}; path=/; max-age=86400`;

      // Set success state
      setIsSuccess(true);

      // Show success toast
      toast.success('Login successful! Redirecting...', {
        duration: 3000, // Show for 3 seconds
        position: 'top-right',
      });

      const dashboardRoute = getDashboardRoute(authResponse.user.role);
      router.push(dashboardRoute);
    } catch (err: any) {
      // Only log detailed errors in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Login failed:', err);
      }

      // Extract and categorize error message
      let errorMessage = 'Login failed. Please try again.';
      let errorType: 'auth' | 'network' | 'server' = 'server';
      let errorField: 'email' | 'password' | 'general' | undefined;

      const statusCode = (err as any).status || 0;

        // Check for API error details
        if ((err as any).data && typeof (err as any).data === 'object') {
          // Handle FastAPI style errors with 'detail' field
          if ('detail' in (err as any).data) {
            const detail = String((err as any).data.detail).toLowerCase();
            errorMessage = String((err as any).data.detail);

            // Check for common authentication error patterns
            if (detail.includes('incorrect') && detail.includes('password')) {
              errorMessage = 'The email or password you entered is incorrect. Please check your credentials and try again.';
              errorType = 'auth';
              errorField = 'general'; // Affects both fields
            } else if (detail.toLowerCase().includes('incorrect email or password')) {
              errorMessage = 'The email or password you entered is incorrect. Please check your credentials and try again.';
              errorType = 'auth';
              errorField = 'general'; // Affects both fields
            } else if (detail.includes('email') && detail.includes('not found')) {
              errorMessage = 'No account found with this email address. Please check your email or sign up for a new account.';
              errorType = 'auth';
              errorField = 'email';
            } else if (detail.includes('account') && detail.includes('disabled')) {
              errorMessage = 'Your account has been disabled. Please contact support for assistance.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detail.includes('invalid') && detail.includes('email')) {
              errorMessage = 'Please enter a valid email address.';
              errorType = 'auth';
              errorField = 'email';
            } else if (detail.includes('password') && detail.includes('required')) {
              errorMessage = 'Password is required to sign in.';
              errorType = 'auth';
              errorField = 'password';
            }
          }
          // Handle other API error formats
          else if ('message' in (err as any).data) {
            errorMessage = String((err as any).data.message);
          }
          // Handle error arrays
          else if ('errors' in (err as any).data && Array.isArray((err as any).data.errors)) {
            errorMessage = (err as any).data.errors.map((e: any) => String(e)).join(', ');
          }
        }
        // Handle HTTP status based errors
        else if (statusCode === 401) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
          errorType = 'auth';
          errorField = 'general';
        } else if (statusCode === 429) {
          errorMessage = 'Too many login attempts. Please wait a few minutes before trying again.';
          errorType = 'auth';
        } else if (statusCode === 403) {
          errorMessage = 'Your account has been suspended. Please contact support.';
          errorType = 'auth';
        } else if (statusCode >= 500) {
          errorMessage = 'Server error. Please try again later or contact support if the problem persists.';
          errorType = 'server';
        } else if (statusCode === 0 || !navigator.onLine) {
          errorMessage = 'Network connection error. Please check your internet connection and try again.';
          errorType = 'network';
        }
        // Fallback to error message
        else if (err.message) {
          errorMessage = err.message;
        }

      // Ensure we always have a meaningful error message
      if (!errorMessage || errorMessage === 'An error occurred') {
        if (statusCode === 401) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
          errorType = 'auth';
          errorField = 'general';
        } else if (statusCode >= 500) {
          errorMessage = 'Server error. Please try again later.';
          errorType = 'server';
        } else if (statusCode === 0) {
          errorMessage = 'Network error. Please check your connection.';
          errorType = 'network';
        } else {
          errorMessage = 'Login failed. Please try again.';
          errorType = 'server';
        }
      }

      // Set form error state
      setFormError({
        message: errorMessage,
        type: errorType,
        field: errorField,
      });

      // Clear success state if there was an error
      setIsSuccess(false);

      // Show toast notification as well
      if (errorType === 'auth') {
        toast.error(errorMessage, {
          duration: 6000,
          position: 'top-right',
          description: 'Please check your credentials',
        });
      } else if (errorType === 'network') {
        toast.error(errorMessage, {
          duration: 5000,
          position: 'top-right',
          description: 'Check your internet connection',
        });
      } else {
        toast.error(errorMessage, {
          duration: 5000,
          position: 'top-right',
        });
      }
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

              {/* Error Alert */}
              {formError && (
                <div className="mb-6 p-4 border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 rounded-lg flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <div className="text-sm font-medium text-red-800 dark:text-red-200">
                    {formError.message}
                  </div>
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
                    aria-invalid={errors.email || (formError?.field === 'email' || formError?.field === 'general') ? 'true' : 'false'}
                    className={`py-5 ${formError && (formError.field === 'email' || formError.field === 'general') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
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
                    aria-invalid={errors.password || (formError?.field === 'password' || formError?.field === 'general') ? 'true' : 'false'}
                    className={`py-5 ${formError && (formError.field === 'password' || formError.field === 'general') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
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
                  disabled={isLoading || isSuccess}
                  className="w-full"
                  style={{ backgroundColor: isSuccess ? '#10B981' : '#2563EB', color: '#fff' }}
                >
                  {isLoading ? 'Signing in...' : isSuccess ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Success!
                    </>
                  ) : 'Sign In'}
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

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}