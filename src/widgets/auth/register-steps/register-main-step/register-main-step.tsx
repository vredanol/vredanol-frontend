import type { RegisterInput } from '@/features/auth';
import {
  RHFAvatarPicker,
  RHFInput,
  RHFGenderPicker,
  RHFCheckbox,
  RHFDesesasesPicker,
} from '@/shared/ui';
import { Link } from '@tanstack/react-router';

export const RegisterMainStep = () => {
  return (
    <>
      <div className="flex justify-center">
        <RHFAvatarPicker<RegisterInput>
          name="avatar"
          label="Выбрать аватар"
          className="size-32"
        />
      </div>
      <div className="mt-7 flex flex-col gap-4.5">
        <RHFInput<RegisterInput>
          name="nickname"
          label="Имя"
          placeholder="Введите ваше имя или никнейм"
        />
        <RHFInput<RegisterInput>
          name="email"
          label="Почта"
          placeholder="Введите почту"
        />
        <RHFInput<RegisterInput>
          name="password"
          label="Пароль"
          placeholder="Придумайте пароль"
          type="password"
        />
        <RHFInput<RegisterInput>
          name="birthdate"
          label="Дата рождения"
          type="date"
        />
        <RHFInput<RegisterInput>
          name="height"
          label="Рост"
          placeholder="Введите ваш рост"
          unit="см"
          onlyNumbers
        />
        <RHFInput<RegisterInput>
          name="weight"
          label="Вес"
          placeholder="Укажите ваш вес"
          unit="кг"
          onlyNumbers
        />
        <div>
          <div className="mb-2 text-xl font-semibold">Список заболеваний</div>
          <RHFDesesasesPicker<RegisterInput> name="diseases" />
        </div>
      </div>
      <RHFGenderPicker<RegisterInput> name="gender" className="mt-10" />
      <label className="mt-4 flex cursor-pointer items-center gap-2.5">
        <RHFCheckbox<RegisterInput> name="policy" />
        <span className="text-sm">
          Я&nbsp;даю{' '}
          <Link
            to="/consent"
            className="text-primary underline-offset-2 transition-colors hover:underline">
            согласие на&nbsp;обработку моих персональных&nbsp;данных
          </Link>{' '}
          в&nbsp;целях регистрации и&nbsp;обеспечения работы сервиса
          и&nbsp;подтверждаю, что ознакомлен(а) с&nbsp;
          <Link
            to="/policy"
            className="text-primary underline-offset-2 transition-colors hover:underline">
            политикой&nbsp;конфиденциальности
          </Link>
        </span>
      </label>
    </>
  );
};
