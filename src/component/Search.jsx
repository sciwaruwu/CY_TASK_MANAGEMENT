import { TextField } from "@mui/material";

const onValueChange = async (event, setVal = () => { }, additionalFunction = async () => { }) => {
    const { target: { value } } = event;

    setVal(value);

    await additionalFunction();
}

const Search = ({ tag = "", val = "", setVal = () => { }, additionalFunction = async () => { }, style = {} }) => {
    return (
        <TextField
            autoComplete="off"
            value={val}
            sx={style}
            variant="outlined"
            className="cy-search-component"
            label={tag}
            size="small"
            onChange={async (event) => await onValueChange(event, setVal, additionalFunction)}
        />
    )
}

export {
    Search
}