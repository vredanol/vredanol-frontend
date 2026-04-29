import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  registerSchema,
  useRegisterMutation,
  type RegisterInput,
  type RegisterSchema,
} from '../api';
import { toast } from '@/shared/ui/kit';
import { useState } from 'react';
import { REGISTER_STEPS } from '../const';
import { useProductsCatalogQuery } from '@/entities/product';
import { useDebounce, useSteps } from '@/shared/hooks';
import { useNavigate, useSearch } from '@tanstack/react-router';

export const useRegister = () => {
  const methods = useForm<RegisterInput>({
    defaultValues: {
      nickname: 'asdsada',
      email: 'asdasda@ads.das',
      diseases: [],
      excludedProducts: [],
      password: 'sdadasdsdsaasdsad',
      activityLevel: 1,
      gender: 0,
      avatar: 0,
    },
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: false,
    shouldFocusError: true,
  });

  const [productSearchValue, setProductSearchValue] = useState<string>('');

  const onProductsSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setProductSearchValue(event.target.value);
  };

  const debouncedProductSearch = useDebounce(productSearchValue, 500);

  const productsCatalogQuery = useProductsCatalogQuery({
    name: debouncedProductSearch,
  });

  const { mutateAsync, isPending } = useRegisterMutation();

  const { step = 0 } = useSearch({ from: '/_auth/register' });

  const navigate = useNavigate();

  const { nextStep, prevStep, isLastStep } = useSteps({
    current: step,
    max: REGISTER_STEPS.length - 1,
    onChange: (newStep) => {
      navigate({
        to: '/register',
        search: (prev) => ({ ...prev, step: newStep }),
        replace: true,
      });
    },
  });

  const currentStep = REGISTER_STEPS[step];

  const handleNextStep = async () => {
    const isStepValid = await methods.trigger(currentStep.fields);

    if (isStepValid) {
      nextStep();
    }
  };

  const onSubmit = async (data: RegisterSchema) => {
    try {
      await mutateAsync({
        ...data,
        birthdate: new Date(data.birthdate).toISOString(),
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при регистрации'
      );
    }
  };

  const onError = (errors: FieldErrors<RegisterInput>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  return {
    methods,
    onSubmit,
    onError,
    isPending,
    step: currentStep,
    isLastStep,
    prevStep,
    nextStep: handleNextStep,
    onProductsSearch,
    productsCatalogQuery,
  };
};
