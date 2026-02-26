// mockApi.ts
// import { TreeNode } from "./types";

import type { TreeNode } from "./types";

export const fetchChildren = (parentId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: `${parentId}-1`, label: "Node A", hasChildren: true },
        { id: `${parentId}-2`, label: "Node B" },
      ]);
    }, 800);
  });
};
