import {
  List,
  Container,
  Title,
  Card,
  Avatar,
  Badge,
  Text,
  Stack,
  Box,
  Button,
  Group,
} from "@mantine/core";

import { flattenInfiniteQueryResponse } from "@utils";

import { useGetUsersListInfiniteQuery, useInsertUserMutation } from "./api";
import UserInsert from './UserInsert'

const UsersListing = () => {
  const { data, refetch, fetchNextPage, hasNextPage } =
    useGetUsersListInfiniteQuery(undefined, {
      pollingInterval: 5_000
    });

  const [insertUser] = useInsertUserMutation();

  const users = flattenInfiniteQueryResponse(data);

  if (!users?.length) {
    return null;
  }

  return (
    <Container size="lg" py="xl">
      <Box
        mb="xl"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Title order={2} mb="xs">
          User List
        </Title>
        <Group style={{ display: "flex", alignItems: "flex-end" }}>
          <Button onClick={fetchNextPage} disabled={!hasNextPage}>
            Load next page
          </Button>
          <Button onClick={refetch}>Refetch</Button>
          <UserInsert onClick={(position) => insertUser({ index: position })} />
        </Group>
      </Box>
      <List style={{ maxHeight: "80vh", overflow: "auto" }}>
        <Stack>
          {users.map((user) => (
            <Card
              key={user.id}
              shadow="sm"
              padding="xs"
              radius="sm"
              withBorder
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexDirection: "row",
              }}
            >
              <Badge
                size="sm"
                color="gray"
                variant="light"
                style={{ flex: "0 0 60px" }}
              >
                ID: {user.id}
              </Badge>

              <Avatar size={24} radius="xl" color="blue">
                {user.firstName[0]}
              </Avatar>

              <Text size="xs" fw={500}>
                {user.firstName} {user.lastName}
              </Text>

              <Text size="xs" color="dimmed" style={{ marginLeft: "auto" }}>
                {new Date(user.createdAt).toLocaleDateString()}
              </Text>
            </Card>
          ))}
        </Stack>
      </List>
    </Container>
  );
};

export default UsersListing;
