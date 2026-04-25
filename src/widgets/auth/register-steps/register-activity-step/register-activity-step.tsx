import type { RegisterInput } from '@/features/auth';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { ACTIVITY_LABELS } from '@/shared/const';
import { Slider } from '@/shared/ui/kit';

export const RegisterActivityStep = () => {
  const { control } = useFormContext<RegisterInput>();

  const activityLevel = useWatch({ name: 'activityLevel', control });
  const gender = useWatch({ name: 'gender', control });

  const { title, description } = ACTIVITY_LABELS[activityLevel];

  return (
    <>
      <figure className="flex flex-col items-center">
        <img
          src={`/images/activity-levels/activity-${gender === 0 ? 'male' : 'female'}-${activityLevel}.png`}
          alt={`${title} физическая активность`}
          className="h-[258px] w-fit"
        />
        <figcaption>
          <h2 className="mt-4 text-center text-2xl font-semibold">{title}</h2>
          <p className="mt-5 text-center">{description}</p>
        </figcaption>
      </figure>

      <Controller<RegisterInput>
        name="activityLevel"
        control={control}
        render={({ field }) => (
          <div className="mx-2">
            <Slider
              className="mt-8"
              min={0}
              max={3}
              withMarks
              name={field.name}
              disabled={field.disabled}
              value={[(field.value ?? 0) as number]}
              onValueChange={(vals) => field.onChange(vals[0])}
            />
          </div>
        )}
      />
    </>
  );
};
