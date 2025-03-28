const PageHeader = ({child, className = "", style = {}}) => {
    if (className == "") className = "cy-page-title";
    else className = ("cy-page-title " + className);

    return <span className={className} style={style}>{child}</span>
}

const Title = ({child, className = "", style = {}}) => {
    if (className == "") className = "cy-title";
    else className = ("cy-title " + className);

    return <span className={className} style={style}>{child}</span>
}

const SubTitle = ({child, className = "", style = {}}) => {
    if (className == "") className = "cy-subtitle";
    else className = ("cy-subtitle " + className);

    return <span className={className} style={style}>{child}</span>
}

const Text = ({child, className = "", style = {}}) => {
    if (className == "") className = "cy-text";
    else className = ("cy-text " + className);

    return <span className={className} style={style}>{child}</span>
}

export {
    PageHeader,
    Title,
    SubTitle,
    Text
}