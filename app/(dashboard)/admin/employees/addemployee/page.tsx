/**
 * Add Employee Page - Two Step Form
 */

'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { RoleGuard } from '@/components/dashboard/role-guard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ChevronDown, CalendarIcon, Upload, CloudUpload } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft } from 'lucide-react';
import { Employee } from '../columns';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type EmployeeFormData = Omit<Employee, 'id' | 'imageUniqueId' | 'dateOfJoining'> & {
  imageUniqueId?: string;
  dateOfJoining?: Date | string;
  profileImage?: File;
  firstName?: string;
  lastName?: string;
  drivingLicense?: File;
  skillCertification?: File;
  birthCertificate?: File;
  lastEmployerExperienceLetter?: File;
};

export default function AddEmployeePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 2;
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Document upload dialogs state
  const [openDialogs, setOpenDialogs] = useState({
    drivingLicense: false,
    skillCertification: false,
    birthCertificate: false,
    lastEmployerExperienceLetter: false,
  });
  const [draggingStates, setDraggingStates] = useState({
    drivingLicense: false,
    skillCertification: false,
    birthCertificate: false,
    lastEmployerExperienceLetter: false,
  });
  const documentInputRefs = {
    drivingLicense: useRef<HTMLInputElement>(null),
    skillCertification: useRef<HTMLInputElement>(null),
    birthCertificate: useRef<HTMLInputElement>(null),
    lastEmployerExperienceLetter: useRef<HTMLInputElement>(null),
  };

  const form = useForm<EmployeeFormData>({
    defaultValues: {
      uniqueId: '',
      employeeId: '',
      employeeName: '',
      gender: '',
      employementStatus: '',
      department: '',
      dateOfJoining: undefined,
      role: '',
      reportTo: '',
      servicingCategory: '',
      status: 'A',
      imageUniqueId: '',
      firstName: '',
      lastName: '',
      profileImage: undefined,
      drivingLicense: undefined,
      skillCertification: undefined,
      birthCertificate: undefined,
      lastEmployerExperienceLetter: undefined,
    },
    mode: 'onChange',
  });

  const { handleSubmit, trigger, formState: { errors } } = form;

  // Step 1 validation fields
  const step1Fields: (keyof EmployeeFormData)[] = [
    'uniqueId',
    'employeeId',
    'employeeName',
    'firstName',
    'lastName',
    'gender',
    'employementStatus',
    'department',
    'dateOfJoining',
    'profileImage',
    'role',
    'reportTo',
    'servicingCategory',
    'status',
  ];

  // Step 2 validation fields (all documents are required)
  const step2Fields: (keyof EmployeeFormData)[] = [
    'drivingLicense',
    'skillCertification',
    'birthCertificate',
    'lastEmployerExperienceLetter',
  ];

  const handleNext = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    const fieldsToValidate = currentStep === 1 ? step1Fields : step2Fields;
    const isValid = await trigger(fieldsToValidate as any);

    if (isValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Scroll to first error if validation fails
      const firstError = Object.keys(form.formState.errors)[0];
      if (firstError) {
        const element = document.querySelector(`[name="${firstError}"]`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: EmployeeFormData) => {
    // Only submit if we're on the last step
    if (currentStep !== totalSteps) {
      return;
    }

    // Validate all required fields before submission
    const allFields = [...step1Fields, ...step2Fields];
    const isValid = await trigger(allFields as any);
    
    if (!isValid) {
      return;
    }

    // Convert date to string format if it's a Date object
    const submitData = {
      ...data,
      dateOfJoining: data.dateOfJoining 
        ? (data.dateOfJoining instanceof Date 
            ? data.dateOfJoining.toISOString().split('T')[0] 
            : data.dateOfJoining)
        : '',
    };
    
    // TODO: Implement API call to add employee
    console.log('Form submitted:', submitData);
    // Navigate back to employees list after successful submission
    router.push('/admin/employees');
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <RoleGuard allowedRoles={['admin']}>
      <div className="w-full min-w-0">
        <div className="flex items-center gap-4 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/admin/employees')}
            className="h-8 w-8"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-base ">Back</h1>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <Form {...form}>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (currentStep === totalSteps) {
                  handleSubmit(onSubmit)(e);
                } else {
                  // On step 1, just validate and move to next step
                  handleNext(e as any);
                }
              }} 
              className="space-y-6"
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[22px] font-semibold text-gray-900 font-medium">
                    {currentStep === 1 ? 'Basic Information' : 'Upload Documents '}
                  </div>
                  <div className="text-[16px] font-light text-gray-600 ">
                    Step {currentStep} of {totalSteps}
                  </div>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  {/* Row 1: Profile Image - Half width */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="profileImage"
                      rules={{ required: 'Profile image is required' }}
                      render={({ field }) => {
                        const handleFileSelect = (file: File | null) => {
                          if (file) {
                            field.onChange(file);
                            setIsImageDialogOpen(false);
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
                          if (file && file.type.startsWith('image/')) {
                            handleFileSelect(file);
                          }
                        };

                        const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                          const file = e.target.files?.[0] || null;
                          handleFileSelect(file);
                        };

                        const handleBrowseClick = () => {
                          fileInputRef.current?.click();
                        };

                        return (
                          <FormItem>
                            <FormLabel>Profile Image</FormLabel>
                            <FormControl>
                              <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
                                <DialogTrigger asChild>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full h-10 justify-start border border-gray-300 hover:bg-gray-50"
                                  >
                                    <Upload className="h-5 w-5 mr-2" />
                                    <span className="text-sm font-medium text-[#1E293B80]">
                                      {field.value && field.value instanceof File ? field.value.name : 'Upload Image'}
                                    </span>
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Upload Profile Image</DialogTitle>
                                    <DialogDescription>
                                      Drag and drop an image here, or click browse to select a file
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
                                      
                                      <div className=" flex items-center justify-center gap-2">
                                        <p className="text-sm font-medium text-gray-700">
                                          {isDragging ? "Drop your image here" : "Drag and drop your image here"}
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
                                      accept="image/*"
                                      className="hidden"
                                      onChange={handleFileInputChange}
                                    />
                                  </div>
                                  <p className="text-xs text-gray-400 mt-4">
                                      Supports: JPG, PNG, GIF, WEBP
                                    </p>
                                </DialogContent>
                              </Dialog>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>
                  {/* Rest fields: each row has two columns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <FormField
                      control={form.control}
                      name="firstName"
                      rules={{ required: 'First name is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter first name"
                              className='h-10'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Last Name */}
                    <FormField
                      control={form.control}
                      name="lastName"
                      rules={{ required: 'Last name is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter last name"
                              className='h-10'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Employee ID */}
                    <FormField
                      control={form.control}
                      name="employeeId"
                      rules={{ required: 'Employee ID is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Employee ID</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter employee ID"
                              className='h-10'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Unique ID */}
                    <FormField
                      control={form.control}
                      name="uniqueId"
                      rules={{ required: 'Unique ID is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unique ID</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter unique ID"
                              className='h-10'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Gender - Dropdown */}
                    <FormField
                      control={form.control}
                      name="gender"
                      
                      rules={{ required: 'Gender is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full py-5 justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select gender'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full py-5 min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Male')}>
                                Male
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Female')}>
                                Female
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Other')}>
                                Other
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Employment Status - Dropdown */}
                    <FormField
                      control={form.control}
                      name="employementStatus"
                      rules={{ required: 'Employment status is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Employment Status</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full py-5 justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select employment status'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full py-5 min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Full Time')}>
                                Full Time
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Part Time')}>
                                Part Time
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Contract')}>
                                Contract
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Intern')}>
                                Intern
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Date Of Joining */}
                    <FormField
                      control={form.control}
                      name="dateOfJoining"
                      rules={{ required: 'Date of joining is required' }}
                      render={({ field }) => {
                        const dateValue = field.value 
                          ? (typeof field.value === 'string' ? new Date(field.value) : field.value)
                          : undefined;
                        
                        return (
                          <FormItem>
                            <FormLabel>Date of Joining</FormLabel>
                            <Popover>
                              <FormControl>
                                <PopoverTrigger asChild>
                                  <Button
                                    variant="outline"
                                    className={cn(
                                      "w-full py-5 justify-start text-left font-normal",
                                      !dateValue && "text-muted-foreground"
                                    )}
                                  >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dateValue ? (
                                      format(dateValue, "PPP")
                                    ) : (
                                      <span>Pick a date</span>
                                    )}
                                  </Button>
                                </PopoverTrigger>
                              </FormControl>
                              <PopoverContent className="w-auto py-5 p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={dateValue}
                                  onSelect={(date) => {
                                    field.onChange(date);
                                  }}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />

                    {/* Department - Dropdown */}
                    <FormField
                      control={form.control}
                      name="department"
                      rules={{ required: 'Department is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Department</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select department'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Engineering')}>
                                Engineering
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Sales')}>
                                Sales
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('HR')}>
                                HR
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('QA')}>
                                QA
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Marketing')}>
                                Marketing
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Finance')}>
                                Finance
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Role - Dropdown */}
                    <FormField
                      control={form.control}
                      name="role"
                      rules={{ required: 'Role is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Role</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select role'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Backend Developer')}>
                                Backend Developer
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Frontend Developer')}>
                                Frontend Developer
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Manager')}>
                                Manager
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('QA Engineer')}>
                                QA Engineer
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('HR Executive')}>
                                HR Executive
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Sales Executive')}>
                                Sales Executive
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Report To - Dropdown */}
                    <FormField
                      control={form.control}
                      name="reportTo"
                      rules={{ required: 'Report To is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Report To</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select manager'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Rajesh Kumar')}>
                                Rajesh Kumar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Pooja Agarwal')}>
                                Pooja Agarwal
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Suresh Mehta')}>
                                Suresh Mehta
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Sunita Rao')}>
                                Sunita Rao
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Servicing Category - Dropdown */}
                    <FormField
                      control={form.control}
                      name="servicingCategory"
                      rules={{ required: 'Servicing Category is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Servicing Category</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value || 'Select servicing category'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('Full Time')}>
                                Full Time
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Part Time')}>
                                Part Time
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Consultant')}>
                                Consultant
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('Intern')}>
                                Intern
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Status - Dropdown */}
                    <FormField
                      control={form.control}
                      name="status"
                      rules={{ required: 'Status is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Status</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                >
                                  {field.value === 'A' ? 'Active' : field.value === 'I' ? 'Inactive' : field.value === 'S' ? 'Suspended' : 'Select status'}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              <DropdownMenuItem onClick={() => field.onChange('A')}>
                                Active
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('I')}>
                                Inactive
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => field.onChange('S')}>
                                Suspended
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Upload Documents */}
              {currentStep === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Driving License */}
                  <FormField
                    control={form.control}
                    name="drivingLicense"
                    rules={{ required: 'Driving License is required' }}
                    render={({ field }) => {
                      const docType = 'drivingLicense';
                      const handleFileSelect = (file: File | null) => {
                        if (file) {
                          field.onChange(file);
                          setOpenDialogs(prev => ({ ...prev, [docType]: false }));
                        }
                      };

                      const handleDragOver = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: true }));
                      };

                      const handleDragLeave = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
                      };

                      const handleDrop = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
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
                        documentInputRefs[docType].current?.click();
                      };

                      return (
                        <FormItem>
                          <FormLabel>Driving License</FormLabel>
                          <FormControl>
                            <Dialog open={openDialogs[docType]} onOpenChange={(open) => setOpenDialogs(prev => ({ ...prev, [docType]: open }))}>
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
                                  <DialogTitle>Upload Driving License</DialogTitle>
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
                                    draggingStates[docType]
                                      ? "border-blue-500 bg-blue-50"
                                      : "border-blue-500 hover:border-blue-600"
                                  )}
                                >
                                  <div className="flex flex-col items-center justify-center gap-4 flex-1">
                                    <CloudUpload className="h-12 w-12 text-blue-500" />
                                    <div className="flex items-center justify-center gap-2">
                                      <p className="text-sm font-medium text-gray-700">
                                        {draggingStates[docType] ? "Drop your document here" : "Drag and drop your document here"}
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
                                    ref={documentInputRefs[docType]}
                                    type="file"
                                    accept=".pdf,.doc,.docx,image/*"
                                    className="hidden"
                                    onChange={handleFileInputChange}
                                  />
                                </div>
                                <p className="text-xs text-gray-400 mt-4">
                                  Supports: PDF, DOC, DOCX, JPG, PNG, GIF, WEBP
                                </p>
                              </DialogContent>
                            </Dialog>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />

                  {/* Skill Certification */}
                  <FormField
                    control={form.control}
                    name="skillCertification"
                    rules={{ required: 'Skill Certification is required' }}
                    render={({ field }) => {
                      const docType = 'skillCertification';
                      const handleFileSelect = (file: File | null) => {
                        if (file) {
                          field.onChange(file);
                          setOpenDialogs(prev => ({ ...prev, [docType]: false }));
                        }
                      };

                      const handleDragOver = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: true }));
                      };

                      const handleDragLeave = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
                      };

                      const handleDrop = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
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
                        documentInputRefs[docType].current?.click();
                      };

                      return (
                        <FormItem>
                          <FormLabel>Skill Certification</FormLabel>
                          <FormControl>
                            <Dialog open={openDialogs[docType]} onOpenChange={(open) => setOpenDialogs(prev => ({ ...prev, [docType]: open }))}>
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
                                  <DialogTitle>Upload Skill Certification</DialogTitle>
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
                                    draggingStates[docType]
                                      ? "border-blue-500 bg-blue-50"
                                      : "border-blue-500 hover:border-blue-600"
                                  )}
                                >
                                  <div className="flex flex-col items-center justify-center gap-4 flex-1">
                                    <CloudUpload className="h-12 w-12 text-blue-500" />
                                    <div className="flex items-center justify-center gap-2">
                                      <p className="text-sm font-medium text-gray-700">
                                        {draggingStates[docType] ? "Drop your document here" : "Drag and drop your document here"}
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
                                    ref={documentInputRefs[docType]}
                                    type="file"
                                    accept=".pdf,.doc,.docx,image/*"
                                    className="hidden"
                                    onChange={handleFileInputChange}
                                  />
                                </div>
                                <p className="text-xs text-gray-400 mt-4">
                                  Supports: PDF, DOC, DOCX, JPG, PNG, GIF, WEBP
                                </p>
                              </DialogContent>
                            </Dialog>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />

                  {/* Birth Certificate */}
                  <FormField
                    control={form.control}
                    name="birthCertificate"
                    rules={{ required: 'Birth Certificate is required' }}
                    render={({ field }) => {
                      const docType = 'birthCertificate';
                      const handleFileSelect = (file: File | null) => {
                        if (file) {
                          field.onChange(file);
                          setOpenDialogs(prev => ({ ...prev, [docType]: false }));
                        }
                      };

                      const handleDragOver = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: true }));
                      };

                      const handleDragLeave = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
                      };

                      const handleDrop = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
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
                        documentInputRefs[docType].current?.click();
                      };

                      return (
                        <FormItem>
                          <FormLabel>Birth Certificate</FormLabel>
                          <FormControl>
                            <Dialog open={openDialogs[docType]} onOpenChange={(open) => setOpenDialogs(prev => ({ ...prev, [docType]: open }))}>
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
                                  <DialogTitle>Upload Birth Certificate</DialogTitle>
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
                                    draggingStates[docType]
                                      ? "border-blue-500 bg-blue-50"
                                      : "border-blue-500 hover:border-blue-600"
                                  )}
                                >
                                  <div className="flex flex-col items-center justify-center gap-4 flex-1">
                                    <CloudUpload className="h-12 w-12 text-blue-500" />
                                    <div className="flex items-center justify-center gap-2">
                                      <p className="text-sm font-medium text-gray-700">
                                        {draggingStates[docType] ? "Drop your document here" : "Drag and drop your document here"}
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
                                    ref={documentInputRefs[docType]}
                                    type="file"
                                    accept=".pdf,.doc,.docx,image/*"
                                    className="hidden"
                                    onChange={handleFileInputChange}
                                  />
                                </div>
                                <p className="text-xs text-gray-400 mt-4">
                                  Supports: PDF, DOC, DOCX, JPG, PNG, GIF, WEBP
                                </p>
                              </DialogContent>
                            </Dialog>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />

                  {/* Last Employer Experience Letter */}
                  <FormField
                    control={form.control}
                    name="lastEmployerExperienceLetter"
                    rules={{ required: 'Last Employer Experience Letter is required' }}
                    render={({ field }) => {
                      const docType = 'lastEmployerExperienceLetter';
                      const handleFileSelect = (file: File | null) => {
                        if (file) {
                          field.onChange(file);
                          setOpenDialogs(prev => ({ ...prev, [docType]: false }));
                        }
                      };

                      const handleDragOver = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: true }));
                      };

                      const handleDragLeave = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
                      };

                      const handleDrop = (e: React.DragEvent) => {
                        e.preventDefault();
                        setDraggingStates(prev => ({ ...prev, [docType]: false }));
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
                        documentInputRefs[docType].current?.click();
                      };

                      return (
                        <FormItem>
                          <FormLabel>Last Employer Experience Letter</FormLabel>
                          <FormControl>
                            <Dialog open={openDialogs[docType]} onOpenChange={(open) => setOpenDialogs(prev => ({ ...prev, [docType]: open }))}>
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
                                  <DialogTitle>Upload Last Employer Experience Letter</DialogTitle>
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
                                    draggingStates[docType]
                                      ? "border-blue-500 bg-blue-50"
                                      : "border-blue-500 hover:border-blue-600"
                                  )}
                                >
                                  <div className="flex flex-col items-center justify-center gap-4 flex-1">
                                    <CloudUpload className="h-12 w-12 text-blue-500" />
                                    <div className="flex items-center justify-center gap-2">
                                      <p className="text-sm font-medium text-gray-700">
                                        {draggingStates[docType] ? "Drop your document here" : "Drag and drop your document here"}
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
                                    ref={documentInputRefs[docType]}
                                    type="file"
                                    accept=".pdf,.doc,.docx,image/*"
                                    className="hidden"
                                    onChange={handleFileInputChange}
                                  />
                                </div>
                                <p className="text-xs text-gray-400 mt-4">
                                  Supports: PDF, DOC, DOCX, JPG, PNG, GIF, WEBP
                                </p>
                              </DialogContent>
                            </Dialog>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />
                </div>
              )}

              {/* Form Actions */}
              <div className="flex items-center justify-end pt-4 border-t">
                <div className="flex items-center gap-4">
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleBack}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push('/admin/employees')}
                  >
                    Cancel
                  </Button>
                  {currentStep < totalSteps ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
                    >
                      Add Employee
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </RoleGuard>
  );
}
