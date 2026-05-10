import { GeneralLayout } from '@/shared/ui';
import { HealthTips } from '@/widgets/health';
import { NavBar } from '@/widgets/nav-bar';
import { getRouteApi } from '@tanstack/react-router';

const routeApi = getRouteApi('/');

export const Analytics = () => {
  return (
    <GeneralLayout
      footer={<NavBar />}
      header={<h1 className="title">Аналитика</h1>}>
      <HealthTips />
    </GeneralLayout>
  );
};
