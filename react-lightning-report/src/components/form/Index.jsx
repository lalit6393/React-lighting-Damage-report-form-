import Section1 from './Section1'
import Section2 from './Section2'
import Section3 from './Section3'
import Section4 from './Section4'
import Section5 from './Section5'

const Index = () => {
    return (
        <div>
            <div id="DcfForm" className="validateForm">
                <div className="card border-0">
                    <div className="card-body">
                        <div id="accordion">
                            <Section1 />
                            <Section2 />
                            <Section3 />
                            <Section4 />
                            <Section5 />
                        </div>

                        <div className="action-buttons text-right mt-4 d-flex justify-content-end">

                            <a id="btnPreview" target="_blank" className="btn btn-primary ms-2 mb-2 mt-1 a-disabled"
                                href="#">Preview</a>

                            <button type="button" id="btnFinalDCF" className="btn btn-primary ms-2 mb-2 mt-1"
                                onClick={() => { }}>Submit</button>
                            <a className="btn btn-dark ms-2 mb-2 mt-1" href="#">Cancel</a>
                            <button type="button" className="btn btn-danger ms-2 mb-2 mt-1" data-toggle="modal"
                                data-target="#modalDiscard">Discard</button>
                        </div>
                    </div>
                </div>
                <input name="__RequestVerificationToken"
                    type="hidden"
                    value=""
                />
            </div>
        </div>
    )
}

export default Index
