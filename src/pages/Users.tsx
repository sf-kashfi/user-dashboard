import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Container,
  Typography,
  CircularProgress,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDeleteUser, useEditUser, useUsers } from "../services/apiHooks";

export default function Users() {
  const { data: users, isLoading, isError } = useUsers();
  const editUserMutation = useEditUser();
  const deleteUserMutation = useDeleteUser();
  const navigate = useNavigate();

  if (isLoading) return <CircularProgress />;
  if (isError) return <div>Error loading users</div>;

  const handleEdit = async (id: number) => {
    editUserMutation.mutate({ id, body: { name: "Updated" } });
  };

  const handleDelete = async (id: number) => {
    deleteUserMutation.mutate(id);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Username</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users?.map((user: any) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.username}</TableCell>
              <TableCell>
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    onClick={() => navigate(`/users/${user.id}`)}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    color="primary"
                    onClick={() => handleEdit(user.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    color="error"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}
