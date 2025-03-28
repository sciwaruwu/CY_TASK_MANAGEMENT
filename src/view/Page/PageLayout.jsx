import { useLocation } from 'react-router'
import Navbar from "../Navigation/Navbar";
import { FCL, FML } from "../../component/Layout";
import PageContent from './PageContent';
import Config from '../../assets/js/config';

const PageLayout = ({ child }) => {
    const location = useLocation();

    Config.Navigation.Pathname = location.pathname;

    return (
        <FML
            fd="column"
            child={
                <>
                    <div style={{ width: "100%", height: 60, margin: 0, position: "fixed", zIndex:100 }}>
                        <Navbar />
                    </div>                    
                    <div style={{ width: "100%", height: "calc(100% - 60px)", margin: 0, marginTop: 60 }}>
                        <PageContent child={child} />
                    </div>
                </>
            }
        />
    )
}

export default PageLayout;
