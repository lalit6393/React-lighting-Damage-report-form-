import React, { useState } from 'react';

const Section4 = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [damageType, setDamageType] = useState('');
    const [quantity, setQuantity] = useState('');

    const toggleCollapse = (e) => {
        e.preventDefault();
        setIsCollapsed(prev => !prev);
    }

    const handleAddDetails = () => {
        console.log('Add Details clicked');
        // Open modal logic here
    };

    const handleAddMore = () => {
        console.log('Add More clicked');
        // Logic to add more input rows
    };

    const handleSave = () => {
        console.log('Save and Next clicked');
        // Save logic here
    };

    return (
        <div className="card mb-1 shadow-none border-0">
            <div className="card-header border-0" id="headingTen">
                <h6 className="m-0">
                    <a
                        href='#'
                     className="text-dark text-decoration-none d-flex justify-content-between py-2"
                        data-toggle="collapse"
                        onClick={toggleCollapse}
                        aria-expanded={isCollapsed}
                        aria-controls="collapseTen"
                    >
                        Infrastructure Damage <i className="mdi mdi-chevron-down"></i>
                    </a>
                </h6>
            </div>

            <div id="collapseTen" className={`collapse ${isCollapsed ? 'show' : ''}`} aria-labelledby="headingTen">
                <div className="card-body" id="divInfDamageContent">
                    <div className="infrastructureDamage">
                        <h5 className="formSubtitle">Others</h5>
                        <hr />
                        <div className="others-inf-damage">
                            <div className="repeatDiv">
                                <div className="row">
                                    <div className="col-lg-3 col-md-3 col-sm-3">
                                        <div className="form-group">
                                            <label htmlFor="ddlDamage" className='form-label'>Damage</label>
                                            <select
                                                id="ddlDamage"
                                                className="form-control"
                                                value={damageType}
                                                onChange={(e) => setDamageType(e.target.value)}
                                            >
                                                <option value="-1">Select Option</option>
                                                <option value="1">Anganwadi Centres Affected</option>
                                                <option value="2">Bamboo Foot Bridge</option>
                                                <option value="3">Bridge Approach Road Damaged</option>
                                                <option value="4">Bridge Approach Road Washed Away</option>
                                                <option value="5">Damaged RCC Bridge</option>
                                                <option value="6">Damaged SPT Bridge</option>
                                                <option value="7">Elementary Schools Damaged</option>
                                                <option value="8">Health Sub-Centre</option>
                                                <option value="9">Power Dept. Conductors</option>
                                                <option value="10">Power Dept. Poles</option>
                                                <option value="11">Power Dept. Transformers</option>
                                                <option value="12">Public Health Centre (PHC)</option>
                                                <option value="13">PWSS Damaged</option>
                                                <option value="14">Road Breaches</option>
                                                <option value="15">Secondary Schools Damaged</option>
                                                <option value="16">Spot Sources Damaged</option>
                                                <option value="17">Washed away Culverts</option>
                                                <option value="18">Washed away SPT Bridge</option>
                                                <option value="19">Fisheries/Pond</option>
                                                <option value="20">Culvert Approach Road Damaged</option>
                                                <option value="21">Irrigation Canal/Scheme Damaged</option>
                                                <option value="22">Porcupine Damaged</option>
                                                <option value="23">Protection Bundh Damaged</option>
                                                <option value="24">Agri Bundh Damaged</option>
                                                <option value="25">Gully Control Damaged</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-lg-3 col-md-3 col-sm-3">
                                        <div className="form-group">
                                            <label htmlFor="infqty" className='form-label'>Numbers</label>
                                            <input
                                                type="number"
                                                className="form-control max-num"
                                                id="infqty"
                                                value={quantity}
                                                onChange={(e) => setQuantity(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="col-lg-3 col-md-3 col-sm-3 d-flex align-items-end">
                                        <div className="form-group">
                                            <button
                                                className="btn btn-danger btn-sm"
                                                style={{ marginTop: '32px', display: quantity ? 'inline-block' : 'none' }}
                                                onClick={handleAddDetails}
                                            >
                                                <i className="mdi mdi-plus"></i> Add Details
                                            </button>
                                        </div>
                                    </div>

                                    <div className="col-lg-3 col-md-3 col-sm-3 d-flex align-items-end">
                                        <button
                                            type='button'
                                            className="btn btn-danger btn-sm mt-4"
                                            style={{ marginTop: '32px' }}
                                            onClick={handleAddMore}
                                        >
                                            <i className="mdi mdi-plus"></i> Add More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer mt-3">
                        <button
                            type="button"
                            className="btn btn-primary waves-effect waves-light"
                            onClick={handleSave}
                        >
                            Save And Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Section4;
