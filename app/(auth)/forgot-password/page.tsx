/**
 * Forgot Password Page
 */

'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { authService } from '@/lib/services';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ForgotPasswordFormData {
  email: string;
}

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<{
    message: string;
    type: 'auth' | 'network' | 'server';
    field?: 'email' | 'general';
  } | null>(null);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    setFormError(null);

    try {
      // Call reset password request API
      await authService.resetPasswordRequest(data.email);

      // Show success dialog
      setShowSuccessDialog(true);

      // Show success toast
      toast.success('Password reset link sent!', {
        duration: 3000,
        position: 'top-right',
      });

    } catch (err: any) {
      // Check if this is actually a success case (password reset already requested)
      const rawErrorMessage = err.data?.detail || err.data?.message || err.message || '';
      const isAlreadyRequested = rawErrorMessage.toLowerCase().includes('password reset already requested') ||
                                rawErrorMessage.toLowerCase().includes('already requested');

      if (isAlreadyRequested) {
        // Treat this as a success case
        setShowSuccessDialog(true);
        toast.success('Password reset link sent!', {
          duration: 3000,
          position: 'top-right',
        });
        return;
      }

      // Handle actual errors
      // Only log detailed errors in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Forgot password failed:', err);
      }

      // Extract and categorize error message
      let errorMessage = 'Failed to send reset link. Please try again.';
      let errorType: 'auth' | 'network' | 'server' = 'server';
      let errorField: 'email' | 'general' | undefined;

      if (err instanceof Error) {
        const statusCode = (err as any).status || 0;

        if (err.data && typeof err.data === 'object') {
          // Handle FastAPI style errors with 'detail' field
          if ('detail' in err.data) {
            const detail = String(err.data.detail);
            const detailLower = detail.toLowerCase();
            errorMessage = detail;

            // Check for specific error patterns
            if (detailLower.includes('email') && detailLower.includes('not found')) {
              errorMessage = 'No account found with this email address. Please check your email and try again.';
              errorType = 'auth';
              errorField = 'email';
            } else if (detailLower.includes('invalid') && detailLower.includes('email')) {
              errorMessage = 'Please enter a valid email address.';
              errorType = 'auth';
              errorField = 'email';
            }
          }
          // Handle other API error formats
          else if ('message' in err.data) {
            errorMessage = String(err.data.message);
          }
        }
        // Handle HTTP status based errors
        else if (statusCode === 404) {
          errorMessage = 'No account found with this email address. Please check your email and try again.';
          errorType = 'auth';
          errorField = 'email';
        } else if (statusCode === 400) {
          errorMessage = 'Invalid email address. Please check your email and try again.';
          errorType = 'auth';
          errorField = 'email';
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
      }

      // Ensure we always have a meaningful error message
      if (!errorMessage || errorMessage === 'An error occurred') {
        errorMessage = 'Failed to send reset link. Please try again.';
        errorType = 'server';
      }

      // Set form error state
      setFormError({
        message: errorMessage,
        type: errorType,
        field: errorField,
      });

      // Show toast notification
      if (errorType === 'auth') {
        toast.error(errorMessage, {
          duration: 6000,
          position: 'top-right',
          description: 'Please check your email address',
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

  const handleSuccessDialogClose = () => {
    setShowSuccessDialog(false);
    router.push('/login');
  };

  return (
    <div className="w-full min-h-screen flex">
      {/* Left Side - Forgot Password Form */}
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
              <h1 className="text-3xl font-bold mb-2 text-center">Forgot Password</h1>
              <p className="text-black font-light capitalize text-sm mb-8 text-center">
                Enter your email address and we'll send you a link to reset your password.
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
                    Email Address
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

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full"
                  style={{ backgroundColor: '#2563EB', color: '#fff' }}
                >
                  {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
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
            alt="Forgot password illustration"
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <DialogTitle className="text-center">Request Processed!</DialogTitle>
            <DialogDescription className="text-center">
              We've sent a password reset link to your email address (or recently sent one). Please check your inbox and follow the instructions to reset your password.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center">
            <Button onClick={handleSuccessDialogClose} className="w-full">
              Back to Login
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
