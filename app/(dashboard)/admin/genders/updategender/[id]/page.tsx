'use client';

import AddGenderPage from '../../addgender/page'; // path to your AddGenderPage
import { useParams } from 'next/navigation';

export default function UpdateGenderDynamicPage() {
  const params = useParams();
  const id = params.id as string;

  return <AddGenderPage forceEditMode={true} genderId={id} />;
}
