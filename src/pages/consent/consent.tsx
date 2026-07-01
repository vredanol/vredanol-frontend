import { CONSENT } from '@/shared/const';
import { BackButton, GeneralLayout, PolicyDocument } from '@/shared/ui';

export const Consent = () => {
  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title px-7 text-2xl">
            Согласие на обработку персональных данных
          </h1>
          <BackButton />
        </>
      }>
      <PolicyDocument items={CONSENT} title="" />
    </GeneralLayout>
  );
};
