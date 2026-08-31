import { Outlet } from 'react-router-dom';
import AssistantWidget from '@/components/AssistantWidget';

export default function CommuterShell() {
  return (
    <>
      <div className="pb-24">
        <Outlet />
      </div>
      <AssistantWidget />
    </>
  );
}
