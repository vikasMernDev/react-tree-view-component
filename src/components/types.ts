export type TreeNode = {
  id: string;
  label: string;
  children?: TreeNode[];
  hasChildren?: boolean;
  isLoading?: boolean;
  isEditing?: boolean; 
  isNew?:boolean;
};

export const initialData: TreeNode[] = [
  { id: "1", label: "Level A", hasChildren: true },
  { id: "2", label: "Level B", hasChildren: true },
];
