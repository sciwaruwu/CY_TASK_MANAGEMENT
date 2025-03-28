import { FML, FCL } from "../../component/Layout";
import { PageHeader, Title, SubTitle } from "../../component/Font";
import Config from "../../assets/js/config";

const PageTitle = () => {
    return (
        <FML
            bc="white"
            child={
                <FCL
                    jc="start"
                    style={{ borderBottom: "1px solid " + Config.Color.Border }}
                    child={
                        <>
                            <PageHeader
                                className="hidden md:block"
                                style={{ marginLeft: 20, marginTop: 1 }}
                                child={Config.Account.Name + " - " + Config.Navigation.Page.concat(Config.Navigation.User).filter((nvg) => nvg.Url == Config.Navigation.Pathname)[0].Name}
                            />
                            <PageHeader
                                className="md:hidden"
                                style={{ marginLeft: 20, marginTop: 1, fontSize: 20 }}
                                child={Config.Account.Name + " - " + Config.Navigation.Page.concat(Config.Navigation.User).filter((nvg) => nvg.Url == Config.Navigation.Pathname)[0].Name}
                            />
                        </>
                    }
                />
            }
        />
    )
}

export default PageTitle;