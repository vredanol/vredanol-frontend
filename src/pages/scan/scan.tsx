import { WebQrScanner } from '@/entities/scan';
import { GeneralLayout } from '@/shared/ui';
import { NavBar } from '@/widgets/nav-bar';

export const Scan = () => {
  return (
    <GeneralLayout className="pt-0" footer={<NavBar />} contentCn="px-0">
      <WebQrScanner
        onSuccess={(str) => console.log(str)}
        onError={(err) => console.error(err)}
      />
      <div className="px-4">
        <div className="card mt-8 rounded-b-[30px]!">Узнать о продукте</div>
      </div>
    </GeneralLayout>
  );
};
