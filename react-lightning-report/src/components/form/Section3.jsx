import { useState } from 'react'

const Section3 = () => {

    const [open, setOpen] = useState(false);

    return (
        <div className="card mb-1 shadow-none border-0">
            <div className="card-header border-0" id="headingThree">
                <h6 className="m-0">
                    <a href="#collapseThree"
                        className="text-dark text-decoration-none d-flex justify-content-between py-2"
                        data-toggle="collapse"
                        aria-expanded="false"
                        aria-controls="collapseThree"
                        onClick={() => setOpen(prev => !prev)}
                    >
                        Relief Camps/Centres opened <i className="mdi mdi-chevron-down"></i>
                    </a>
                </h6>
            </div>
            <div id="collapseThree" className={`collapse ${open && 'show'}`} aria-labelledby="headingThree"
                data-parent="#accordion">
                <div className="card-body">
                    <div className="custom-control custom-switch customswitchUI form-check" dir="ltr">
                        <input type="checkbox" id="NilRelief" className='form-check-input' />
                        <label htmlFor="NilRelief" className='form-check-label'>NIL</label>
                    </div>
                    <hr />
                    <div className="reliefCamp">
                        <div className="row">
                            <div className="col-lg-4 col-md-4">
                                <div className="form-group">
                                    <label htmlFor="NoOfReliefCampus" className='form-label'>
                                        Number of Relief
                                        Camps</label>
                                    <input type="number" className="form-control"
                                        id="NoOfReliefCampus" name="NoOfReliefCampus"
                                        value="0" placeholder="" data-rule-digit="false"
                                        disabled />
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6" id="otherReliefCampusSection">
                                <div className="form-group">
                                    <label htmlFor="otherReliefCampus" className='form-label'>Name of Relief
                                        Camps</label>

                                    <input className="form-control tagsinput-typeahead"
                                        id="otherReliefCampus" name="otherReliefCampus"
                                        type="text" />

                                    <span className="text-danger field-validation-valid error"
                                        data-valmsg-for="otherReliefCampus"
                                        data-valmsg-replace="true"></span>
                                </div>
                            </div>
                        </div>
                        <div className="table-responsive ">
                            <table className="table listingData table-bordered"
                                id="tblOtherReliefCamp">
                                <thead>
                                    <tr>
                                        <th className='fw-semibold'>Name of Relief Camps</th>
                                        <th className='fw-semibold'>Child Friendly Space</th>
                                        <th className='fw-semibold'>Longitude</th>
                                        <th className='fw-semibold'>Latitude</th>
                                    </tr>
                                </thead>
                                <tbody>
                                </tbody>
                            </table>
                        </div>
                        <div className="row">
                            <div className="col-lg-4 col-md-4">
                                <div className="form-group">
                                    <label htmlFor="distCenter" className='form-label'>No. of Relief Distribution
                                        Centre</label>
                                    <input type="number" className="form-control distCenter"
                                        id="distCenter" name="distCenter" placeholder=""
                                        value="0" data-rule-digit="false" disabled />
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6">
                                <div className="form-group">
                                    <label htmlFor="distCenter" className='form-label'>Name of Relief Distribution
                                        Centre</label>
                                    <input type="text" className="form-control distCenter"
                                        id="relfCenterName" name="relfCenterName"
                                        placeholder="" data-role="tagsinput" />
                                </div>
                            </div>
                        </div>
                        <div className="table-responsive ">
                            <table className="table listingData table-bordered"
                                id="tblDistCenter">
                                <thead>
                                    <tr>
                                        <th className='fw-semibold'>Name of Selected Distribution Center</th>
                                        <th style={{ display: "none" }}>Child Friendly Space</th>
                                        <th className='fw-semibold'>Longitude</th>
                                        <th className='fw-semibold'>Latitude</th>
                                    </tr>
                                </thead>
                                <tbody>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" id="btnCampDCF"
                            className="btn btn-primary waves-effect waves-light">Save And Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section3
