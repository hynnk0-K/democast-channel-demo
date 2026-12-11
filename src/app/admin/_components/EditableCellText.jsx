import { useState } from "react";

import { Box, IconButton, TextField, Typography } from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

export default function EditableCellText({ value, rowId, editableRowId, setEditableRowId, onUpdate }) {
  const isEditing = editableRowId === rowId;
  const [editedValue, setEditedValue] = useState(value);

  const commitChange = () => {
    setEditableRowId(null);
    if (editedValue !== value) {
      onUpdate(editedValue);
    }
  };
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center" // 수평 가운데 정렬
      gap={1}
      width="100%"
      height="100%" // 높이 기준 가운데 정렬도 보장
    >
      {isEditing ? (
        <TextField
          variant="standard"
          fullWidth
          value={editedValue}
          onChange={e => setEditedValue(e.target.value)}
          onBlur={() => {
            setEditableRowId(null);
            if (editedValue !== value) {
              onUpdate(editedValue);
            }
          }}
          autoFocus
          inputProps={{
            style: {
              textAlign: "center" // 입력 중일 때 가운데 정렬
            }
          }}
          onKeyDown={e => {
            if (e.key === "Enter") {
              e.preventDefault(); // 줄바꿈 / form submit 방지
              commitChange();
            }
            if (e.key === "Escape") {
              setEditableRowId(null);
              setEditedValue(value); // 변경 취소
            }
          }}
        />
      ) : (
        <>
          <Typography
            sx={theme => ({
              ...theme.typography.adminGridRow,
              color: "hsla(0, 0%, 20%, 1)",
              flex: 1,
              textAlign: "center" // 표시될 때 가운데 정렬
            })}
          >
            {value}
          </Typography>
          <IconButton size="small">
            <EditIcon
              fontSize="small"
              onClick={() => {
                setEditableRowId(rowId);
                setEditedValue(value);
              }}
            />
          </IconButton>
        </>
      )}
    </Box>
  );
}
