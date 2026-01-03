const API_URL = 
  'https://fake-store-api.mock.beeceptor.com/api/products';
  // 'https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e';

export const fetchProductsApi = async () => {
  const requestOptions = {
    method: "GET",
    redirect: "follow"
  };
  const response = await fetch(API_URL, requestOptions);
  if (!response.ok) {
    console.log('Failed to fetch products');
  }
  return (
    console.log('products-> ',JSON.stringify(response)),
    response.json()
  );
};
