//Flexible Layout
const FML = ({ child, fd = "row", height = "100%", bc = "transparent" }) => {
    return (
        <div className="cy-fml" style={{ flexDirection: fd, height: height, backgroundColor: bc }}>
            {child}
        </div>
    )
}

//Flexible Child Layout
const FCL = ({ child, jc = "center", width = "100%", pd = 0, height = "100%", style = {} }) => {
  return (
        <div className="cy-fcl" style={{ justifyContent: jc, width: width, padding: pd, height: height, ...style }}>
            {child}
        </div>
    )
}

export {
    FML, FCL
}