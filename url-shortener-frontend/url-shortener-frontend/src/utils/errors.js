export function extractErrorMessage(error) {
  if (error.response?.data?.errors) {
    return Object.values(error.response.data.errors).join(' ');
  }
  return error.response?.data?.message || error.message || 'Something went wrong';
}
