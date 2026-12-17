import {Button, Stack} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
function ButtonTest()
{
  return(
    <div>
        <h2>Material UI Button Test</h2>

        <Stack
            direction={{xs: "column", sm: "row"}}
            spacing={2}
            justifyContent="center"
            alignItems="center"
        >
            <Button
                variant="contained"
                color="error"
                startIcon={<DeleteIcon />}
            >
                Delete
            </Button>

            <Button
                variant="contained"
                color="success"
                endIcon={<SendIcon />}
            >
                Submit
            </Button>

            <Button
                variant="outlined"
                disabled
            >
                Disabled
            </Button>
        </Stack>
    </div>
  );
}
export default ButtonTest;