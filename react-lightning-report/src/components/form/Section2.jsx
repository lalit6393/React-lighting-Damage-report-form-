import { useState } from 'react'

const Section2 = () => {

    const [open, setOpen] = useState(false);

    return (
        <div className="card mb-1 shadow-none border-0">
            <div className="card-header border-0" id="headingTwo">
                <h6 className="m-0">
                    <a href="#collapseTwo" className="text-dark text-decoration-none d-flex justify-content-between py-2"
                        data-toggle="collapse" aria-expanded="false"
                        aria-controls="collapseTwo"
                        onClick={() => setOpen(prev => !prev)}
                    >
                        Population Affected <i className="mdi mdi-chevron-down"></i>
                    </a>
                </h6>
            </div>
            <div id="collapseTwo" className={`collapse ${open && 'show'}`} aria-labelledby="headingTwo"
                data-parent="#accordion">
                <div className="card-body">
                    <div className="custom-control custom-switch customswitchUI form-check" dir="ltr">
                        <input type="checkbox" id="NilPop" className='form-check-input' />
                        <label htmlFor="NilPop" className='form-check-label'>NIL</label>
                    </div>
                    <hr />
                    <div className="popAndCrop">
                        <div className="d-flex gap-3 my-2" dir="ltr">
                            <div className='form-check'>
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="circleWise" checked
                                    onChange={() => { }}
                                />
                                <label className='form-check-label' htmlFor='circleWise'>Revenue Circle Wise</label>
                            </div>
                            <div className='form-check'>
                                <input type="checkbox" className="form-check-input"
                                    id="villageWise" />
                                <label className="form-check-label" htmlFor="villageWise">Village
                                    Wise
                                </label>
                            </div>
                        </div>

                        <div className="table-responsive ">
                            <table className="table listingData table-bordered disabledDiv"
                                id="revCircleTbale">
                                <thead>
                                    <tr>
                                        <th style={{ width: '200px' }} className='fw-semibold' colSpan="6">Revenue Circle
                                            Wise</th>
                                    </tr>
                                    <tr >
                                        <th className='fw-semibold'>Name</th>
                                        <th className='fw-semibold'>Male</th>
                                        <th className='fw-semibold'>Female</th>
                                        <th className='fw-semibold'>Children</th>
                                        <th className='fw-semibold'>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Revenue Circle </td>
                                        <td>
                                            <div className="form-group">
                                                <input type="number"
                                                    className="form-control popaffect revenueCircleValidation"
                                                    name="rev_male" id="rev_male"
                                                    data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="rev_male"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popaffect revenueCircleValidation"
                                                name="rev_female" id="rev_female"
                                                data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="rev_female"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popaffect revenueCircleValidation"
                                                name="rev_child" id="rev_child"
                                                data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="rev_child"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popTotal"
                                                name="rev_total" id="rev_total"
                                            /></div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="table-responsive ">
                            <table className="table listingData table-bordered"
                                id="revVillageTbale">
                                <thead>
                                    <tr>
                                        <th colSpan="6" className='fw-semibold'>Village Wise</th>
                                    </tr>
                                    <tr>
                                        <th className='fw-semibold'>Name</th>
                                        <th className='fw-semibold'>Male</th>
                                        <th className='fw-semibold'>Female</th>
                                        <th className='fw-semibold'>Children</th>
                                        <th className='fw-semibold'>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Village </td>
                                        <td>
                                            <div className="form-group">
                                                <input type="number"
                                                    className="form-control popaffect revenueCircleValidation"
                                                    name="rev_male" id="vil_male"
                                                    data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="vil_male"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popaffect revenueCircleValidation"
                                                name="rev_female" id="vil_female"
                                                data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="vil_female"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popaffect revenueCircleValidation"
                                                name="rev_child" id="vil_child"
                                                data-val-required="The field is required" />
                                            </div>
                                            <span
                                                className="text-danger field-validation-valid error"
                                                data-valmsg-for="vil_child"
                                                data-valmsg-replace="true"></span>
                                        </td>
                                        <td>
                                            <div className="form-group"><input type="number"
                                                className="form-control popTotal"
                                                name="rev_total" id="vil_total"
                                            /></div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" id="btnPopulationDCF"
                            className="btn btn-primary waves-effect waves-light">Save And Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section2
