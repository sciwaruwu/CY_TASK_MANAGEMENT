import * as React from 'react';
import Config from "../../assets/js/config";
import { FCL, FML } from "../../component/Layout";
import { Title, Text, SubTitle } from "../../component/Font";
import { MultipleSelect } from '../../component/Select';
import { Search } from '../../component/Search';
import { SearchButton, AddButton } from '../../component/Button';

const CreateProjectStatusComponent = (data) => {
    let color = null;
    let backgroundColor = null;
    let Icon = null;

    switch (data.Status.toLowerCase()) {
        case "active":
            color = "white";
            backgroundColor = Config.Color.Green;
            Icon = Config.Icon.Active;
            break;
        case "closed":
            color = "white";
            backgroundColor = Config.Color.Red;
            Icon = Config.Icon.Close;
            break;
        case "hold":
            color = "white";
            backgroundColor = Config.Color.Grey;
            Icon = Config.Icon.Pending;
            break;
        case "done":
            color = "white";
            backgroundColor = Config.Color.Main;
            Icon = Config.Icon.Success;
            break;
    }

    return (
        <>
            <div className="flex px-2 py-1 rounded hidden sm:flex" style={{ backgroundColor: backgroundColor }}>
                <Icon className="size-5" style={{ color: color }} />
                <SubTitle child={data.Status.toUpperCase()} style={{ color: color, width: 55, textAlign: "center" }} />
            </div>
            <div className="sm:hidden flex px-2 py-1 rounded" style={{ backgroundColor: backgroundColor }}>
                <Icon className="size-5" style={{ color: color }} />
            </div>
        </>
    )
}

const OnClickApplyButton = (parameter, setProject) => {
    let data = [
        {
            Name: "X1",
            User: "A",
            Department: "System Development",
            DepartmentIndex: 0,
            Status: "Active",
            StatusIndex: 1
        },
        {
            Name: "Y1",
            User: "B",
            Department: "BI",
            DepartmentIndex: 1,
            Status: "Closed",
            StatusIndex: 0
        },
        {
            Name: "Z1",
            User: "C",
            Department: "Infra",
            DepartmentIndex: 2,
            Status: "Hold",
            StatusIndex: 2
        },
        {
            Name: "X2",
            User: "A",
            Department: "System Development",
            DepartmentIndex: 1,
            Status: "Done",
            StatusIndex: 3
        },
        {
            Name: "Z2",
            User: "B",
            Department: "Infra",
            DepartmentIndex: 2,
            Status: "Active",
            StatusIndex: 1
        },
    ];

    data = data.filter((prj) => parameter.status.includes(prj.StatusIndex) && parameter.department.includes(prj.DepartmentIndex) && prj.Name.toLowerCase().includes(parameter.value.toLowerCase()));

    setProject(data);
}

