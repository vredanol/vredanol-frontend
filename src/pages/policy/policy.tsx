import { POLICY } from '@/shared/const';
import { BackButton, GeneralLayout, PolicyDocument } from '@/shared/ui';

export const Policy = () => {
  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title px-7 text-2xl">
            Политика обработки персональных данных
          </h1>
          <BackButton />
        </>
      }>
      <PolicyDocument items={POLICY} title="(Политика конфиденциальности)" />
    </GeneralLayout>
  );
};
