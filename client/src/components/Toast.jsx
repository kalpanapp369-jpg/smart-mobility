import { Toaster } from 'react-hot-toast';

export default function Toast() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        className:
          '!rounded-2xl !border !border-neutral-200 !bg-white !px-4 !py-3 !text-sm !text-neutral-800 !shadow-medium',
        success: {
          iconTheme: { primary: '#16a34a', secondary: '#f0fdf4' },
        },
        error: {
          iconTheme: { primary: '#dc2626', secondary: '#fef2f2' },
        },
      }}
    />
  );
}
