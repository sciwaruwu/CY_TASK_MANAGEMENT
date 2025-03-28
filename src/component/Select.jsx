import { useEffect, useState } from "react";
import Config from "../assets/js/config";
import { FormControl, InputLabel, Select, OutlinedInput, MenuItem, Checkbox } from "@mui/material";
import { Text } from "./Font";

const onMultipleSelectChange = async (event, child, item = [], valueExpr, isUseAll = 0, setVal = () => { }, additionalFunction = async () => { }) => {
    let selected = event.target.value;
    const { props } = child;

    if (isUseAll) {
        if (props.value == -1 && selected.includes(-1)) {
            selected = [];

            item.map((itm) => selected.push(itm[valueExpr]));
        }
        else if (props.value == -1 && !selected.includes(-1)) {
            selected = [];
        }
        else if (props.value != -1 && selected.includes(-1)) {
            selected = selected.filter((slt) => slt != -1);
        }
        else if (props.value != -1 && selected.length == (item.length - 1)) {
            selected = [];

            item.map((itm) => selected.push(itm[valueExpr]));
        }
    }

    setVal(selected);

    await additionalFunction();
}

const renderMulitpleSelectValue = (selected, item, valueExpr, displayExpr) => {
    let val = "All";

    if (!selected.includes(-1)) {
        val = "";

        item.map((itm) => {
            if (selected.includes(itm[valueExpr])) {
                val = val == "" ? (itm[displayExpr] + ", ") : (val + itm[displayExpr] + ", ");
            }
        })

        if (val.length > 0) val = val.substring(0, val.length - 2);
    }

    return val;
}

const sortingSelectItems = (item = [], valueExpr, displayExpr, sortingExpr, isUseAll = 0) => {
    let array = [];

    if (item.length > 0) {
        array = item.sort((a, b) => (a[sortingExpr] > b[sortingExpr]) ? 1 : ((b[sortingExpr] > a[sortingExpr]) ? -1 : 0));

        if (isUseAll && array.filter((itm) => itm[valueExpr] == -1).length == 0) {
            array = [
                { [displayExpr]: "All", [valueExpr]: -1 },
                ...item.sort((a, b) => (a[sortingExpr] > b[sortingExpr]) ? 1 : ((b[sortingExpr] > a[sortingExpr]) ? -1 : 0))
            ]
        }
    }

    return array;
}

const setDefaultValueMultipleSelect = (item, valueExpr, isUseAll) => {
    let array = [];

    if (isUseAll) {
        array = [-1];
        item.map((itm) => { array.push(itm[valueExpr]) });
    }
    else {
        item.map((itm) => { array.push(itm[valueExpr]) });
    }

    return array;
}

const MultipleSelect = ({ item = [], setItem = () => { }, val = [], setVal = () => { }, onChange = async () => { }, tag = "", valueExpr = "", displayExpr = "", sortingExpr = "", style = {} }) => {
    const isUseAll = item.length > 1;

    useEffect(() => {
        if (sortingExpr == "") sortingExpr = displayExpr;

        setItem(sortingSelectItems(item, valueExpr, displayExpr, sortingExpr, isUseAll));

        setVal(setDefaultValueMultipleSelect(item, valueExpr, isUseAll));
    }, []);

    return (
        <FormControl sx={style} size='small' className="cy-multiple-form-select-component">
            <InputLabel><Text child={tag} /></InputLabel>
            <Select
                multiple
                value={val}
                onChange={async (event, child) => await onMultipleSelectChange(event, child, item, valueExpr, isUseAll, setVal, onChange)}
                input={<OutlinedInput label={<Text child={tag} />} />}
                renderValue={(selected) => renderMulitpleSelectValue(selected, item, valueExpr, displayExpr)}
                MenuProps={{
                    PaperProps: {
                        style: {
                            maxHeight: 290,
                        },
                    }
                }}
            >
                {
                    item.map((itm, key) => (
                        <MenuItem key={key} value={itm[valueExpr]}>
                            <Checkbox checked={val.includes(itm[valueExpr])} style={{ color: Config.Color.Main }} />
                            <Text child={itm[displayExpr]} />
                        </MenuItem>
                    ))
                }
            </Select>
        </FormControl>
    )
}

export {
    MultipleSelect
}