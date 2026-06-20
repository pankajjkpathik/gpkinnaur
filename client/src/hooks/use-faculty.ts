import { useQuery } from "@tanstack/react-query";
import { api, type Faculty } from "@shared/routes";

export function useFaculty(departmentId?: string) {
  return useQuery({
    queryKey: [api.faculty.list.path, departmentId],
    queryFn: async () => {
      const url = new URL(api.faculty.list.path, window.location.origin);
      if (departmentId) {
        url.searchParams.append("departmentId", departmentId);
      }
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch faculty");
      return await res.json() as Faculty[];
    },
  });
}
