import { BrowserRouter, Routes, Route } from "react-router";
import Config from "../../assets/js/config";
import PageLayout from "./PageLayout";

const PageRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                {
                    Config.Navigation.Page.map((nvg, key) => (
                        <Route key={key} path={nvg.Url} element={<PageLayout child={<nvg.Component title={nvg.Name} />} />} />
                    ))
                }
                {
                    Config.Navigation.User.map((nvg, key) => (
                        <Route key={key} path={nvg.Url} element={<PageLayout child={<nvg.Component title={nvg.Name} />} />} />
                    ))
                }
            </Routes>
        </BrowserRouter>
    )
}

export default PageRouter;
