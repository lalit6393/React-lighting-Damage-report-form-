import { useState } from 'react'
import { districts, villageOptions } from '../../assets/data';
import { useEffect } from 'react';
import Select from 'react-select';

const customStyles = {
    control: (base, state) => ({
        ...base,
        minHeight: 38,
        borderRadius: '0.25rem',
        borderColor: state.isFocused ? '#86b7fe' : '#ced4da',
        boxShadow: state.isFocused
            ? '0 0 0 0.25rem rgba(13, 110, 253, 0.25)'
            : 'none',
        transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out',
    }),

    // Hide the vertical line next to the dropdown icon
    indicatorSeparator: () => ({
        display: 'none',
    }),
};


const Section1 = () => {

    const initialState = {
        district: '',
        block: '',
        village: [],
        reportDate: '',
        reportTime: '',
        nil: false
    };

    const [errors, setErrors] = useState({});
    const [isValid, setIsValid] = useState(false);
    const [open, setOpen] = useState(true);
    const [sectionOneData, setSectionOneData] = useState(initialState);
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;

        setSectionOneData((prev) => {
            let updated = { ...prev, [name]: newValue };

            if (name === 'district') {
                updated.block = '';
                updated.village = [];
            } else if (name === 'block') {
                updated.village = [];
            }

            return updated;
        });
    };


    const handleTouched = (e) => {
        setTouched((prev) => ({ ...prev, [e.name]: true }));
    }


    const validate = () => {
        const newErrors = {};

        if (!sectionOneData.nil) {
            if (!sectionOneData.district) newErrors.district = "District is required";
            if (!sectionOneData.block) newErrors.block = "Block is required";
            if (!sectionOneData.village || sectionOneData.village.length === 0) {
                newErrors.village = "Village is required";
            }
            if (!sectionOneData.reportDate) newErrors.reportDate = "Report Date is required";
            if (!sectionOneData.reportTime) newErrors.reportTime = "Report Time is required";
        }

        setErrors(newErrors);
        const isValid = Object.keys(newErrors).length === 0;
        setIsValid(isValid);

        return (isValid);
    };

    const handleNilChange = (value) => {
        setSectionOneData((prev) => ({
            ...prev,
            nil: value,
            ...(value
                ? {
                    district: '',
                    block: '',
                    village: '',
                    reportDate: '',
                    reportTime: ''
                }
                : {})
        }));
        if (value) {
            setErrors({});
            setTouched({});
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // submit form data
            console.log("Form submitted:", sectionOneData);
        }
        setTouched({});
    };


    useEffect(() => {
        validate();
    }, [sectionOneData.block, sectionOneData.district, sectionOneData.nil, sectionOneData.reportDate, sectionOneData.reportTime, sectionOneData.village])


    return (
        <form className="card mb-1 shadow-none border-0">
            <div className="card-header border-0" id="headingOne">
                <h6 className="m-0">
                    <a href="#collapseOne" className="text-dark text-decoration-none d-flex justify-content-between py-2" data-toggle="collapse"
                        aria-expanded="true" aria-controls="collapseOne"
                        onClick={() => setOpen(prev => !prev)}
                    >
                        Daily Lightning damage report <i className="mdi mdi-chevron-down"></i>
                    </a>
                </h6>
            </div>
            <input type="hidden" id="DcfId" />
            <div
                id="collapseOne"
                className={`collapse ${open && 'show'}`}
                aria-labelledby="headingOne"
                data-parent="#accordion"
            >
                <div className="card-body">
                    <div className="row">
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label htmlFor="District" className='form-label'>District<em>*</em></label>
                                <select
                                    id="ddlDistrict"
                                    name="district"
                                    className="form-select"
                                    data-rule-mandatory="true"
                                    data-val="true"
                                    data-val-required="The field is required"
                                    value={sectionOneData.district}
                                    onChange={handleChange}
                                    disabled={sectionOneData.nil}
                                    onBlur={handleTouched}
                                >
                                    <option value="" disabled>--All District--</option>
                                    {districts.map((district) => (
                                        <option key={district.value} value={district.value}>
                                            {district.label}
                                        </option>
                                    ))}
                                </select>
                                {
                                    touched.district && errors?.district &&
                                    <span className="text-danger small field-validation-valid error"
                                        data-valmsg-for="district"
                                        data-valmsg-replace="true"
                                    >
                                        {errors.district}
                                    </span>
                                }
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label htmlFor="ddlBlock" className='form-label'>Revenue Circle<em>*</em></label>
                                <select
                                    id="ddlBlock"
                                    name="block"
                                    className="form-select"
                                    data-rule-mandatory="true"
                                    data-val="true"
                                    data-val-required="The field is required"
                                    value={sectionOneData.block}
                                    onChange={handleChange}
                                    disabled={sectionOneData.nil || !sectionOneData.district}
                                    onBlur={handleTouched}
                                >
                                    <option value="" disabled>--All Revenue Circle--</option>
                                    <option value="16">Nagaon</option>
                                    <option value="15">Nalbari</option>
                                    <option value="14">Sivasagar</option>
                                    <option value="13">Sonitpur</option>
                                    <option value="12">South Salmara</option>
                                    <option value="40">Tamulpur</option>
                                    <option value="23">Tinsukia</option>
                                    <option value="37">Udalguri</option>
                                </select>
                                {
                                    touched.block && errors?.block &&
                                    <span className="text-danger small field-validation-valid error"
                                        data-valmsg-for="district"
                                        data-valmsg-replace="true"
                                    >
                                        {errors.block}
                                    </span>
                                }
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label htmlFor="ddlVillage" className='form-label'>Villages/Locality
                                    Affected<em>*</em>
                                </label>
                                <span id="villageCount"
                                    className="badge badge-pill badge-primary ml-3"
                                    style={{ fontSize: "12px" }}></span>
                                <Select
                                    id="ddlVillage"
                                    name="village"
                                    isMulti
                                    options={villageOptions}
                                    styles={customStyles}
                                    placeholder=""
                                    value={villageOptions.filter(opt => sectionOneData.village.includes(opt.value))}
                                    onChange={(selectedOptions) => {
                                        const values = selectedOptions.map(option => option.value);
                                        setSectionOneData(prev => ({
                                            ...prev,
                                            village: values
                                        }));
                                    }}
                                    isDisabled={sectionOneData.nil || !sectionOneData.district || !sectionOneData.block}
                                    classNamePrefix="react-select"
                                    onBlur={() => setTouched(prev => ({ ...prev, village: true }))}
                                />
                                {
                                    touched.village && errors?.village &&
                                    <span className="text-danger small field-validation-valid error"
                                        data-valmsg-for="district"
                                        data-valmsg-replace="true"
                                    >
                                        {errors.village}
                                    </span>
                                }
                            </div>
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label htmlFor="txtReportDate" className='form-label'>Report Date<em>*</em></label>
                                <div className="input-group d-flex flex-column">
                                    <input
                                        type="date"
                                        id="txtReportDate"
                                        name="reportDate"
                                        className="form-control w-100"
                                        placeholder="dd M, yyyy"
                                        data-date-format="dd M, yyyy "
                                        data-provide="datepicker"
                                        data-rule-mandatory="true"
                                        data-val="true"
                                        data-val-required="The field is required"
                                        value={sectionOneData.reportDate}
                                        onChange={handleChange}
                                        disabled={sectionOneData.nil}
                                        onBlur={handleTouched}
                                    />
                                    {
                                        touched.reportDate && errors?.reportDate &&
                                        <span className="text-danger small field-validation-valid error"
                                            data-valmsg-for="district"
                                            data-valmsg-replace="true"
                                        >
                                            {errors.reportDate}
                                        </span>
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label htmlFor="timepicker" className='form-label'>Report Time<em>*</em></label>
                                <div className="input-group d-flex flex-column">
                                    <input id="timepicker" name="reportTime" type="time"
                                        className="form-control time ui-timepicker-input w-100"
                                        data-rule-mandatory="true" data-val="true"
                                        data-val-required="The field is required"
                                        autoComplete="off"
                                        value={sectionOneData.reportTime}
                                        onChange={handleChange}
                                        disabled={sectionOneData.nil}
                                        onBlur={handleTouched}
                                    />
                                    {
                                        touched.reportTime && errors?.reportTime &&
                                        <span className="text-danger small field-validation-valid error"
                                            data-valmsg-for="district"
                                            data-valmsg-replace="true"
                                        >
                                            {errors.reportTime}
                                        </span>
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <div className="form-group">
                                <label className='form-label'>Nil Reporting<em>*</em></label>
                                <div className='d-flex gap-2 mt-2'>
                                    <div className="form-check"
                                        dir="ltr">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id="nilReportingSwitchNO"
                                            name='nil'
                                            checked={sectionOneData.nil === false}
                                            onChange={() => handleNilChange(false)}
                                        />
                                        <label
                                            htmlFor='nilReportingSwitchNO'
                                            className="form-check-label"
                                        >No</label>
                                    </div>
                                    <div className="form-check">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id="nilReportingSwitchYes"
                                            name='nil'
                                            checked={sectionOneData.nil === true}
                                            onChange={() => handleNilChange(true)}
                                        />
                                        <label
                                            className="form-check-label"
                                            htmlFor="nilReportingSwitchYes"
                                        >
                                            Yes
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer mt-3">
                        <button
                            type="submit"
                            id="btnBasicDCF"
                            onClick={handleSubmit}
                            className="btn btn-primary waves-effect waves-light"
                            disabled={!sectionOneData.nil && !isValid}
                        >Save And Next
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default Section1
