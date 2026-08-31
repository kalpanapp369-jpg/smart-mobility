import { ROUTES } from '@/constants/routes';
import TripDetailView from '@/components/TripDetailView';

export default function TripDetailPage() {
  return <TripDetailView backTo={ROUTES.COMMUTER} backLabel="Back to home" />;
}
