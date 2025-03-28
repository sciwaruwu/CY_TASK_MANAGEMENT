import { NavLink } from 'react-router'
import { Menu, MenuButton, MenuItems, MenuItem, DisclosureButton, Disclosure, DisclosurePanel } from '@headlessui/react'
import { FML, FCL } from '../../component/Layout'
import { Text } from '../../component/Font'
import Config from '../../assets/js/config'

const Navbar = () => {
    return (
        <FML
            bc={Config.Color.Main}
            height={60}
            child={
                <>
                    <FCL
                        pd={10}
                        jc='start'
                        child={
                            <FML
                                child={
                                    <>
                                        <FCL
                                            width={70}
                                            jc="start"
                                            child={
                                                <img
                                                    alt="CORE YOU"
                                                    src={Config.Logo[1]}
                                                    className="size-12"
                                                    style={{ marginLeft: 5 }}
                                                />
                                            }
                                        />
                                        <div className="hidden md:block">
                                            <FCL
                                                jc="start"
                                                br={5}
                                                child={
                                                    Config.Navigation.Page.map((nvg, key) => (
                                                        <NavLink key={key} to={nvg.Url} style={{ marginLeft: 10 }}>
                                                            <Text
                                                                fc="white"
                                                                className={Config.Navigation.Pathname == nvg.Url ? "cy-nvg-bar cy-nvg-bar-selected" : "cy-nvg-bar"}
                                                                child={
                                                                    <>
                                                                        <nvg.Icon className='size-5 mr-1' />
                                                                        <span>{nvg.Name}</span>
                                                                    </>
                                                                }
                                                                style={{ color: "white", width: 120, textAlign: "center", padding: 8, borderRadius: 5, display: "flex", justifyContent: "center", alignItems: "center" }}
                                                            />
                                                        </NavLink>
                                                    ))
                                                }
                                            />
                                        </div>
                                    </>
                                }
                            />
                        }
                    />
                    <FCL
                        pd={10}
                        jc='end'
                        child={
                            <Disclosure>
                                <div className="hidden md:block">
                                    <div className="mr-7 flex items-center md:ml-6">
                                        <Config.Icon.Notification aria-hidden="true" className="size-8" style={{ color: Config.Color.Main, stroke: "white", cursor: "pointer" }} />

                                        <Menu as="div" className="relative ml-5">
                                            <MenuButton>
                                                <img alt="" src={Config.Account.Photo} className="size-10 rounded-full" style={{ cursor: "pointer" }} />
                                            </MenuButton>
                                            <MenuItems
                                                transition
                                                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                                            >
                                                {
                                                    Config.Navigation.User.map((nvg, key) => (
                                                        <MenuItem key={key}>
                                                            <NavLink
                                                                to={nvg.Url}
                                                                className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                                                            >
                                                                <Text
                                                                    className="flex items-center"
                                                                    child={
                                                                        <>
                                                                            <nvg.Icon className='size-5 mr-2' />
                                                                            <span>{nvg.Name}</span>
                                                                        </>
                                                                    }

                                                                />
                                                            </NavLink>
                                                        </MenuItem>
                                                    ))
                                                }
                                            </MenuItems>
                                        </Menu>
                                    </div>
                                </div>
                                <div className="mr-3 flex md:hidden">
                                    <DisclosureButton
                                        className="group relative inline-flex items-center justify-center rounded-md bg-gray-800 p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800 focus:outline-hidden"
                                        style={{ backgroundColor: "white" }}
                                    >
                                        <span className="absolute -inset-0.5" />
                                        <span className="sr-only">Open main menu</span>
                                        <Config.Icon.Bar aria-hidden="true" className="block size-6 group-data-open:hidden" style={{ color: Config.Color.Main, stroke: "none" }} />
                                        <Config.Icon.Close aria-hidden="true" className="hidden size-6 group-data-open:block" style={{ color: Config.Color.Main, stroke: "none" }} />
                                    </DisclosureButton>
                                </div>

                                <DisclosurePanel className="md:hidden" style={{ position: "absolute", top: 0, left: 0, marginTop: 60, backgroundColor: Config.Color.Main, width: "100%", borderTop: "1px solid " + Config.Color.Border }}>
                                    <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3 grow">
                                        {
                                            Config.Navigation.Page.map((nvg, key) => (
                                                <NavLink
                                                    key={key}
                                                    to={nvg.Url}
                                                >
                                                    <div
                                                        className={Config.Navigation.Pathname == nvg.Url ? "cy-nvg-bar cy-nvg-bar-selected" : "cy-nvg-bar"}
                                                        style={{ color: "white", width: "100%", textAlign: "left", borderRadius: 5, padding: 5, paddingLeft: 15 }}
                                                    >
                                                        <Text
                                                            className='flex'
                                                            fc="white"
                                                            child={
                                                                <>
                                                                    <nvg.Icon className='size-5 mr-2' />
                                                                    <span>{nvg.Name}</span>
                                                                </>
                                                            }
                                                        />
                                                    </div>
                                                </NavLink>
                                            ))
                                        }
                                    </div>
                                    <div className="pt-4 pb-3" style={{ borderTop: "1px solid " + Config.Color.Border }}>
                                        <div className="flex items-center px-5">
                                            <div className="shrink-0">
                                                <img alt="" src={Config.Account.Photo} className="size-10 rounded-full" />
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-base/5 font-medium text-white">{Config.Account.Name}</div>
                                                <div className="text-sm font-medium text-gray-400">{Config.Account.Email}</div>
                                            </div>
                                            <Config.Icon.Notification
                                                className="size-7 relative ml-auto shrink-0"
                                                aria-hidden="true"
                                                style={{ color: Config.Color.Main, stroke: "white" }}
                                            />

                                        </div>
                                        <div className="mt-3 space-y-1 px-2">
                                            {
                                                Config.Navigation.User.map((nvg, key) => (
                                                    <NavLink
                                                        key={key}
                                                        to={nvg.Url}
                                                    >
                                                        <div
                                                            className={Config.Navigation.Pathname == nvg.Url ? "cy-nvg-bar cy-nvg-bar-selected" : "cy-nvg-bar"}
                                                            style={{ color: "white", width: "100%", textAlign: "left", borderRadius: 5, padding: 5, paddingLeft: 15 }}
                                                        >
                                                            <Text
                                                                className='flex'
                                                                fc="white"
                                                                child={
                                                                    <>
                                                                        <nvg.Icon className='size-5 mr-2' />
                                                                        <span>{nvg.Name}</span>
                                                                    </>
                                                                }
                                                            />
                                                        </div>
                                                    </NavLink>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </DisclosurePanel>
                            </Disclosure>
                        }
                    />
                </>
            }
        />

    )
}

export default Navbar;