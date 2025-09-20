import React, { useState } from 'react'

const Section5 = () => {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleCollapse = (e) => {
        e.preventDefault();
        setIsCollapsed(prev => !prev);
    }

    return (
        <div className="card mb-1 shadow-none border-0">
            <div className="card-header border-0" id="headingEleven">
                <h6 className="m-0">
                    <a href="#collapseEleven" className="text-dark text-decoration-none d-flex justify-content-between py-2"
                        data-toggle="collapse"
                        onClick={toggleCollapse}
                        aria-expanded={isCollapsed}
                        aria-controls="collapseEleven">
                        Remarks (If any) <i className="mdi mdi-chevron-down"></i>
                    </a>
                </h6>
            </div>
            <div id="collapseEleven" className={`collapse ${isCollapsed ? 'show' : ''}`} aria-labelledby="headingEleven"
                data-parent="#accordion">
                <div className="card-body">

                    <div className="">
                        <textarea className="form-control" placeholder="Enter text here "
                            rows="6" id="remark"></textarea>
                    </div>

                    <div className="modal-footer mt-3">
                        <button type="button" id="btnRemarkDCF"
                            className="btn btn-primary waves-effect waves-light">Save And Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section5
