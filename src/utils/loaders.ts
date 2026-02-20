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


export async function updateUserElem(path: string, userId: number, newName: string) {
  const response = await fetch(`${path}${userId}`, {
    method: 'PATCH',
    body: JSON.stringify({
      name: newName,
    }),
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  });

  if (!response.ok) throw new Error("Error update data");
  
  return await response.json();
};