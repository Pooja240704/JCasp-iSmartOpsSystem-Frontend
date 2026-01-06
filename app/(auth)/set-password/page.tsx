/**
 * Set Password Page
 */

'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { authService } from '@/lib/services';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect, Suspense } from 'react';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface SetPasswordFormData {
  password: string;
  confirmPassword: string;
}

function SetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<{
    message: string;
    type: 'auth' | 'network' | 'server' | 'validation';
    field?: 'password' | 'confirmPassword' | 'general';
  } | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SetPasswordFormData>();

  // Watch password field for validation
  const password = watch('password');

  // Redirect if no token
  useEffect(() => {
    if (!token) {
      toast.error('Invalid or missing token. Please check your email link.', {
        duration: 5000,
        position: 'top-right',
      });
      router.push('/login');
    }
  }, [token, router]);

  const onSubmit = async (data: SetPasswordFormData) => {
    if (!token) {
      setFormError({
        message: 'Invalid token. Please check your email link.',
        type: 'auth',
        field: 'general',
      });
      return;
    }

    setIsLoading(true);
    setFormError(null);
    setIsSuccess(false);

    try {
      // Call set password API
      await authService.setPassword(token, data.password, data.confirmPassword);

      // Set success state
      setIsSuccess(true);

      // Show success toast
      toast.success('Password set successfully! Redirecting to login...', {
        duration: 3000,
        position: 'top-right',
      });

      // Redirect to login after a delay
      setTimeout(() => {
        router.push('/login');
      }, 2000);

    } catch (err: any) {
      // Only log detailed errors in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Set password failed:', err);
      }

      // Extract and categorize error message
      let errorMessage = 'Failed to set password. Please try again.';
      let errorType: 'auth' | 'network' | 'server' | 'validation' = 'server';
      let errorField: 'password' | 'confirmPassword' | 'general' | undefined;

      const statusCode = (err as any).status || 0;

      // Debug logging in development
      if (process.env.NODE_ENV === 'development') {
        console.log('Error details:', {
          message: err.message,
          status: statusCode,
          data: (err as any).data,
          fullError: err
        });
      }

      if ((err as any).data && typeof (err as any).data === 'object') {
        // Handle FastAPI style errors with 'detail' field
        if ('detail' in (err as any).data) {
          const detail = String((err as any).data.detail);
            const detailLower = detail.toLowerCase();
            errorMessage = detail;

            // Check for specific error patterns
            if (detailLower === 'invalid invite token') {
              errorMessage = 'Invalid or expired invitation link. Please contact your administrator for a new invitation.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower === 'invite has already been used or expired') {
              errorMessage = 'This invitation link has already been used or has expired. Please contact your administrator for a new invitation.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower.includes('invite') && detailLower.includes('used')) {
              errorMessage = 'This invitation has already been used. Please contact your administrator if you need access.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower.includes('invite') && detailLower.includes('expired')) {
              errorMessage = 'This invitation has expired. Please contact your administrator for a new invitation.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower.includes('token') && detailLower.includes('invalid')) {
              errorMessage = 'Invalid or expired token. Please request a new password reset link.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower.includes('token') && detailLower.includes('expired')) {
              errorMessage = 'Token has expired. Please request a new password reset link.';
              errorType = 'auth';
              errorField = 'general';
            } else if (detailLower.includes('password') && detailLower.includes('weak')) {
              errorMessage = 'Password is too weak. Please choose a stronger password.';
              errorType = 'validation';
              errorField = 'password';
            } else if (detailLower.includes('password') && detailLower.includes('match')) {
              errorMessage = 'Passwords do not match. Please try again.';
              errorType = 'validation';
              errorField = 'confirmPassword';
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
        // Check if the error message contains invitation-related errors
        const errorMsgLower = err.message?.toLowerCase() || '';
        if (errorMsgLower === 'invite has already been used or expired') {
          errorMessage = 'This invitation link has already been used or has expired. Please contact your administrator for a new invitation.';
          errorType = 'auth';
          errorField = 'general';
        } else if (errorMsgLower.includes('invite') && errorMsgLower.includes('used')) {
          errorMessage = 'This invitation has already been used. Please contact your administrator if you need access.';
          errorType = 'auth';
          errorField = 'general';
        } else if (errorMsgLower.includes('invite') && errorMsgLower.includes('expired')) {
          errorMessage = 'This invitation has expired. Please contact your administrator for a new invitation.';
          errorType = 'auth';
          errorField = 'general';
        }
        // Handle HTTP status based errors
        else if (statusCode === 400) {
          errorMessage = 'Invalid request. Please check your invitation link and try again.';
          errorType = 'auth';
          errorField = 'general';
        } else if (statusCode === 401) {
          errorMessage = 'Invalid or expired token. Please request a new password reset link.';
          errorType = 'auth';
          errorField = 'general';
        } else if (statusCode === 422) {
          errorMessage = 'Invalid input data. Please check your password requirements.';
          errorType = 'validation';
        } else if (statusCode >= 500) {
          errorMessage = 'Server error. Please try again later or contact support.';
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
        if ((err as any).status === 401) {
          errorMessage = 'Invalid or expired token. Please request a new password reset link.';
          errorType = 'auth';
          errorField = 'general';
        } else if ((err as any).status >= 500) {
          errorMessage = 'Server error. Please try again later.';
          errorType = 'server';
        } else if ((err as any).status === 0) {
          errorMessage = 'Network error. Please check your connection.';
          errorType = 'network';
        } else {
          errorMessage = 'Failed to set password. Please try again.';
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

      // Show toast notification
      if (errorType === 'auth') {
        toast.error(errorMessage, {
          duration: 6000,
          position: 'top-right',
          description: 'Please check your email for a new link',
        });
      } else if (errorType === 'network') {
        toast.error(errorMessage, {
          duration: 5000,
          position: 'top-right',
          description: 'Check your internet connection',
        });
      } else if (errorType === 'validation') {
        toast.error(errorMessage, {
          duration: 5000,
          position: 'top-right',
          description: 'Please check your password requirements',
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

  if (!token) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="w-full min-h-screen flex">
      {/* Left Side - Set Password Form */}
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
              <h1 className="text-3xl font-bold mb-2 text-center">Set Your Password</h1>
              <p className="text-black font-light capitalize text-sm mb-8 text-center">
                Welcome! Please create a secure password for your account.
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

              {/* Success Alert */}
              {isSuccess && (
                <div className="mb-6 p-4 border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div className="text-sm font-medium text-green-800 dark:text-green-200">
                    Password set successfully! Redirecting to login...
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    New Password
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      {...register('password', {
                        required: 'Password is required',
                        minLength: {
                          value: 8,
                          message: 'Password must be at least 8 characters',
                        },
                        pattern: {
                          value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                          message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
                        },
                      })}
                      placeholder="••••••••"
                      aria-invalid={errors.password || (formError?.field === 'password' || formError?.field === 'general') ? 'true' : 'false'}
                      className={`py-5 pr-10 ${formError && (formError.field === 'password' || formError.field === 'general') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.password.message}
                    </p>
                  )}
                  <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                    Password must be at least 8 characters with uppercase, lowercase, and numbers.
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Confirm Password
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      {...register('confirmPassword', {
                        required: 'Please confirm your password',
                        validate: (value) =>
                          value === password || 'Passwords do not match',
                      })}
                      placeholder="••••••••"
                      aria-invalid={errors.confirmPassword || (formError?.field === 'confirmPassword' || formError?.field === 'general') ? 'true' : 'false'}
                      className={`py-5 pr-10 ${formError && (formError.field === 'confirmPassword' || formError.field === 'general') ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || isSuccess}
                  className="w-full"
                  style={{ backgroundColor: isSuccess ? '#10B981' : '#2563EB', color: '#fff' }}
                >
                  {isLoading ? 'Setting Password...' : isSuccess ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Success!
                    </>
                  ) : 'Set Password'}
                </Button>
              </form>

              {/* Back to Login Link */}
              <div className="mt-6 text-center">
                <Link
                  href="/login"
                  className="text-sm font-medium hover:underline"
                  style={{ color: '#2563EB' }}
                >
                  ← Back to Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Edge to edge Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-100 dark:bg-gray-900 items-stretch">
        <div className="relative w-full h-full">
          <Image
            src="/assets/Login.jpg"
            alt="Set password illustration"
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

export default function SetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SetPasswordForm />
    </Suspense>
  );
}
