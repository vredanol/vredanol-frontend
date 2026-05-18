import { useNavigate, getRouteApi } from '@tanstack/react-router';
import { TabItems } from '@/shared/ui';

const routeApi = getRouteApi('/_protected/history/');

export const HistoryTabItems = () => {
  const navigate = useNavigate({ from: '/history/' });
  const { tab } = routeApi.useSearch();

  return (
    <TabItems
      className="my-5"
      items={[
        { key: 'products', label: 'Продукты' },
        { key: 'scans', label: 'Сканирования' },
      ]}
      activeTabKey={tab}
      onTabChange={(key) => navigate({ search: { tab: key }, replace: true })}
    />
  );
};
