export const likePost = async (postId: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 500));
  return { success: true };
};

export const addComment = async (postId: string, comment: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 1000));
  return { success: true, id: Math.random().toString() };
};

export const reportPost = async (postId: string, reason: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 800));
  return { success: true };
};
