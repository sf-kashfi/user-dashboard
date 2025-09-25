import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  deleteUserById,
  editUserById,
  fetchUserById,
  fetchUsers,
} from "./requests";
import { useDispatch } from "../redux/store";
import { addLog } from "../redux/slices/logsSlice";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id),
    enabled: !!id,
  });
};

export const useEditUser = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: Partial<User> }) =>
      editUserById(id, body),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      dispatch(
        addLog({
          type: "update",
          message: `User ${variables.id} updated`,
        })
      );
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: (id: number) => deleteUserById(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      dispatch(
        addLog({
          type: "delete",
          message: `User ${id} deleted`,
        })
      );
    },
  });
};
