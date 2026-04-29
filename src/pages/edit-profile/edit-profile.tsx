import {
  BackButton,
  GeneralLayout,
  RHFDesesasesPicker,
  RHFInput,
  RHFSelectPopover,
  RHFAvatarPicker,
} from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@tanstack/react-router';
import { FormProvider, useForm, type FieldErrors } from 'react-hook-form';
import {
  useMeQuery,
  meChangeInfoSchema,
  useMeChangeInfoQuery,
  type MeChangeInfoRequest,
  type User,
} from '@/entities/user';
import { ACTIVITY_LABELS, GENDERS } from '@/shared/const';
import { useEffect, useState } from 'react';

export const EditProfile = () => {
  const { data: me } = useMeQuery();
  const [firstMe, setFirstMe] = useState<User | undefined>(undefined);

  useEffect(() => {
    if (!firstMe) setFirstMe(me);
  }, [me]);

  const methods = useForm<MeChangeInfoRequest>({
    values: firstMe && {
      nickname: firstMe.nickname,
      birthdate: new Date(firstMe.birthdate).toISOString().split('T')[0],
      diseases: firstMe.diseases,
      height: firstMe.height,
      weight: firstMe.weight,
      activityLevel: firstMe.activityLevel,
      gender: firstMe.gender,
      avatar: firstMe.avatar,
    },
    resolver: zodResolver(meChangeInfoSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: false,
    shouldFocusError: true,
  });

  const { handleSubmit } = methods;

  const { mutateAsync, isPending: isMutating } = useMeChangeInfoQuery();

  const onSubmit = async (data: MeChangeInfoRequest) => {
    try {
      await mutateAsync({
        ...data,
        birthdate: new Date(data.birthdate).toISOString(),
      });
      toast.success('Данные успешно изменены', {
        position: 'bottom',
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при изменении данных'
      );
    }
  };

  const onError = (errors: FieldErrors<MeChangeInfoRequest>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  const isDisabled = !firstMe || isMutating;

  return (
    <FormProvider {...methods}>
      <GeneralLayout
        as="form"
        onSubmit={handleSubmit(onSubmit, onError)}
        header={
          <>
            <h1 className="title">Профиль</h1>
            <BackButton />
          </>
        }
        footer={
          <div className="flex flex-col gap-4">
            <Button
              loading={isMutating}
              disabled={isDisabled}
              variant="primary"
              type="submit">
              Сохранить изменения
            </Button>
            <Button variant="black" asChild>
              <Link to="/profile/change-password">Изменить пароль</Link>
            </Button>
          </div>
        }>
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <RHFAvatarPicker<MeChangeInfoRequest>
              name="avatar"
              className="size-30"
              disabled={isDisabled}
            />
            <RHFInput<MeChangeInfoRequest>
              name="nickname"
              label="Имя"
              placeholder="Ваше имя или никнейм"
              disabled={isDisabled}
            />
          </div>

          <div className="flex flex-col gap-4.5">
            <RHFInput<MeChangeInfoRequest>
              name="birthdate"
              label="Дата рождения"
              type="date"
              disabled={isDisabled}
            />
            <RHFInput<MeChangeInfoRequest>
              name="height"
              label="Рост"
              placeholder="Введите ваш рост"
              degree="см"
              onlyNumbers
              disabled={isDisabled}
            />
            <RHFInput<MeChangeInfoRequest>
              name="weight"
              label="Вес"
              placeholder="Укажите ваш вес"
              degree="кг"
              onlyNumbers
              disabled={isDisabled}
            />
          </div>

          <RHFSelectPopover<MeChangeInfoRequest, number>
            name="gender"
            label="Пол"
            options={GENDERS.map((gender, index) => ({
              value: index,
              label: gender,
            }))}
            disabled={isDisabled}
          />

          <RHFSelectPopover<MeChangeInfoRequest, number>
            name="activityLevel"
            label="Физическая активность"
            options={ACTIVITY_LABELS.map((item, index) => ({
              value: index,
              label: item.title,
            }))}
            disabled={isDisabled}
          />

          <div>
            <div className="mb-2 text-xl font-semibold">Список заболеваний</div>
            <RHFDesesasesPicker<MeChangeInfoRequest>
              name="diseases"
              disabled={isDisabled}
            />
          </div>

          {/* //! TODO: пол, активность, заболев. заболев в регистер еще */}
        </div>
      </GeneralLayout>
    </FormProvider>
  );
};
