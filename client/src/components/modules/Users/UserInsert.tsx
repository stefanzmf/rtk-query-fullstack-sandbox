import { useCallback, useState } from 'react';

import { Button, NumberInput, Box } from '@mantine/core';

type UserInsertProps = {
  onClick: (position: number) => void
}

const UserInsert = ({
  onClick,
}: UserInsertProps) => {
  const [index, setIndex] = useState<number | string>('')
  const handleUserInsert = useCallback(() => {
    const position = typeof index === 'string' ? parseInt(index, 10) : index
    onClick(position)

    setIndex('')
  }, [onClick, index])

  return (
    <Box style={{ display: "flex", alignItems: "flex-end" }}>
      <NumberInput value={index} onChange={(value) => setIndex(value)} label="Insert user at position" placeholder="Index" />
      <Button onClick={handleUserInsert} variant="filled" ml="xs">
        +
      </Button>
    </Box>
  );
}

export default UserInsert
