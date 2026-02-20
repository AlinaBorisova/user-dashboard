export const loadJsonArray = async <T>(path: string): Promise<T> => {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Network response was not ok');
    
    return (await response.json()) as T;
  } catch (error) {
    console.log(error);
    throw new Response('Not Found', { status: 404 });
  }
};