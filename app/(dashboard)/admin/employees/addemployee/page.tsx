/**
 * Add Employee Page - Two Step Form
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { ChevronDown, CalendarIcon, Upload, CloudUpload, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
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
import { cn, formatEmploymentStatus } from '@/lib/utils';
import { employeesService, EmploymentStatus, rolesService, Role, departmentsService, Department, gendersService, Gender, serviceCategoriesService, ServiceCategory, performanceExpertisesService, PerformanceExpertise } from '@/lib/services';
import type { CreateEmployeeApiRequest, ReportToEmployee } from '@/lib/services/employees.service';

type EmployeeFormData = Omit<Employee, 'id' | 'imageUniqueId' | 'dateOfJoining'> & {
  imageUniqueId?: string;
  dateOfJoining?: Date | string;
  profileImage?: File;
  firstName?: string;
  lastName?: string;
  email?: string;
  drivingLicense?: File;
  skillCertification?: File;
  birthCertificate?: File;
  lastEmployerExperienceLetter?: File;
  performanceExpertise?: string;
};

interface AddEmployeePageProps {
  forceEditMode?: boolean;
  employeeId?: string;
}

export default function AddEmployeePage({ forceEditMode = false, employeeId }: AddEmployeePageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 2;
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Edit mode state
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEmployeeUniqueId, setEditingEmployeeUniqueId] = useState<string | null>(null);
  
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

  // Employment statuses state
  const [employmentStatuses, setEmploymentStatuses] = useState<EmploymentStatus[]>([]);
  const [employmentStatusesLoading, setEmploymentStatusesLoading] = useState(false);

  // Roles state
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);

  // Departments state
  const [departments, setDepartments] = useState<Department[]>([]);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);

  // Genders state
  const [genders, setGenders] = useState<Gender[]>([]);
  const [gendersLoading, setGendersLoading] = useState(false);

  // Service Categories state
  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([]);
  const [serviceCategoriesLoading, setServiceCategoriesLoading] = useState(false);

  // Performance Expertises state
  const [performanceExpertises, setPerformanceExpertises] = useState<PerformanceExpertise[]>([]);
  const [performanceExpertisesLoading, setPerformanceExpertisesLoading] = useState(false);

  // Report To Employees state
  const [reportToEmployees, setReportToEmployees] = useState<ReportToEmployee[]>([]);
  const [reportToEmployeesLoading, setReportToEmployeesLoading] = useState(false);

  // Submission loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Error state
  const [submitError, setSubmitError] = useState<string | null>(null);

  const documentInputRefs = {
    drivingLicense: useRef<HTMLInputElement>(null),
    skillCertification: useRef<HTMLInputElement>(null),
    birthCertificate: useRef<HTMLInputElement>(null),
    lastEmployerExperienceLetter: useRef<HTMLInputElement>(null),
  };

  const form = useForm<EmployeeFormData>({
    defaultValues: {
      uniqueId: 'System Generated',
      employeeId: '',
      employeeName: '',
      gender: '',
      employementStatus: '',
      department: '',
      dateOfJoining: undefined,
      role: '',
      reportTo: '',
      servicingCategory: '',
      performanceExpertise: '',
      status: 'A',
      imageUniqueId: '',
      firstName: '',
      lastName: '',
      email: '',
      profileImage: undefined,
      drivingLicense: undefined,
      skillCertification: undefined,
      birthCertificate: undefined,
      lastEmployerExperienceLetter: undefined,
    },
    mode: 'onChange',
  });

  const { handleSubmit, trigger, formState: { errors } } = form;

  // Check for edit mode on component mount
  useEffect(() => {
    if (forceEditMode && employeeId) {
      setIsEditMode(true);
      setEditingEmployeeUniqueId(employeeId);
    } else {
      const editParam = searchParams.get('edit');
      if (editParam) {
        setIsEditMode(true);
        setEditingEmployeeUniqueId(editParam);
      }
    }
  }, [searchParams, forceEditMode, employeeId]);

  // Fetch employment statuses and roles on component mount
  useEffect(() => {
    const fetchEmploymentStatuses = async () => {
      try {
        setEmploymentStatusesLoading(true);
        const statuses = await employeesService.getEmploymentStatuses({ skip: 0, limit: 100 });
        setEmploymentStatuses(statuses);
      } catch (error) {
        console.error('Failed to fetch employment statuses:', error);
        // Fallback to default statuses if API fails
        setEmploymentStatuses([
          { i_employment_status: '1', v_status_name: 'Full Time' },
          { i_employment_status: '2', v_status_name: 'Part Time' },
          { i_employment_status: '3', v_status_name: 'Contract' },
          { i_employment_status: '4', v_status_name: 'Intern' },
        ]);
      } finally {
        setEmploymentStatusesLoading(false);
      }
    };

    const fetchRoles = async () => {
      try {
        setRolesLoading(true);
        const rolesData = await rolesService.getRoles({ skip: 0, limit: 100 });
        setRoles(rolesData);
      } catch (error) {
        console.error('Failed to fetch roles:', error);
        // Fallback to default roles if API fails
        setRoles([
          { i_role_id: '1', v_role_name: 'Backend Developer', v_role_code: 'BD', v_role_description: 'Backend Developer' },
          { i_role_id: '2', v_role_name: 'Frontend Developer', v_role_code: 'FD', v_role_description: 'Frontend Developer' },
          { i_role_id: '3', v_role_name: 'Manager', v_role_code: 'MGR', v_role_description: 'Manager' },
          { i_role_id: '4', v_role_name: 'QA Engineer', v_role_code: 'QA', v_role_description: 'QA Engineer' },
          { i_role_id: '5', v_role_name: 'HR Executive', v_role_code: 'HR', v_role_description: 'HR Executive' },
          { i_role_id: '6', v_role_name: 'Sales Executive', v_role_code: 'SE', v_role_description: 'Sales Executive' },
        ]);
      } finally {
        setRolesLoading(false);
      }
    };

    const fetchDepartments = async () => {
      try {
        setDepartmentsLoading(true);
        const departmentsData = await departmentsService.getDepartments({ skip: 0, limit: 100 });
        setDepartments(departmentsData);
      } catch (error) {
        console.error('Failed to fetch departments:', error);
        // Fallback to default departments if API fails
        setDepartments([
          { i_department_id: '1', v_department_name: 'Engineering', v_department_code: 'ENG' },
          { i_department_id: '2', v_department_name: 'Sales', v_department_code: 'SAL' },
          { i_department_id: '3', v_department_name: 'HR', v_department_code: 'HR' },
          { i_department_id: '4', v_department_name: 'QA', v_department_code: 'QA' },
          { i_department_id: '5', v_department_name: 'Marketing', v_department_code: 'MKT' },
          { i_department_id: '6', v_department_name: 'Finance', v_department_code: 'FIN' },
        ]);
      } finally {
        setDepartmentsLoading(false);
      }
    };

    const fetchGenders = async () => {
      try {
        setGendersLoading(true);
        const gendersData = await gendersService.getGenders({ skip: 0, limit: 100 });
        setGenders(gendersData);
      } catch (error) {
        console.error('Failed to fetch genders:', error);
        // Fallback to default genders if API fails
        setGenders([
          { i_gender_id: '1', v_gender_name: 'Male' },
          { i_gender_id: '2', v_gender_name: 'Female' },
          { i_gender_id: '3', v_gender_name: 'Other' },
        ]);
      } finally {
        setGendersLoading(false);
      }
    };

    const fetchServiceCategories = async () => {
      try {
        setServiceCategoriesLoading(true);
        const serviceCategoriesData = await serviceCategoriesService.getServiceCategories({ skip: 0, limit: 100 });
        setServiceCategories(serviceCategoriesData);
      } catch (error) {
        console.error('Failed to fetch service categories:', error);
        // Fallback to default service categories if API fails
        setServiceCategories([
          { i_servicing_category_id: '1', v_service_category_name: 'Electronics Repair & Maintenance' },
          { i_servicing_category_id: '2', v_service_category_name: 'Mobile Phone Servicing' },
          { i_servicing_category_id: '3', v_service_category_name: 'Laptop & Desktop Repair' },
          { i_servicing_category_id: '4', v_service_category_name: 'Tablet & iPad Servicing' },
          { i_servicing_category_id: '5', v_service_category_name: 'Battery Replacement Services' },
        ]);
      } finally {
        setServiceCategoriesLoading(false);
      }
    };

    const fetchPerformanceExpertises = async () => {
      try {
        setPerformanceExpertisesLoading(true);
        const performanceExpertisesData = await performanceExpertisesService.getPerformanceExpertises({ skip: 0, limit: 100 });
        setPerformanceExpertises(performanceExpertisesData);
      } catch (error) {
        console.error('Failed to fetch performance expertises:', error);
        // Fallback to default performance expertises if API fails
        setPerformanceExpertises([
          { i_professional_expertise_id: '7bcb2c1b-e9f9-46f3-b238-64e6673c3ea6', v_expertise_name: 'CODEING', v_expertise_code: 'CODE' },
        ]);
      } finally {
        setPerformanceExpertisesLoading(false);
      }
    };

    const fetchReportToEmployees = async () => {
      try {
        setReportToEmployeesLoading(true);
        const reportToEmployeesData = await employeesService.getReportToEmployees({ skip: 0, limit: 100 });
        setReportToEmployees(reportToEmployeesData);
      } catch (error) {
        console.error('Failed to fetch report-to employees:', error);
        // Fallback to empty array if API fails - Report To is optional
        setReportToEmployees([]);
      } finally {
        setReportToEmployeesLoading(false);
      }
    };

    fetchEmploymentStatuses();
    fetchRoles();
    fetchDepartments();
    fetchGenders();
    fetchServiceCategories();
    fetchPerformanceExpertises();
    fetchReportToEmployees();
  }, []);

  // Fetch employee data when in edit mode
  useEffect(() => {
    if (isEditMode && editingEmployeeUniqueId) {
      const fetchEmployeeData = async () => {
        try {
          // Get employee directly by unique ID
          const employeeData = await employeesService.getEmployeeByIdApiFormat(editingEmployeeUniqueId);

          // Populate form with employee data
          form.reset({
            uniqueId: employeeData.i_user_id || 'System Generated',
            employeeId: employeeData.v_employee_id,
            employeeName: `${employeeData.v_first_name} ${employeeData.v_last_name}`,
            gender: employeeData.i_gender_id,
            employementStatus: employeeData.i_employment_status,
            department: employeeData.i_department_id,
            dateOfJoining: new Date(employeeData.d_joining_date),
            role: employeeData.i_role_id,
            reportTo: employeeData.i_reports_to_id || '',
            servicingCategory: employeeData.i_servicing_category_id || '',
            performanceExpertise: employeeData.i_professional_expertise_id,
            status: employeeData.c_status_indi,
            imageUniqueId: '', // API doesn't provide image
            firstName: employeeData.v_first_name,
            lastName: employeeData.v_last_name,
            email: employeeData.v_email_id,
            profileImage: undefined,
            drivingLicense: undefined,
            skillCertification: undefined,
            birthCertificate: undefined,
            lastEmployerExperienceLetter: undefined,
          });
        } catch (error) {
          console.error('Failed to fetch employee data for editing:', error);
          // Could show an error toast here
        }
      };

      fetchEmployeeData();
    }
  }, [isEditMode, editingEmployeeUniqueId, form]);

  // Step 1 validation fields
  const step1Fields: (keyof EmployeeFormData)[] = [
    'employeeId',
    'employeeName',
    'firstName',
    'lastName',
    'email',
    'gender',
    'employementStatus',
    'department',
    'dateOfJoining',
    // 'profileImage',
    'role',
    // 'reportTo', // Commented out - Report To is now optional
    'servicingCategory',
    'performanceExpertise',
    'status',
  ];

  // Step 2 validation fields (all documents are required)
  const step2Fields: (keyof EmployeeFormData)[] = [
    // 'drivingLicense',
    // 'skillCertification',
    // 'birthCertificate',
    // 'lastEmployerExperienceLetter',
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

    try {
      setIsSubmitting(true);
      setSubmitError(null); // Clear any previous errors

      // Transform form data to API format
      const apiData: CreateEmployeeApiRequest = {
        v_employee_id: data.employeeId,
        v_email_id: data.email || '',
        v_first_name: data.firstName || '',
        v_last_name: data.lastName || '',
        i_gender_id: data.gender,
        i_employment_status: data.employementStatus,
        i_department_id: data.department,
        i_professional_expertise_id: data.performanceExpertise || '',
        i_servicing_category_id: data.servicingCategory,
        i_role_id: data.role,
        // i_reports_to_id is optional - use the selected employee UUID if selected
        ...(data.reportTo && { i_reports_to_id: data.reportTo }),
        d_joining_date: data.dateOfJoining
          ? (data.dateOfJoining instanceof Date
              ? data.dateOfJoining.toISOString()
              : new Date(data.dateOfJoining).toISOString())
          : new Date().toISOString(),
        c_status_indi: data.status === 'A' ? 'A' : 'I',
      };

      if (isEditMode && editingEmployeeUniqueId) {
        // Update existing employee
        await employeesService.updateEmployee(editingEmployeeUniqueId, apiData);
      } else {
        // Create new employee
        await employeesService.createEmployeeApi(apiData);
      }

      // Navigate back to employees list after successful submission
      router.push('/admin/employees');
    } catch (error) {
      console.error(`Failed to ${isEditMode ? 'update' : 'create'} employee:`, error);

      // Handle specific error types
      let errorMessage = `Failed to ${isEditMode ? 'update' : 'create'} employee. Please try again.`;

      if (error instanceof Error) {
        // Check for email service specific errors
        if (error.message.includes('Email service is currently unavailable')) {
          errorMessage = 'Employee cannot be created at this time due to email service configuration issues. Please contact your system administrator to resolve the email service setup.';
        } else if (error.message.includes('Network error') || error.message.includes('Failed to fetch')) {
          errorMessage = 'Network connection error. Please check your internet connection and try again.';
        } else if (error.message.includes('Unauthorized') || error.message.includes('401')) {
          errorMessage = 'Your session has expired. Please log in again.';
        } else if (error.message.includes('Forbidden') || error.message.includes('403')) {
          errorMessage = 'You do not have permission to perform this action.';
        } else if (error.message.includes('Bad Request') || error.message.includes('400')) {
          errorMessage = 'Invalid data provided. Please check all required fields and try again.';
        } else if (error.message.includes('Not Found') || error.message.includes('404')) {
          errorMessage = 'The requested resource was not found. Please try again.';
        } else if (error.message.includes('Internal Server Error') || error.message.includes('500')) {
          errorMessage = 'A server error occurred. Please try again later or contact support.';
        }
      }

      // Set error state and show toast notification
      setSubmitError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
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

        <div className="mb-4">
          <h2 className="text-2xl font-semibold text-gray-900">
            {isEditMode ? 'Update Employee' : 'Add New Employee'}
          </h2>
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

              {/* Error Display */}
              {submitError && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        Submission Error
                      </h3>
                      <div className="mt-2 text-sm text-red-700">
                        <p>{submitError}</p>
                      </div>
                    </div>
                    <div className="ml-auto pl-3">
                      <div className="-mx-1.5 -my-1.5">
                        <button
                          type="button"
                          onClick={() => setSubmitError(null)}
                          className="inline-flex rounded-md p-1.5 text-red-400 hover:bg-red-100 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                        >
                          <span className="sr-only">Dismiss</span>
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  {/* Row 1: Profile Image - Half width */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="profileImage"
                      // rules={{ required: 'Profile image is required' }}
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

                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="Enter email address"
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
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unique ID</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="System Generated"
                              className='h-10 bg-gray-100 cursor-not-allowed'
                              disabled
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
                                  disabled={gendersLoading}
                                >
                                  {gendersLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? genders.find(g => g.i_gender_id === field.value)?.v_gender_name || 'Select gender'
                                      : 'Select gender'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {genders.map((gender) => (
                                <DropdownMenuItem
                                  key={gender.i_gender_id}
                                  onClick={() => field.onChange(gender.i_gender_id)}
                                >
                                  {formatEmploymentStatus(gender.v_gender_name)}
                                </DropdownMenuItem>
                              ))}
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
                                  disabled={employmentStatusesLoading}
                                >
                                  {employmentStatusesLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? employmentStatuses.find(s => s.i_employment_status === field.value)?.v_status_name || 'Select employment status'
                                      : 'Select employment status'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {employmentStatuses.map((status) => (
                                <DropdownMenuItem
                                  key={status.i_employment_status}
                                  onClick={() => field.onChange(status.i_employment_status)}
                                >
                                  {formatEmploymentStatus(status.v_status_name)}
                                </DropdownMenuItem>
                              ))}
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
                                  disabled={departmentsLoading}
                                >
                                  {departmentsLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? departments.find(d => d.i_department_id === field.value)?.v_department_name || 'Select department'
                                      : 'Select department'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {departments.map((department) => (
                                <DropdownMenuItem
                                  key={department.i_department_id}
                                  onClick={() => field.onChange(department.i_department_id)}
                                >
                                  {formatEmploymentStatus(department.v_department_name)}
                                </DropdownMenuItem>
                              ))}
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
                                  disabled={rolesLoading}
                                >
                                  {rolesLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? roles.find(r => r.i_role_id === field.value)?.v_role_name || 'Select role'
                                      : 'Select role'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {roles.map((role) => (
                                <DropdownMenuItem
                                  key={role.i_role_id}
                                  onClick={() => field.onChange(role.i_role_id)}
                                >
                                  {formatEmploymentStatus(role.v_role_name)}
                                </DropdownMenuItem>
                              ))}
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
                      // rules={{ required: 'Report To is required' }} // Commented out - Report To is now optional
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Report To</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                  disabled={reportToEmployeesLoading}
                                >
                                  {reportToEmployeesLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? reportToEmployees.find(emp => emp.i_user_id === field.value)?.v_first_name + ' ' + reportToEmployees.find(emp => emp.i_user_id === field.value)?.v_last_name + ' (' + reportToEmployees.find(emp => emp.i_user_id === field.value)?.v_employee_id + ')'
                                      : 'Select manager'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {reportToEmployees.map((employee) => (
                                <DropdownMenuItem
                                  key={employee.i_user_id}
                                  onClick={() => field.onChange(employee.i_user_id)}
                                >
                                  {`${employee.v_first_name} ${employee.v_last_name} (${employee.v_employee_id}) - ${employee.v_role_name}`}
                                </DropdownMenuItem>
                              ))}
                              {reportToEmployees.length === 0 && !reportToEmployeesLoading && (
                                <DropdownMenuItem disabled>
                                  No managers available
                                </DropdownMenuItem>
                              )}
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
                                  disabled={serviceCategoriesLoading}
                                >
                                  {serviceCategoriesLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? serviceCategories.find(c => c.i_servicing_category_id === field.value)?.v_service_category_name || 'Select servicing category'
                                      : 'Select servicing category'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {serviceCategories.map((category) => (
                                <DropdownMenuItem
                                  key={category.i_servicing_category_id}
                                  onClick={() => field.onChange(category.i_servicing_category_id)}
                                >
                                  {formatEmploymentStatus(category.v_service_category_name)}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Performance Expertise - Dropdown */}
                    <FormField
                      control={form.control}
                      name="performanceExpertise"
                      rules={{ required: 'Performance Expertise is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Performance Expertise</FormLabel>
                          <DropdownMenu>
                            <FormControl>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between border-input data-[placeholder]:text-muted-foreground h-10 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
                                  disabled={performanceExpertisesLoading}
                                >
                                  {performanceExpertisesLoading
                                    ? 'Loading...'
                                    : field.value
                                      ? performanceExpertises.find(p => p.i_professional_expertise_id === field.value)?.v_expertise_name || 'Select performance expertise'
                                      : 'Select performance expertise'
                                  }
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                              </DropdownMenuTrigger>
                            </FormControl>
                            <DropdownMenuContent className="w-full min-w-[var(--radix-dropdown-menu-trigger-width)]">
                              {performanceExpertises.map((expertise) => (
                                <DropdownMenuItem
                                  key={expertise.i_professional_expertise_id}
                                  onClick={() => field.onChange(expertise.i_professional_expertise_id)}
                                >
                                  {formatEmploymentStatus(expertise.v_expertise_name)}
                                </DropdownMenuItem>
                              ))}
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
                    // rules={{ required: 'Driving License is required' }}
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
                    // rules={{ required: 'Skill Certification is required' }}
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
                    // rules={{ required: 'Birth Certificate is required' }}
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
                    // rules={{ required: 'Last Employer Experience Letter is required' }}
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
                      disabled={isSubmitting}
                      className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 rounded-[8px] py-[7px] px-[15px]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin h-4 w-4 mr-2" />
                          {isEditMode ? 'Updating...' : 'Adding...'}
                        </>
                      ) : (
                        isEditMode ? 'Update Employee' : 'Add Employee'
                      )}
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
