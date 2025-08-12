import React from "react"
import { ToastContainer, toast } from "react-toastify";
const Layout = ({ children }) => {
  return (
    <>
      <div className='container'>
        <div className="row">
          <div className="col-12 col-md-8 offset-md-2 ">
            <div className="card mt-5">
              <div className="card-title bg-secondary d-flex justify-content-between align-items-center bg-secondary p-3 rounded">
                <h2 className='p-2 text-warning'>Task Manager</h2>
              </div>
              <div className="card-body">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  )
}

export default Layout