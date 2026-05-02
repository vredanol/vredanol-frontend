import type { RegisterInput } from '@/features/auth';
import {
  RHFAvatarPicker,
  RHFInput,
  RHFGenderPicker,
  RHFCheckbox,
  RHFDesesasesPicker,
} from '@/shared/ui';

export const RegisterMainStep = () => {
  return (
    <>
      <div className="flex justify-center">
        <RHFAvatarPicker<RegisterInput> name="avatar" label="Выбрать аватар" />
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
          degree="см"
          onlyNumbers
        />
        <RHFInput<RegisterInput>
          name="weight"
          label="Вес"
          placeholder="Укажите ваш вес"
          degree="кг"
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
          Я даю согласие на обработку персональных данных
        </span>
      </label>
    </>
  );
};
