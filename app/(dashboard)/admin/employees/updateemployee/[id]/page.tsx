/**
 * Update Employee Page - Dynamic Route
 */

'use client';

import AddEmployeePage from '../../addemployee/page';
import { useParams } from 'next/navigation';

export default function UpdateEmployeeDynamicPage() {
  const params = useParams();
  const id = params.id as string;

  // We'll modify the AddEmployeePage to accept props for forcing edit mode
  return <AddEmployeePage forceEditMode={true} employeeId={id} />;
}
