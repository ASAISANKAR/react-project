import type { ReactNode } from "react";

interface Props {
    children:ReactNode;
}

const Alert = ({children}:Props) => {
  return (
    <div className="alert alert-success" style = {{textAlign:"center"}}>{children}</div>
  )
}

export default Alert