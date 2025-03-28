import { FML, FCL } from "../../component/Layout"
import { Divider } from "@mui/material";
import PageTitle from "./PageTitle";

const PageContent = ({ child }) => {
    return (
        <FML
            fd="column"
            child={
                <>
                    <div style={{ width: "100%", height: 60, margin: 0, position: "fixed", zIndex:99 }}>
                        <FCL height={60} child={<PageTitle />} />
                    </div>

                    <div style={{ width: "100%", margin: 0, marginTop: 60, height: "100%" }}>
                        <FCL child={child} />
                    </div>
                </>
            }
        />
    )
}

export default PageContent;