const CreateProjectPagingComponent = (project) => {

    return (
        <div className="flex items-center justify-between bg-white" style={{ padding: 10, border: "1px solid " + Config.Color.Border, borderRadius: 5, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
            <div className="flex flex-1 justify-between sm:hidden">
                <a
                    href="#"
                    className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Previous
                </a>
                <a
                    href="#"
                    className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Next
                </a>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <div>
                    <SubTitle
                        child={
                            <div>
                                Showing 1 to 10 of {project.length} projects
                            </div>
                        }
                    />
                </div>
                <div>
                    <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-xs">
                        <div className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                            <Config.Icon.PreviousPage aria-hidden="true" className="size-5" />
                        </div>
                        <div className="relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer" style={{ backgroundColor: Config.Color.Main }}>
                            <SubTitle child="1" />
                        </div>
                        <div className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                            <SubTitle child="2" />
                        </div>
                        <div className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                            <SubTitle child="3" />
                        </div>
                        <div className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                            <Config.Icon.NextPage aria-hidden="true" className="size-5" />
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    )
}

const Projects = () => {
    const [selectedStatus, setSelectedStatus] = React.useState([]);
    const [selectedDepartment, setSelectedDepartment] = React.useState([]);
    const [searchValue, setSearchValue] = React.useState("");

    const [status, setStatus] = React.useState([
        { Name: "Closed", Value: 0 },
        { Name: "Active", Value: 1 },
        { Name: "Hold", Value: 2 },
        { Name: "Done", Value: 3 },
    ]);

    const [department, setDepartment] = React.useState([
        { Name: "System Development", Value: 0 },
        { Name: "BI", Value: 1 },
        { Name: "Infrastructure", Value: 2 }
    ])

    const [project, setProject] = React.useState([
        {
            Name: "X1",
            User: "A",
            Department: "System Development",
            DepartmentIndex: 0,
            Status: "Active",
            StatusIndex: 1
        },
        {
            Name: "Y1",
            User: "B",
            Department: "BI",
            DepartmentIndex: 1,
            Status: "Closed",
            StatusIndex: 0
        },
        
    ])

    return (
        <FML
            fd="column"
            child={
                <>
                    <FCL
                        jc="space-evenly"
                        style={{ position: "fixed", height: 70, borderBottom: "1px solid " + Config.Color.Border }}
                        child={
                            <div className="flex w-full  items-center" style={{ padding: 20 }}>
                                <div className="flex w-full items-center " >
                                    <MultipleSelect
                                        item={status}
                                        setItem={setStatus}
                                        val={selectedStatus}
                                        setVal={setSelectedStatus}
                                        valueExpr='Value'
                                        displayExpr='Name'
                                        sortingExpr='Value'
                                        tag="Status"
                                        style={{ width: 250 }}
                                    />
                                    <MultipleSelect
                                        item={department}
                                        setItem={setDepartment}
                                        val={selectedDepartment}
                                        setVal={setSelectedDepartment}
                                        valueExpr='Value'
                                        displayExpr='Name'
                                        sortingExpr='Name'
                                        tag="Department"
                                        style={{ width: 250, marginLeft: 2 }}
                                    />
                                    <Search tag="Search" val={searchValue} setVal={setSearchValue} style={{ width: 400, marginLeft: 2 }} />
                                    <SearchButton
                                        tag="Apply"
                                        style={{ width: 120, marginLeft: 2 }}
                                        onClick={() =>
                                            OnClickApplyButton(
                                                {
                                                    status: selectedStatus,
                                                    department: selectedDepartment,
                                                    value: searchValue
                                                },
                                                setProject
                                            )
                                        }
                                    />
                                </div>
                                <div className="flex items-center justify-end w-full">
                                    <AddButton
                                        tag="Add Project"
                                        style={{ width: 180 }}
                                        Icon={Config.Icon.Add.Project}
                                        onClick={() => {

                                        }}
                                    />
                                </div>
                            </div>
                        }
                    />
                    <FCL
                        style={{ position: "fixed", padding: 20, top: 190, height: "calc(100% - 190px)", overflow: "auto", display: "block" }}
                        child={
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4 w-full sm:px-4 sm:py-4" style={{border:"1px solid " + Config.Color.Border, borderRadius:5}}>
                                {
                                    project.map((pjt, key) => (
                                        <div
                                            key={key}
                                            className="h-27"
                                            style={{
                                                border: "1px solid " + Config.Color.Border,
                                                borderBottomLeftRadius: 0,
                                                borderBottomRightRadius: 0,
                                                padding: 20
                                            }}
                                        >
                                            <div className="flex justify-between">
                                                <Title child={pjt.Name} style={{ cursor: "pointer" }} />
                                                {CreateProjectStatusComponent(pjt)}
                                            </div>
                                            <div style={{ display: "flex" }}>
                                                <Config.Icon.User className="size-5" style={{ color: Config.Color.Grey }} />
                                                <SubTitle child={pjt.User} style={{ color: Config.Color.Grey, marginLeft: 5 }} />
                                            </div>
                                            <div style={{ display: "flex" }}>
                                                <Config.Icon.Group className="size-5" style={{ color: Config.Color.Grey }} />
                                                <SubTitle child={pjt.Department} style={{ color: Config.Color.Grey, marginLeft: 5 }} />
                                            </div>
                                        </div>
                                    ))
                                }
                                {/* {
                                    (() => {
                                        let index = 0;

                                        return project.map((pjt, key) => {
                                            index++;

                                            return (
                                                <div
                                                    key={key}
                                                    className="relative w-full h-27"
                                                    style={{
                                                        border: "1px solid " + Config.Color.Border, borderRadius: index == 1 ? 5 : 0,
                                                        borderBottomLeftRadius: 0,
                                                        borderBottomRightRadius: 0,
                                                        padding: 20
                                                    }}
                                                >
                                                    <div className="flex justify-between">
                                                        <Title child={pjt.Name} style={{ cursor: "pointer" }} />
                                                        {CreateProjectStatusComponent(pjt)}
                                                    </div>
                                                    <div style={{ display: "flex" }}>
                                                        <Config.Icon.User className="size-5" style={{ color: Config.Color.Grey }} />
                                                        <SubTitle child={pjt.User} style={{ color: Config.Color.Grey, marginLeft: 5 }} />
                                                    </div>
                                                    <div style={{ display: "flex" }}>
                                                        <Config.Icon.Group className="size-5" style={{ color: Config.Color.Grey }} />
                                                        <SubTitle child={pjt.Department} style={{ color: Config.Color.Grey, marginLeft: 5 }} />
                                                    </div>
                                                </div>
                                            )
                                        })
                                    })()


                                }
                                {

                                } */}
                            </div>
                        }
                    />
                    {/* <FCL
                        jc="space-evenly"
                        style={{ display: "block", bottom:0, height:60, position:"fixed", bottom:0, backgroundColor:"green" }}
                        child={
                            <div className="flex items-center justify-between bg-white" style={{ margin: 20, marginTop: 0, padding: 10, border: "1px solid " + Config.Color.Border, borderRadius: 5, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
                                <div className="flex flex-1 justify-between sm:hidden">
                                    <a
                                        href="#"
                                        className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                    >
                                        Previous
                                    </a>
                                    <a
                                        href="#"
                                        className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                    >
                                        Next
                                    </a>
                                </div>
                                <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                                    <div>
                                        <SubTitle
                                            child={
                                                <div>
                                                    Showing 1 to 10 of {data.project_list.length} projects
                                                </div>
                                            }
                                        />
                                    </div>
                                    <div>
                                        <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-xs">
                                            <div className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                                                <Config.Icon.PreviousPage aria-hidden="true" className="size-5" />
                                            </div>
                                            <div className="relative z-10 inline-flex items-center px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer" style={{ backgroundColor: Config.Color.Main }}>
                                                <SubTitle child="1" />
                                            </div>
                                            <div className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                                                <SubTitle child="2" />
                                            </div>
                                            <div className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                                                <SubTitle child="3" />
                                            </div>
                                            <div className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:z-20 focus:outline-offset-0 cursor-pointer">
                                                <Config.Icon.NextPage aria-hidden="true" className="size-5" />
                                            </div>
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        }

                    /> */}
                </>
            }
        />
    )
}

export default Projects;