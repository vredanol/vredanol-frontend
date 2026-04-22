import { BackButton, GeneralLayout, SearchInput } from '@/shared/ui';
import {
  REGISTER_STEPS,
  useRegister,
  RegisterActivityStep,
  RegisterExcludedProductsStep,
  RegisterMainStep,
} from '@/features/auth';
import { FormProvider } from 'react-hook-form';
import { Link } from '@tanstack/react-router';
import { Button } from '@/shared/ui/kit';
import { Loader2 } from 'lucide-react';

export const Register = () => {
  const {
    step,
    methods,
    isPending,
    isLastStep,
    prevStep,
    nextStep,
    onSubmit,
    onError,
    onProductsSearch,
    productsCatalogQuery,
  } = useRegister();
  const { handleSubmit } = methods;

  const { title, description } = step;

  const {
    isFetching: isProductsFetching,
    isLoading: isProductsLoading,
    data: products,
  } = productsCatalogQuery;

  return (
    <FormProvider {...methods}>
      <GeneralLayout<'form'>
        as="form"
        onSubmit={handleSubmit(onSubmit, onError)}
        className="overflow-hidden"
        header={
          <div>
            <h1 className="title">{title}</h1>
            {description && (
              <p className="mt-2 text-xl leading-tight">{description}</p>
            )}
            {step.key === 'ACTIVITY' && <BackButton onClick={prevStep} />}
            {step.key === 'EXCLUDE_PRODUCTS' && (
              <SearchInput
                onChange={onProductsSearch}
                filtersSlot={
                  isProductsFetching && (
                    <Loader2 className="size-6 animate-spin" />
                  )
                }
              />
            )}
          </div>
        }
        footer={
          <div className="flex flex-col gap-4">
            {isLastStep && (
              <Button type="submit" loading={isPending}>
                Зарегистрироваться
              </Button>
            )}
            {!isLastStep && (
              <Button type="button" onClick={nextStep}>
                Продолжить
              </Button>
            )}
            {step.order === 0 && (
              <Button asChild variant="black">
                <Link to="/login">У меня есть аккаунт</Link>
              </Button>
            )}
          </div>
        }>
        {step.key === 'MAIN' && <RegisterMainStep />}
        {step.key === 'ACTIVITY' && <RegisterActivityStep />}
        {step.key === 'EXCLUDE_PRODUCTS' && (
          <RegisterExcludedProductsStep
            products={products}
            isLoading={isProductsLoading}
            className="mb-5"
          />
        )}
      </GeneralLayout>
    </FormProvider>
  );
};
