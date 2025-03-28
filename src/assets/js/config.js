import { 
    BellIcon, XMarkIcon, Bars3Icon, FolderPlusIcon, ChevronLeftIcon, ChevronRightIcon, UserGroupIcon, UserIcon, FireIcon, ClockIcon, CheckBadgeIcon, MagnifyingGlassIcon,
    ChartBarIcon, FolderOpenIcon, CalendarDaysIcon, DocumentChartBarIcon, Cog6ToothIcon, ArrowLeftStartOnRectangleIcon 
} from "@heroicons/react/16/solid";
import Dashboard from "../../view/Dashboard/Dashboard";
import Projects from "../../view/Projects/Projects";

const Config = {
    Logo: {
        1: "src\\assets\\images\\CY_LOGO.png"
    },
    Color: {
        Main: "#00518B",
        Border: "rgba(0, 0, 0, 0.12)",
        Grey: "rgba(78, 78, 78, 0.82)",
        Green: "rgb(12, 170, 26)",
        Red: "rgb(212, 14, 14)",
    },
    Icon: {
        Bar: Bars3Icon,
        Close: XMarkIcon,
        Notification: BellIcon,
        NextPage: ChevronRightIcon,
        PreviousPage: ChevronLeftIcon,
        Group: UserGroupIcon,
        User: UserIcon,
        Active: FireIcon,
        Pending: ClockIcon,
        Success: CheckBadgeIcon,
        Search: MagnifyingGlassIcon,
        Chart: ChartBarIcon,
        Project: FolderOpenIcon,
        Calendar: CalendarDaysIcon,
        Document: DocumentChartBarIcon,
        Setting: Cog6ToothIcon,
        LogOut: ArrowLeftStartOnRectangleIcon,
        Add: {
            Project: FolderPlusIcon
        }
    },
    Navigation: {
        Page: [
            { Name: 'Dashboard', Url: '/', Component: Dashboard, Icon: ChartBarIcon },
            { Name: 'Projects', Url: '/Projects', Component: Projects, Icon: FolderOpenIcon },
            { Name: 'Teams', Url: '/Teams', Component: Dashboard, Icon: UserGroupIcon },
            { Name: 'Calendar', Url: '/Calendar', Component: Dashboard, Icon: CalendarDaysIcon },
            { Name: 'Reports', Url: '/Reports', Component: Dashboard, Icon: DocumentChartBarIcon }
        ],
        User: [
            { Name: 'Profile', Url: '/Profile', Component: Dashboard, Icon: UserIcon },
            { Name: 'Settings', Url: '/Settings', Component: Dashboard, Icon: Cog6ToothIcon },
            { Name: 'Log Out', Url: '/LogOut', Component: Dashboard, Icon: ArrowLeftStartOnRectangleIcon }
        ],
        Pathname: null
    },
    Account: {
        Email: "test@gmail.com",
        Name: "PT. Test",
        Username: "test",
        Photo: ""
    },
    Paging: {
        DefaultPerPage: 10
    }
}

export default Config;