import Config from "../assets/js/config";
import { Button } from "@mui/material";

const onClickButton = async (onClick = async () => { }) => {
    await onClick();
}

const SearchButton = ({ tag = "", style = {}, onClick = async () => { } }) => {
    return (
        <Button
            variant="contained"
            className="cy-search-button-component"
            size="small"
            sx={style}
            onClick={async () => await onClickButton(onClick)}
        >
            <Config.Icon.Search className="size-6 mr-2" />
            {tag}
        </Button>
    )
}

const AddButton = ({ tag = "", style = {}, Icon = null, onClick = async () => { } }) => {
    return (
        <Button
            variant="contained"
            className="cy-add-button-component"
            size="small"
            sx={style}
            onClick={async () => await onClickButton(onClick)}
        >
            {Icon != null ? <Icon className="size-6 mr-2" /> : <></>}
            {tag}
        </Button>
    )
}

export {
    SearchButton, AddButton
}