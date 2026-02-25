'use client';

import { updateUserProfile } from '@/actions/users-actions';
import { Profile } from '@/app/generated/prisma/client';
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupTextarea } from '@/components/ui/input-group';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  profileUserSchema,
  ProfileUserSchema
} from '@/lib/schemas/profile-user-schema';
import { handleFormServerError } from '@/lib/utils';
import { Loader } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '../ui/button';
import { zodResolver } from '@hookform/resolvers/zod';

const genders = [
  {
    id: 'male',
    title: 'Male',
  },
  {
    id: 'female',
    title: 'Female',
  },
  {
    id: 'other',
    title: 'Other',
  },
] as const;

export default function EditProfileForm({ profile }: { profile?: Profile }) {
  const router = useRouter();
  const {
    register,
    reset,
    setError,
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<ProfileUserSchema>({
    resolver: zodResolver(profileUserSchema),
    mode: 'onTouched',
    defaultValues: {
      city: profile?.city || '',
      country: profile?.country || '',
      description: profile?.description || '',
      gender: (profile?.gender as 'Male' | 'Female' | 'Other') || 'Other',
      dateOfBirth: profile?.dateOfBirth
        ? profile.dateOfBirth.toString()
        : new Date().toISOString(),
    },
  });

  async function onSubmit(data: ProfileUserSchema) {
    console.log(data);
    const result = await updateUserProfile(data);
    if (result.status === 'success') {
    // update session
    // const newSession = {
    //   ...session,
    //   user: { ...session!.user, name: data.name },
    // };
    // await update(newSession);
    // notify user
    toast.success('Member update Profile successfully!');
    router.refresh();
    } else if (result.status === 'error') {
      handleFormServerError(result, setError);
    }
  }
  return (
    <form
      id='form-rhf-demo'
      onSubmit={handleSubmit(onSubmit)}
      className='flex flex-col justify-between grow gap-3'
    >
      <FieldGroup>
        <div className='flex flex-col gap-3 my-3'>
          <Controller
            name='gender'
            control={control}
            render={({ field, fieldState }) => (
              <FieldSet data-invalid={fieldState.invalid}>
                <FieldLegend>Gender</FieldLegend>
                <RadioGroup
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                  aria-invalid={fieldState.invalid}
                  className='w-fit flex items-center gap-3'
                  defaultValue={genders[0].id}
                >
                  {genders.map((gender) => (
                    <FieldLabel
                      key={gender.id}
                      htmlFor={`form-rhf-radiogroup-${gender.id}`}
                    >
                      <Field
                        orientation='horizontal'
                        data-invalid={fieldState.invalid}
                      >
                        <FieldContent>
                          <FieldTitle>{gender.title}</FieldTitle>
                        </FieldContent>
                        <RadioGroupItem
                          value={gender.id}
                          id={`form-rhf-radiogroup-${gender.id}`}
                          aria-invalid={fieldState.invalid}
                        />
                      </Field>
                    </FieldLabel>
                  ))}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </FieldSet>
            )}
          />
          <Controller
            name='dateOfBirth'
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor='dateOfBirth'>Date of Birth</FieldLabel>
                <Input
                  {...field}
                  id='dateOfBirth'
                  type='date'
                  aria-invalid={fieldState.invalid}
                  placeholder='Please enter your date of birth.'
                  className='p-3 max-w-32'
                  // autoComplete='off'
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
      </FieldGroup>

      <div className='flex items-center gap-3'>
        <Controller
          name='city'
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor='city'>City</FieldLabel>
              <Input
                {...field}
                id='city'
                type='text'
                aria-invalid={fieldState.invalid}
                placeholder='Please enter your city.'
                // autoComplete='off'
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name='country'
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor='country'>Country</FieldLabel>
              <InputGroup>
                <Input
                  {...field}
                  id='country'
                  type='text'
                  placeholder='Please enter your country.'
                  aria-invalid={fieldState.invalid}
                  autoComplete='off'
                />
              </InputGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
      <Controller
        name='description'
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor='description'>Description</FieldLabel>
            <InputGroup>
              <InputGroupTextarea
                {...field}
                id='description'
                placeholder='Please enter your description.'
                rows={6}
                className='min-h-24 resize-none'
                aria-invalid={fieldState.invalid}
              />
            </InputGroup>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      {errors.root?.ServerError && (
        <FieldError
          errors={[errors.root.ServerError]}
          className='mt-4 text-center bg-red-200 text-red-500 rounded-md p-2 text-sm'
        />
      )}
      <Button
        type='submit'
        className='mt-8 mb-3 disabled:bg-gray-400 ml-auto bg-purple-500'
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? (
          <div className='flex items-center justify-center '>
            <Loader className='size-4 animate-spin' />
            <span className='ml-2'>Updating...</span>
          </div>
        ) : (
          'Update Profile'
        )}
      </Button>
    </form>
  );
}
