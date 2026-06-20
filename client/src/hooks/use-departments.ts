import { useQuery } from "@tanstack/react-query";
import { api, type Department } from "@shared/routes";

export function useDepartments() {
  return useQuery({
    queryKey: [api.departments.list.path],
    queryFn: async () => {
      const res = await fetch(api.departments.list.path);
      if (!res.ok) throw new Error("Failed to fetch departments");
      return await res.json() as Department[];
    },
  });
}

export function useDepartment(id: number) {
  return useQuery({
    queryKey: [api.departments.get.path, id],
    queryFn: async () => {
      // Manual URL construction since we don't have buildUrl helper in provided routes manifest
      // but standard practice is string replacement
      const url = api.departments.get.path.replace(':id', id.toString());
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch department");
      return await res.json() as Department;
    },
    enabled: !!id,
  });
}
