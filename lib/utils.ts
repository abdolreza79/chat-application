import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { differenceInYears } from 'date-fns';
import { ZodIssue } from 'zod/v3';
import { FieldValues, Path, UseFormSetError } from 'react-hook-form';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateAge(date: string) {
  return differenceInYears(new Date(), date);
}

export async function sleep() {
  return new Promise((resolve) => setTimeout(resolve, 5000));
}

export function handleFormServerError<TFileldValues extends FieldValues>(
  errorResponse: {
    error: string | ZodIssue[];
  },
  setError: UseFormSetError<TFileldValues>,
) {
  if (Array.isArray(errorResponse.error)) {
    errorResponse.error.forEach((err) => {
      const fieldName = err.path[0] as Path<TFileldValues>;
      setError(fieldName, { message: err.message });
    });
  } else {
    setError('root.ServerError', { message: errorResponse.error });
  }
}
