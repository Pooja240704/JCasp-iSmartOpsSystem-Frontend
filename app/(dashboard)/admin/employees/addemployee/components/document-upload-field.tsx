/**
 * Reusable Document Upload Field Component
 */

'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Upload, CloudUpload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Control } from 'react-hook-form';
import { EmployeeFormData } from '../types';

interface DocumentUploadFieldProps {
  control: Control<EmployeeFormData>;
  name: 'drivingLicense' | 'skillCertification' | 'birthCertificate' | 'lastEmployerExperienceLetter';
  label: string;
  dialogTitle: string;
  accept?: string;
  supportedFormats?: string;
}

export function DocumentUploadField({
  control,
  name,
  label,
  dialogTitle,
  accept = '.pdf,.doc,.docx,image/*',
  supportedFormats = 'PDF, DOC, DOCX, JPG, PNG, GIF, WEBP',
}: DocumentUploadFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const handleFileSelect = (file: File | null) => {
          if (file) {
            field.onChange(file);
            setIsOpen(false);
          }
        };

        const handleDragOver = (e: React.DragEvent) => {
          e.preventDefault();
          setIsDragging(true);
        };

        const handleDragLeave = (e: React.DragEvent) => {
          e.preventDefault();
          setIsDragging(false);
        };

        const handleDrop = (e: React.DragEvent) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) {
            handleFileSelect(file);
          }
        };

        const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const file = e.target.files?.[0] || null;
          handleFileSelect(file);
        };

        const handleBrowseClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          fileInputRef.current?.click();
        };

        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-10 justify-start border border-gray-300 hover:bg-gray-50"
                  >
                    <Upload className="h-5 w-5 mr-2" />
                    <span className="text-sm font-medium text-[#1E293B80]">
                      {field.value && field.value instanceof File ? field.value.name : 'Upload Document'}
                    </span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{dialogTitle}</DialogTitle>
                    <DialogDescription>
                      Drag and drop a document here, or click browse to select a file
                    </DialogDescription>
                  </DialogHeader>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                      "border-2 border-dashed rounded-lg p-8 text-center transition-colors flex flex-col",
                      isDragging
                        ? "border-blue-500 bg-blue-50"
                        : "border-blue-500 hover:border-blue-600"
                    )}
                  >
                    <div className="flex flex-col items-center justify-center gap-4 flex-1">
                      <CloudUpload className="h-12 w-12 text-blue-500" />
                      <div className="flex items-center justify-center gap-2">
                        <p className="text-sm font-medium text-gray-700">
                          {isDragging ? "Drop your document here" : "Drag and drop your document here"}
                        </p>
                        <p className="text-xs text-gray-500">or</p>
                        <a
                          href="#"
                          onClick={handleBrowseClick}
                          className="text-blue-500 hover:text-blue-600 text-sm font-medium"
                        >
                          Browse Files
                        </a>
                      </div>
                    </div>
                    <Input
                      ref={fileInputRef}
                      type="file"
                      accept={accept}
                      className="hidden"
                      onChange={handleFileInputChange}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-4">
                    Supports: {supportedFormats}
                  </p>
                </DialogContent>
              </Dialog>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
