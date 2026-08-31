export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function getErrorMessage(error, fallback = 'Something went wrong') {
  return (
    error?.response?.data?.message ||
    error?.message ||
    fallback
  );
}
